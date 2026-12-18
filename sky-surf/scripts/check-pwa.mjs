import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';

const PREVIEW_URL = 'http://127.0.0.1:4191';

function startPreviewServer() {
  const proc = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4191', '--strictPort'], {
    shell: true,
    stdio: 'pipe',
  });
  return proc;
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

const server = startPreviewServer();
try {
  await waitForServer(PREVIEW_URL);

  const browser = await chromium.launch({ channel: 'chromium', headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));

  // Verify manifest & icons
  const manifestRes = await page.request.get(`${PREVIEW_URL}/manifest.webmanifest`);
  if (!manifestRes.ok()) throw new Error(`manifest.webmanifest status ${manifestRes.status()}`);
  const manifest = await manifestRes.json();
  if (manifest.display !== 'standalone') throw new Error(`Unexpected manifest display: ${manifest.display}`);
  if (manifest.orientation !== 'any') throw new Error(`Expected orientation 'any', got ${manifest.orientation}`);
  for (const icon of manifest.icons ?? []) {
    const iconRes = await page.request.get(`${PREVIEW_URL}/${icon.src}`);
    if (!iconRes.ok()) throw new Error(`Icon ${icon.src} status ${iconRes.status()}`);
  }

  // Wait for Service Worker activation
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    if (!reg.active) throw new Error('ServiceWorker did not activate');
  });

  // Real offline test on BOTH / and /?mode=custom&seed=482913&stages=8
  await context.setOffline(true);

  await page.goto(`${PREVIEW_URL}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));
  const offlineRoot = await page.evaluate(() => window.__SKY_SURF_DEBUG__());
  if (offlineRoot.totalStages < 1) throw new Error('Offline / failed to load course');

  await page.goto(`${PREVIEW_URL}/?mode=custom&seed=482913&stages=8`, {
    waitUntil: 'domcontentloaded',
  });
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));
  const offlineCustom = await page.evaluate(() => window.__SKY_SURF_DEBUG__());
  if (offlineCustom.totalStages !== 8) {
    throw new Error(`Offline custom URL expected 8 stages, got ${offlineCustom.totalStages}`);
  }

  if (errors.length > 0) {
    throw new Error(`Console/page errors during PWA check: ${errors.join(' | ')}`);
  }

  await browser.close();
  console.log('PWA Check PASSED: manifest orientation=any, SW active, offline / and custom URL verified.');
} finally {
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill('SIGTERM');
  }
}
