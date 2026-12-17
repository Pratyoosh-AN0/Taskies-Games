import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const OUT_DIR = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';

test('Phase 5: Daily Seed parity, separate Daily PB, Stats modal, and Palette unlock/switching', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  // 1. Load ?daily=1 and verify Daily badge, deterministic seed, and initial drop pair parity
  await page.goto('/?daily=1');
  await page.waitForFunction(() => (window.__JELLY_DIAGNOSTICS__?.frame ?? 0) > 10);
  await expect(page.locator('#daily-badge')).toBeVisible();
  const daily1 = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(daily1.dailyMode).toBe(true);
  expect(daily1.seed).toBeGreaterThan(1);

  // Trigger a drop + merge in Daily mode to verify Daily PB updates WITHOUT touching Classic PB
  await page.keyboard.press('Space');
  await page.evaluate(() => {
    window.__JELLY_HOOKS__?.spawnBlob(0, -0.29, 0.35);
    window.__JELLY_HOOKS__?.spawnBlob(0, 0.29, 0.35);
    window.__JELLY_HOOKS__?.simulate(0.4);
  });
  await expect(page.locator('#score-value')).toHaveText('10');
  const afterDailyScore = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(afterDailyScore.dailyBestScore).toBe(10);
  expect(afterDailyScore.bestScore).toBe(0);
  expect(afterDailyScore.stats.runsPlayed).toBe(1);
  expect(afterDailyScore.stats.totalMerges).toBe(1);

  // Reload ?daily=1 and confirm identical initial held/next + persisted Daily PB & Stats
  await page.reload();
  await page.waitForFunction(() => (window.__JELLY_DIAGNOSTICS__?.frame ?? 0) > 10);
  const daily2 = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(daily2.seed).toBe(daily1.seed);
  expect(daily2.heldLevel).toBe(daily1.heldLevel);
  expect(daily2.nextLevel).toBe(daily1.nextLevel);
  expect(daily2.dailyBestScore).toBe(10);
  expect(daily2.bestScore).toBe(0);

  // 2. Toggle Daily Seed off inside Pause menu & open/close Stats modal
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  await page.locator('#stats-btn').click();
  await expect(page.locator('#stats-overlay')).toBeVisible();
  await expect(page.locator('#stat-runs')).toHaveText('1');
  await expect(page.locator('#stat-merges')).toHaveText('1');
  await expect(page.locator('#stat-daily-best')).toHaveText('10');
  const closeBox = await page.locator('#stats-close-btn').boundingBox();
  expect(closeBox).not.toBeNull();
  expect(closeBox!.width).toBeGreaterThanOrEqual(44);
  expect(closeBox!.height).toBeGreaterThanOrEqual(44);
  await page.locator('#stats-close-btn').click();
  await expect(page.locator('#stats-overlay')).toBeHidden();
  await expect(page.locator('#pause-overlay')).toBeVisible();

  await page.locator('#daily-btn').click();
  await expect(page.locator('#daily-badge')).toBeHidden();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.dailyMode)).toBe(false);

  // 3. Milestone palette unlock (pre-seed 6,000 PB -> unlocks Berry Sorbet), switch & persist
  await page.evaluate(() => {
    window.localStorage.setItem('jelly-drop:v1:bestScore', '6000');
  });
  await page.goto('/?seed=7');
  await page.waitForFunction(() => (window.__JELLY_DIAGNOSTICS__?.frame ?? 0) > 10);
  const preSwitch = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(preSwitch.unlockedSets).toContain('sorbet');
  const baselineGeometries = preSwitch.geometries;

  await page.locator('#pause-btn').click();
  await page.locator('#palette-btn').click();
  await expect(page.locator('#palette-btn')).toContainText('Berry Sorbet');
  await page.locator('#resume-btn').click();

  await page.reload();
  await page.waitForFunction(() => (window.__JELLY_DIAGNOSTICS__?.frame ?? 0) > 10);
  const afterReload = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(afterReload.selectedSet).toBe('sorbet');
  expect(afterReload.calls).toBeLessThanOrEqual(35);
  expect(afterReload.geometries).toBe(baselineGeometries);

  // Spawn a few blobs in Berry Sorbet palette and capture Phase 5 screenshot
  await page.evaluate(() => {
    window.__JELLY_HOOKS__?.spawnBlob(0, -1.0, 0.4);
    window.__JELLY_HOOKS__?.spawnBlob(2, 0.0, 0.5);
    window.__JELLY_HOOKS__?.spawnBlob(4, 1.1, 0.7);
    window.__JELLY_HOOKS__?.simulate(0.4);
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  mkdirSync(OUT_DIR, { recursive: true });
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase5.png` });

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
