import { spawn } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';

const PREVIEW_URL = 'http://127.0.0.1:4189';
const HARD_CEILING_BYTES = 3 * 1024 * 1024;
const GZIP_TARGET_BYTES = 500 * 1024;

function walkDist(dir) {
  let rawBytes = 0;
  let coreGzipBytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = walkDist(full);
      rawBytes += sub.rawBytes;
      coreGzipBytes += sub.coreGzipBytes;
    } else {
      const st = statSync(full);
      rawBytes += st.size;
      if (/\.(js|css|woff2)$/i.test(entry.name)) {
        coreGzipBytes += gzipSync(readFileSync(full)).byteLength;
      }
    }
  }
  return { rawBytes, coreGzipBytes };
}

async function waitForServer(url, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not respond at ${url} within ${timeoutMs}ms`);
}

function stopProcessTree(child) {
  if (!child || child.killed) return;
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    child.kill('SIGTERM');
  }
}

async function main() {
  const distDir = path.resolve('dist');
  const { rawBytes, coreGzipBytes } = walkDist(distDir);
  console.log(
    `Dist size: ${(rawBytes / 1024).toFixed(1)} kB raw, JS+CSS+fonts ${(coreGzipBytes / 1024).toFixed(1)} kB gzip`,
  );
  if (rawBytes >= HARD_CEILING_BYTES) {
    throw new Error(`Dist exceeds 3 MB hard ceiling: ${rawBytes} bytes`);
  }
  if (coreGzipBytes > GZIP_TARGET_BYTES) {
    console.warn(
      `WARNING: JS+CSS+fonts gzip (${(coreGzipBytes / 1024).toFixed(1)} kB) exceeds 500 kB target`,
    );
  }

  const preview = spawn(
    'npx',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', '4189', '--strictPort'],
    { shell: true, stdio: 'pipe' },
  );

  let stderr = '';
  preview.stderr.on('data', (chunk) => {
    stderr += chunk.toString();
  });

  let browser;
  try {
    await waitForServer(PREVIEW_URL);
    const manifestRes = await fetch(`${PREVIEW_URL}/manifest.webmanifest`);
    if (manifestRes.status !== 200) {
      throw new Error(`manifest.webmanifest returned HTTP ${manifestRes.status}`);
    }
    const manifestJson = await manifestRes.json();
    console.log(
      `Manifest OK (200): ${manifestJson.name}, display=${manifestJson.display}, start_url=${manifestJson.start_url}`,
    );
    if (manifestJson.start_url !== './') {
      throw new Error(`Expected start_url="./", got "${manifestJson.start_url}"`);
    }

    browser = await chromium.launch({ channel: 'chromium' });
    const page = await browser.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' });

    const swResult = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) {
        return { supported: false };
      }
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('SW ready timeout')), 15_000),
        ),
      ]);
      return {
        supported: true,
        scope: reg.scope,
        activeState: reg.active?.state ?? null,
      };
    });

    console.log('Service worker:', JSON.stringify(swResult));
    if (!swResult.supported || !swResult.activeState) {
      throw new Error(`Service worker not active: ${JSON.stringify(swResult)}`);
    }
    if (consoleErrors.length > 0 || pageErrors.length > 0) {
      throw new Error(`Console/page errors: ${JSON.stringify({ consoleErrors, pageErrors })}`);
    }
    console.log('PWA preview check PASSED');
  } catch (err) {
    if (stderr) console.error('Preview stderr:', stderr);
    throw err;
  } finally {
    if (browser) await browser.close();
    stopProcessTree(preview);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
