import { spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';

const PREVIEW_URL = 'http://127.0.0.1:4191';

function startPreviewServer() {
  return spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4191', '--strictPort'], {
    shell: true,
    stdio: 'pipe',
  });
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Wait
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not respond at ${url}`);
}

function measureGzipBundleBytes() {
  const assetsDir = resolve('dist/assets');
  let totalGzip = 0;
  for (const file of readdirSync(assetsDir)) {
    if (file.endsWith('.js') || file.endsWith('.css')) {
      const buf = readFileSync(resolve(assetsDir, file));
      totalGzip += gzipSync(buf).length;
    }
  }
  return totalGzip;
}

const server = startPreviewServer();
try {
  await waitForServer(PREVIEW_URL);
  const gzipBytes = measureGzipBundleBytes();
  const gzipKb = (gzipBytes / 1024).toFixed(2);
  if (gzipBytes >= 500 * 1024) {
    throw new Error(`Bundle gzip ${gzipKb} kB exceeds 500 kB limit`);
  }

  const browser = await chromium.launch({ channel: 'chromium', headless: true });

  const viewports = [
    { name: 'mobile-portrait', width: 390, height: 844, durationMs: 30000 },
    { name: 'mobile-landscape', width: 844, height: 390, durationMs: 30000 },
  ];

  const summary = [];

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto(`${PREVIEW_URL}/?mode=endless`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));

    // Count rAF frames over the 30s soak window
    await page.evaluate(() => {
      window.__SOAK_FRAMES__ = 0;
      const tick = () => {
        window.__SOAK_FRAMES__ += 1;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    let maxDrawCalls = 0;
    let maxDpr = 0;
    let minGeos = Infinity;
    let maxGeos = 0;
    const startMs = Date.now();
    let step = 0;

    while (Date.now() - startMs < vp.durationMs) {
      step += 1;
      await page.evaluate((s) => {
        const dbg = window.__SKY_SURF_DEBUG__();
        dbg.advanceEndlessStageForTest(Math.min(35, dbg.stage + 1));
        if (s % 6 === 0) {
          document.getElementById('cam-btn')?.click();
        }
      }, step);

      await page.waitForTimeout(1000);
      const st = await page.evaluate(() => window.__SKY_SURF_DEBUG__());
      maxDrawCalls = Math.max(maxDrawCalls, st.drawCalls);
      maxDpr = Math.max(maxDpr, st.dpr);
      minGeos = Math.min(minGeos, st.geometries);
      maxGeos = Math.max(maxGeos, st.geometries);

      if (st.drawCalls > 32) {
        throw new Error(`${vp.name} drawCalls ${st.drawCalls} > 32`);
      }
      if (st.dpr > 2) {
        throw new Error(`${vp.name} DPR ${st.dpr} > 2`);
      }
    }

    const totalFrames = await page.evaluate(() => window.__SOAK_FRAMES__);
    const elapsedSec = (Date.now() - startMs) / 1000;
    const avgFps = Math.round(totalFrames / elapsedSec);

    if (errors.length > 0) {
      throw new Error(`${vp.name} soak errors: ${errors.join(' | ')}`);
    }

    summary.push({
      viewport: vp.name,
      avgFps,
      maxDrawCalls,
      maxDpr,
      geometriesRange: `${minGeos}..${maxGeos}`,
    });

    await context.close();
  }

  await browser.close();
  console.log(`60s Soak PASSED | Gzip Bundle: ${gzipKb} kB | Metrics:`, JSON.stringify(summary));
} finally {
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill('SIGTERM');
  }
}
