import { expect, test } from '@playwright/test';

test('Phase 5 stress & mobile perf: 100 simultaneous enemies, dark tiles + 3D Tesla beams, zero leak, <= 80 draw calls', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  const isMobile = testInfo.project.name !== 'desktop-chrome';

  await page.goto('/?seed=2');
  await page.evaluate(() => {
    const raw = localStorage.getItem('tabletop-siege:v1');
    const saved = raw ? JSON.parse(raw) : {};
    saved.seenIntroTutorial = true;
    saved.seenNudge = true;
    saved.seenTutorials = { dart: true, mortar: true, frost: true, tesla: true };
    localStorage.setItem('tabletop-siege:v1', JSON.stringify(saved));
  });
  await page.reload();
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);

  // Trigger 100-enemy stress test with 12 active upgraded towers (including Storm Teslas)
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.spawnStressTest?.(100));
  await page.waitForTimeout(150);

  const initialDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(initialDiag.enemiesAlive).toBeGreaterThanOrEqual(90);
  expect(initialDiag.renderer.calls).toBeLessThanOrEqual(80);
  expect(initialDiag.renderer.triangles).toBeLessThanOrEqual(150000);
  if (isMobile) {
    expect(initialDiag.mobileLite).toBe(true);
    expect(initialDiag.canvas.dpr).toBeLessThanOrEqual(1.5);
  } else {
    expect(initialDiag.canvas.dpr).toBeLessThanOrEqual(2);
  }

  // Step active 100-enemy combat and measure CPU sim time & GPU memory stability across ~120 ticks
  const simStart = Date.now();
  await page.evaluate(() => {
    for (let i = 0; i < 6; i += 1) {
      window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.1);
    }
  });
  const outDir = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p5-stress.png` });

  await page.evaluate(() => {
    for (let i = 0; i < 34; i += 1) {
      window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.1);
    }
  });
  const totalSimElapsedMs = Date.now() - simStart;
  const cpuMsPer30HzStep = totalSimElapsedMs / 120;

  // Let live rAF run briefly so Loop perf metrics populate cleanly
  await page.waitForTimeout(350);
  const afterDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);

  expect(afterDiag.renderer.calls).toBeLessThanOrEqual(80);
  expect(afterDiag.renderer.geometries).toBe(initialDiag.renderer.geometries);
  expect(afterDiag.renderer.textures).toBe(initialDiag.renderer.textures);
  expect(cpuMsPer30HzStep).toBeLessThan(8);

  console.log(
    `[${testInfo.project.name}] Stress diag:`,
    JSON.stringify({
      calls: initialDiag.renderer.calls,
      triangles: initialDiag.renderer.triangles,
      geometries: afterDiag.renderer.geometries,
      textures: afterDiag.renderer.textures,
      dpr: initialDiag.canvas.dpr,
      mobileLite: initialDiag.mobileLite,
      cpuMsPerStep: Number(cpuMsPer30HzStep.toFixed(2)),
      perf: afterDiag.perf,
    }),
  );

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
