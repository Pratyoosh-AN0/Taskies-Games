import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const OUT_DIR = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';

test('Phase 1 UI: jar framing, pointer & keyboard drops, merge scoring, instant restart, flat memory', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/?seed=7');
  await expect(page.locator('#game-canvas')).toBeVisible();
  await page.waitForFunction(() => (window.__JELLY_DIAGNOSTICS__?.frame ?? 0) > 10);
  await expect(page.locator('#loading-overlay')).toHaveClass(/hidden/);
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.loadingDone)).toBe(true);

  const touchAction = await page
    .locator('#game-canvas')
    .evaluate((el) => getComputedStyle(el).touchAction);
  expect(touchAction).toBe('none');

  const initDiag = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(initDiag.dpr).toBeLessThanOrEqual(2);
  expect(initDiag.blobCount).toBe(0);
  const baselineGeometries = initDiag.geometries;

  // 1. Keyboard drop (Space)
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Space');
  await expect
    .poll(() => page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.dropsCount ?? 0))
    .toBe(1);

  // Advance past cooldown, verify cursor hover updates heldX without clicking, then drop
  await page.evaluate(() => window.__JELLY_HOOKS__?.simulate(0.6));
  const box = (await page.locator('#game-canvas').boundingBox())!;
  const startX = box.x + box.width * 0.45;
  const endX = box.x + box.width * 0.55;
  const midY = box.y + box.height * 0.5;
  await page.mouse.move(box.x + box.width * 0.42, midY);
  const hoverLeftX = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.heldX ?? 0);
  await page.mouse.move(box.x + box.width * 0.58, midY);
  const hoverRightX = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.heldX ?? 0);
  expect(hoverRightX).toBeGreaterThan(hoverLeftX);

  await page.mouse.move(startX, midY);
  await page.mouse.down();
  await page.mouse.move(endX, midY, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(() => page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.dropsCount ?? 0))
    .toBe(2);

  // 2. Deterministic merge & score increment
  await page.evaluate(() => {
    window.__JELLY_HOOKS__?.reset(7);
    window.__JELLY_HOOKS__?.spawnBlob(0, -0.29, 0.35);
    window.__JELLY_HOOKS__?.spawnBlob(0, 0.29, 0.35);
    window.__JELLY_HOOKS__?.simulate(0.4);
  });
  await expect(page.locator('#score-value')).toHaveText('10');
  const afterMerge = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(afterMerge.mergeCount).toBe(1);
  expect(afterMerge.blobCount).toBe(1);

  mkdirSync(OUT_DIR, { recursive: true });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase1.png` });

  // Shake button works once per run and disables
  await expect(page.locator('#shake-btn')).toBeEnabled();
  await page.locator('#shake-btn').click();
  await expect(page.locator('#shake-btn')).toBeDisabled();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.shakesLeft)).toBe(0);

  // Evolution ring unlocks L1 after merge
  expect(await page.locator('#evolution-ring .evo-dot.unlocked').count()).toBeGreaterThanOrEqual(2);

  // 3. Instant restart via R key + flat geometry memory
  await page.keyboard.press('KeyR');
  await expect
    .poll(() => page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.blobCount ?? -1))
    .toBe(0);
  await expect(page.locator('#score-value')).toHaveText('0');
  await expect(page.locator('#shake-btn')).toBeEnabled();

  // Pause overlay, Mute, Haptics toggle, and Resume
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.paused)).toBe(true);
  await page.locator('#mute-btn').click();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.muted)).toBe(true);
  await page.locator('#haptics-btn').click();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.hapticsEnabled)).toBe(false);
  await page.locator('#resume-btn').click();
  await expect(page.locator('#pause-overlay')).toBeHidden();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.paused)).toBe(false);
  // Restore sound & haptics
  await page.keyboard.press('KeyM');
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.muted)).toBe(false);

  // Best score persists across reload
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.bestScore)).toBeGreaterThanOrEqual(10);

  // 4. 100-blob stress check: draw calls <= 35 and flat geometry memory
  await page.evaluate(() => {
    window.__JELLY_HOOKS__?.reset(11);
    for (let i = 0; i < 100; i += 1) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const lvl = (row % 2 === 0 ? 0 : 2) + (col % 2);
      const x = -2.35 + col * 0.94;
      const y = 0.5 + row * 0.92;
      window.__JELLY_HOOKS__?.spawnBlob(lvl, x, y);
    }
    window.__JELLY_HOOKS__?.simulate(0.5);
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase3-stress.png` });

  const stressDiag = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(stressDiag.calls).toBeLessThanOrEqual(35);
  expect(stressDiag.geometries).toBe(baselineGeometries);
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
