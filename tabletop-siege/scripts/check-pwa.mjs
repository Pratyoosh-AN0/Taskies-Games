import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';

const PREVIEW_URL = 'http://127.0.0.1:4188';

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
  const preview = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4188', '--strictPort'], {
    shell: true,
    stdio: 'pipe',
  });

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
    console.log(`Manifest OK (200): ${manifestJson.name}, display=${manifestJson.display}`);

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
        new Promise((_, reject) => setTimeout(() => reject(new Error('SW ready timeout')), 15_000)),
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
