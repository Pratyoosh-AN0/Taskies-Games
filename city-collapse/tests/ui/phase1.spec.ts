import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const OUT_DIR = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';

test('Phase 1 UI: two-tower scene, WASD move, tool switch, base cut topple, draw-call budget, flat geometries', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/?mode=slice');
  await expect(page.locator('#game-canvas')).toBeVisible();
  await page.waitForFunction(() => (window.__CITY_DIAGNOSTICS__?.frame ?? 0) > 8);

  const initDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(initDiag.solidCells).toBeGreaterThan(3000);
  expect(initDiag.staticInstanceCount).toBe(initDiag.exposedCellCount);
  expect(initDiag.calls).toBeLessThanOrEqual(35);
  expect(initDiag.dpr).toBeLessThanOrEqual(2);
  const baselineGeometries = initDiag.geometries;

  // Click Play to dismiss overlay and test WASD movement + tool switching
  await page.locator('#resume-btn').click();
  await expect(page.locator('#lock-overlay')).toHaveClass(/hidden/);

  const zBefore = initDiag.playerZ;
  await page.keyboard.down('KeyW');
  await page.waitForTimeout(220);
  await page.keyboard.up('KeyW');
  const zAfter = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!.playerZ);
  expect(zAfter).toBeLessThan(zBefore);

  await page.keyboard.press('Digit2');
  await expect(page.locator('#tool-name')).toContainText('Prototype RPG');
  await page.keyboard.press('Digit1');
  await expect(page.locator('#tool-name')).toContainText('Sledgehammer');

  // Cut Tower A's +X base and simulate mid-domino impact into Tower B
  await page.evaluate(() => {
    window.__CITY_HOOKS__?.setPlayerPose(0, 0, 14, 0, 0.24);
    window.__CITY_HOOKS__?.cutTowerBase(0, 3, 7, 2);
    window.__CITY_HOOKS__?.simulate(1.8);
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  mkdirSync(OUT_DIR, { recursive: true });
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase1-domino.png` });

  const midDomino = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(midDomino.towerBCellsDestroyed).toBeGreaterThanOrEqual(40);
  expect(midDomino.towerBLoadBearingDestroyed).toBeGreaterThanOrEqual(15);
  expect(midDomino.towerBChunksSpawned).toBeGreaterThanOrEqual(1);

  // Finish topple + Tower B collapse and settle within 8.0s total
  await page.evaluate(() => {
    window.__CITY_HOOKS__?.simulate(6.2);
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase1-toppled.png` });

  const postTopple = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(postTopple.toppleCount).toBeGreaterThanOrEqual(1);
  expect(postTopple.towerBCellsDestroyed).toBeGreaterThanOrEqual(40);
  expect(postTopple.activeChunks).toBe(0);
  expect(postTopple.staticInstanceCount).toBe(postTopple.exposedCellCount);
  expect(postTopple.calls).toBeLessThanOrEqual(35);

  // Instant reset with R key -> geometries stay flat and cells restore
  await page.keyboard.press('KeyR');
  await expect
    .poll(() => page.evaluate(() => window.__CITY_DIAGNOSTICS__?.toppleCount ?? -1))
    .toBe(0);
  const afterReset = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
  expect(afterReset.solidCells).toBe(initDiag.solidCells);
  expect(afterReset.staticInstanceCount).toBe(afterReset.exposedCellCount);
  expect(afterReset.geometries).toBe(baselineGeometries);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
