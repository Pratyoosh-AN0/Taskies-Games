import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const DURATION_MS = Number(process.env.PLAYTEST_MS ?? 60_000);
const PORT = 5189;
const BASE_URL = `http://127.0.0.1:${PORT}/`;
const ARTIFACT_DIR = path.resolve(process.cwd(), 'artifacts');

function average(values) {
  if (values.length === 0) return 0;
  return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 100) / 100;
}

async function readDiag(page) {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published');
    return diag;
  });
}

async function canvasCenter(page) {
  return page.evaluate(() => {
    const canvas = document.querySelector('#game-canvas');
    if (!canvas) throw new Error('Missing canvas');
    const rect = canvas.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
}

async function readGpu(page) {
  return page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const gl = canvas?.getContext('webgl2') ?? canvas?.getContext('webgl');
    if (!gl) return null;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER));
  });
}

async function dispatchPointer(page, type, pointerId, clientX, clientY, isPrimary) {
  await page.evaluate(
    (event) => {
      const canvas = document.querySelector('#game-canvas');
      if (!canvas) throw new Error('Missing canvas');
      canvas.dispatchEvent(
        new PointerEvent(event.type, {
          bubbles: true,
          cancelable: true,
          pointerId: event.pointerId,
          pointerType: 'touch',
          isPrimary: event.isPrimary,
          clientX: event.clientX,
          clientY: event.clientY,
          button: 0,
          buttons: event.type === 'pointerup' ? 0 : 1,
        }),
      );
    },
    { type, pointerId, clientX, clientY, isPrimary },
  );
}

async function runSession(browser, config) {
  const context = await browser.newContext({
    viewport: config.viewport,
    hasTouch: config.mobile,
    isMobile: config.mobile,
    deviceScaleFactor: config.mobile ? 3 : 1,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto(BASE_URL);
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);
  const center = await canvasCenter(page);
  const gpu = await readGpu(page);

  const first = await readDiag(page);
  const stats = {
    samples: 1,
    maxHeight: first.player.y,
    minHeight: first.player.y,
    jumpStarts: 0,
    airJumpsUsed: 0,
    slamsStarted: 0,
    cameraInvariantViolations: 0,
    groundInvariantViolations: 0,
    dprViolations: 0,
    maxRendererCalls: first.renderer.calls,
    maxTriangles: first.renderer.triangles,
    fps: [first.perf.fps],
    avgFrameMs: [first.perf.avgFrameMs],
    p95FrameMs: [first.perf.p95FrameMs],
  };
  let previous = first;
  let cycle = 0;
  let midScreenshotTaken = false;
  let slamInputsConfirmed = 0;
  const startedAt = Date.now();

  try {
    while (Date.now() - startedAt < DURATION_MS) {
      if (!config.mobile) {
        const phase = cycle % 5;
        if (phase === 0) {
          await page.keyboard.down('Space');
          await page.waitForTimeout(260);
          await page.keyboard.up('Space');
          await page.waitForTimeout(150);
        } else if (phase === 1) {
          await page.keyboard.down('Space');
          await page.waitForTimeout(90);
          await page.keyboard.up('Space');
          await page.keyboard.down('Space');
          await page.waitForTimeout(220);
          await page.keyboard.up('Space');
          await page.waitForTimeout(180);
        } else if (phase === 2) {
          await page.keyboard.down('Space');
          await page.waitForTimeout(220);
          await page.keyboard.press('ArrowDown');
          const slamSeen = await page
            .waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.player.slamming === true, null, {
              timeout: 1000,
            })
            .then(() => true)
            .catch(() => false);
          if (slamSeen) slamInputsConfirmed += 1;
          await page.waitForTimeout(160);
          await page.keyboard.up('Space');
          await page.waitForTimeout(220);
        } else if (phase === 3) {
          await page.waitForTimeout(300);
        } else {
          await page.keyboard.down('Space');
          await page.waitForTimeout(150);
          await page.keyboard.up('Space');
          await page.waitForTimeout(200);
        }
      } else {
        const phase = cycle % 5;
        if (phase === 0) {
          await page.touchscreen.tap(center.x, center.y);
          await page.waitForTimeout(350);
        } else if (phase === 1) {
          await dispatchPointer(page, 'pointerdown', 41, center.x, center.y, true);
          await page.waitForTimeout(100);
          await dispatchPointer(page, 'pointerdown', 42, center.x + 50, center.y + 20, false);
          await page.waitForTimeout(200);
          await dispatchPointer(page, 'pointerup', 41, center.x, center.y, true);
          await page.waitForTimeout(80);
          await dispatchPointer(page, 'pointerup', 42, center.x + 50, center.y + 20, false);
          await page.waitForTimeout(200);
        } else if (phase === 2) {
          await dispatchPointer(page, 'pointerdown', 43, center.x, center.y, true);
          await page.waitForTimeout(220);
          await dispatchPointer(page, 'pointermove', 43, center.x, center.y + 30, true);
          const slamSeen = await page
            .waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.player.slamming === true, null, {
              timeout: 1000,
            })
            .then(() => true)
            .catch(() => false);
          if (slamSeen) slamInputsConfirmed += 1;
          await page.waitForTimeout(180);
          await dispatchPointer(page, 'pointerup', 43, center.x, center.y + 30, true);
          await page.waitForTimeout(150);
        } else if (phase === 3) {
          await page.waitForTimeout(300);
        } else {
          await dispatchPointer(page, 'pointerdown', 44, center.x, center.y, true);
          await page.waitForTimeout(420);
          await dispatchPointer(page, 'pointerup', 44, center.x, center.y, true);
          await page.waitForTimeout(200);
        }
      }

      const diag = await readDiag(page);
      stats.samples += 1;
      stats.maxHeight = Math.max(stats.maxHeight, diag.player.y);
      stats.minHeight = Math.min(stats.minHeight, diag.player.y);
      if (previous.player.grounded && !diag.player.grounded) stats.jumpStarts += 1;
      if (previous.player.airJumpsLeft === 1 && diag.player.airJumpsLeft === 0) {
        stats.airJumpsUsed += 1;
      }
      if (!previous.player.slamming && diag.player.slamming) stats.slamsStarted += 1;
      if (Math.abs(diag.camera.x - diag.camera.lead - diag.player.x) > 1e-3) {
        stats.cameraInvariantViolations += 1;
      }
      if (
        Math.abs(
          diag.world.centerX -
            Math.round(diag.camera.x / diag.world.seamSpacing) * diag.world.seamSpacing,
        ) > 1e-3
      ) {
        stats.groundInvariantViolations += 1;
      }
      if (diag.canvas.dpr > 2) stats.dprViolations += 1;
      stats.maxRendererCalls = Math.max(stats.maxRendererCalls, diag.renderer.calls);
      stats.maxTriangles = Math.max(stats.maxTriangles, diag.renderer.triangles);
      stats.fps.push(diag.perf.fps);
      stats.avgFrameMs.push(diag.perf.avgFrameMs);
      stats.p95FrameMs.push(diag.perf.p95FrameMs);
      previous = diag;

      if (!midScreenshotTaken && Date.now() - startedAt >= DURATION_MS / 2) {
        midScreenshotTaken = true;
        await page.screenshot({
          path: path.join(ARTIFACT_DIR, `playtest-${config.name}.png`),
        });
      }

      await page.waitForTimeout(250);
      cycle += 1;
    }
  } finally {
    // no-op: the context closes below
  }

  const end = await readDiag(page);
  const durationMs = Date.now() - startedAt;
  const simElapsed = end.elapsed - first.elapsed;
  const distance = end.player.x - first.player.x;
  const result = {
    name: config.name,
    viewport: config.viewport,
    mobile: config.mobile,
    gpu,
    durationMs,
    simElapsed: Math.round(simElapsed * 100) / 100,
    distance: Math.round(distance * 100) / 100,
    expectedDistance: Math.round(8 * simElapsed * 100) / 100,
    frames: end.frame - first.frame,
    fixedSteps: end.fixedSteps - first.fixedSteps,
    cycles: cycle,
    samples: stats.samples,
    fps: {
      min: Math.min(...stats.fps),
      average: average(stats.fps),
      max: Math.max(...stats.fps),
    },
    frameMs: {
      averageOfAverages: average(stats.avgFrameMs),
      worstP95: Math.max(...stats.p95FrameMs),
    },
    maxHeight: Math.round(stats.maxHeight * 1000) / 1000,
    minHeight: Math.round(stats.minHeight * 1000) / 1000,
    jumpStartsObserved: stats.jumpStarts,
    airJumpsObserved: stats.airJumpsUsed,
    slamsStartedObserved: stats.slamsStarted,
    slamInputsConfirmed,
    cameraInvariantViolations: stats.cameraInvariantViolations,
    groundInvariantViolations: stats.groundInvariantViolations,
    dprViolations: stats.dprViolations,
    maxRendererCalls: stats.maxRendererCalls,
    maxTriangles: stats.maxTriangles,
    canvas: end.canvas,
    renderer: end.renderer,
    consoleErrors,
    pageErrors,
  };

  await context.close();
  return result;
}

