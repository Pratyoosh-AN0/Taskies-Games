import { spawn, spawnSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import http from 'node:http';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';

const DIST_DIR = resolve('dist');
const PREVIEW_URL = 'http://127.0.0.1:4190';

function walkBytes(dir) {
  let raw = 0;
  for (const name of readdirSync(dir)) {
    if (name.endsWith('.map')) continue;
    const p = resolve(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) raw += walkBytes(p);
    else raw += st.size;
  }
  return raw;
}

function httpGet(url) {
  return new Promise((res, rej) => {
    const req = http.get(url, (resp) => {
      let body = '';
      resp.on('data', (chunk) => (body += chunk));
      resp.on('end', () => res({ status: resp.statusCode ?? 0, body }));
    });
    req.on('error', rej);
    req.setTimeout(2000, () => {
      req.destroy(new Error('timeout'));
    });
  });
}

const rawBytes = walkBytes(DIST_DIR);
console.log(`Dist size: ${(rawBytes / 1024).toFixed(1)} kB raw`);
if (rawBytes >= 3 * 1024 * 1024) {
  throw new Error(`Dist exceeds 3 MB ceiling: ${rawBytes} bytes`);
}

const srv = spawn(
  process.execPath,
  [resolve('node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', '4190', '--strictPort'],
  { stdio: 'ignore' },
);

function killPreviewTree() {
  if (!srv.pid) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(srv.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    srv.kill('SIGTERM');
  }
}

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await httpGet(PREVIEW_URL);
      if (r.status === 200) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Preview server did not start in time');
}

try {
  await waitForServer();
  const res = await httpGet(`${PREVIEW_URL}/manifest.webmanifest`);
  if (res.status !== 200) throw new Error(`Manifest HTTP ${res.status}`);
  const manifest = JSON.parse(res.body);
  console.log(`Manifest OK (${res.status}): ${manifest.name}, display=${manifest.display}, orientation=${manifest.orientation}`);

  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' });
  const sw = await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) return { supported: false };
    const reg = await navigator.serviceWorker.ready;
    if (reg.active && reg.active.state !== 'activated') {
      await new Promise((resolveState) => {
        const active = reg.active;
        if (!active || active.state === 'activated') {
          resolveState();
          return;
        }
        const onChange = () => {
          if (active.state === 'activated') {
            active.removeEventListener('statechange', onChange);
            resolveState();
          }
        };
        active.addEventListener('statechange', onChange);
        setTimeout(resolveState, 4000);
      });
    }
    return {
      supported: true,
      scope: reg.scope,
      activeState: reg.active?.state ?? null,
    };
  });
  console.log(`Service worker: ${JSON.stringify(sw)}`);
  await browser.close();

  if (!sw.supported || sw.activeState !== 'activated') {
    throw new Error(`Service worker not activated: ${JSON.stringify(sw)}`);
  }
  if (errors.length > 0) {
    throw new Error(`Preview console/page errors: ${errors.join('; ')}`);
  }
  console.log('PWA preview check PASSED');
} finally {
  killPreviewTree();
}
process.exit(0);
