import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const OUT_DIR = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';

test('Phase 2 UI: 4x4 seeded city, multi-tower collapse draw calls, 20 rebuilds zero GPU leaks, 4x-throttled mobile rebuild', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  // 1. Desktop 4x4 seeded city
  await page.goto('/?seed=7');
  await expect(page.locator('#game-canvas')).toBeVisible();
  await page.waitForFunction(() => (window.__CITY_DIAGNOSTICS__?.frame ?? 0) > 8);

  const initDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(initDiag.activeBuildings).toBeGreaterThanOrEqual(6);
  expect(initDiag.propCount).toBeGreaterThan(0);
  expect(initDiag.solidCells).toBeLessThanOrEqual(20_000);
  expect(initDiag.staticInstanceCount).toBe(initDiag.exposedCellCount);
  expect(initDiag.calls).toBeLessThanOrEqual(35);
  const baselineGeometries = initDiag.geometries;
  const baselineTextures = initDiag.textures;

  // Trigger tallest-tower collapse and verify draw calls stay <= 35
  await page.evaluate(() => {
    window.__CITY_HOOKS__?.setPlayerPose(-11, 0, 14, 0, 0.22);
    window.__CITY_HOOKS__?.cutTallestTower();
    window.__CITY_HOOKS__?.simulate(1.2);
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  mkdirSync(OUT_DIR, { recursive: true });
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase2-city.png` });

  const midCollapse = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(midCollapse.calls).toBeLessThanOrEqual(35);
  expect(midCollapse.staticInstanceCount).toBe(midCollapse.exposedCellCount);

  // Settle collapse cleanly
  await page.evaluate(() => window.__CITY_HOOKS__?.simulate(5.5));
  const settled = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(settled.activeChunks).toBe(0);

  // 2. 20 consecutive city rebuilds -> geometries and textures stay flat (zero GPU leaks)
  await page.evaluate(() => {
    for (let s = 10; s < 30; s += 1) {
      window.__CITY_HOOKS__?.rebuildCity(s, false);
    }
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const afterRebuilds = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(afterRebuilds.geometries).toBe(baselineGeometries);
  expect(afterRebuilds.textures).toBe(baselineTextures);

  // 3. Phone profile (?mobile=1): <= 12,000 cells, <= 25 draw calls, <= 60 ms rebuild under 4x CPU throttling
  await page.goto('/?seed=7&mobile=1');
  await page.waitForFunction(() => (window.__CITY_DIAGNOSTICS__?.frame ?? 0) > 8);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const mobileRebuildMs = await page.evaluate(() => window.__CITY_HOOKS__!.rebuildCity(15, true));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  console.log(`Mobile 4x-throttled rebuild: ${mobileRebuildMs.toFixed(2)} ms`);
  expect(mobileRebuildMs).toBeLessThanOrEqual(60);

  const mobileDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(mobileDiag.solidCells).toBeLessThanOrEqual(12_000);
  expect(mobileDiag.dpr).toBeLessThanOrEqual(1.5);
  expect(mobileDiag.calls).toBeLessThanOrEqual(25);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