async function main() {
  await mkdir(ARTIFACT_DIR, { recursive: true });
  const server = await createServer({
    server: { host: '127.0.0.1', port: PORT, strictPort: true },
    logLevel: 'error',
  });
  await server.listen();
  let browser;
  try {
    browser = await chromium.launch({ channel: 'chromium' });
    const results = [];
    results.push(
      await runSession(browser, {
        name: 'desktop',
        viewport: { width: 1280, height: 720 },
        mobile: false,
      }),
    );
    results.push(
      await runSession(browser, {
        name: 'mobile-landscape',
        viewport: { width: 844, height: 390 },
        mobile: true,
      }),
    );

    const report = {
      generatedAt: new Date().toISOString(),
      requestedDurationMs: DURATION_MS,
      results,
    };
    const outPath = path.join(ARTIFACT_DIR, 'phase1-playtest-60s.json');
    await writeFile(outPath, `${JSON.stringify(report, null, 2)}\n`);
    for (const result of results) {
      console.log(
        `${result.name}: ${result.durationMs}ms wall, ${result.simElapsed}s sim, ` +
          `distance=${result.distance} (expected ${result.expectedDistance}), ` +
          `fps min/avg/max=${result.fps.min}/${result.fps.average}/${result.fps.max}, ` +
          `violations camera=${result.cameraInvariantViolations} ground=${result.groundInvariantViolations}, ` +
          `errors=${result.consoleErrors.length}+${result.pageErrors.length}`,
      );
    }
    console.log(`Report: ${outPath}`);
  } finally {
    await browser?.close();
    await server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
