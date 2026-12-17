import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const OUT_DIR = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';

test('Phase 4 safeguards: audio lock, control isolation, visibility pause, and touch-target fit', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const consoleWarnings: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
    if (msg.type() === 'warning' && /audio|autoplay/i.test(msg.text())) {
      consoleWarnings.push(msg.text());
    }
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/?seed=19');
  await page.waitForFunction(() => (window.__JELLY_DIAGNOSTICS__?.frame ?? 0) > 10);
  await expect(page.locator('#loading-overlay')).toHaveClass(/hidden/);

  // 1. Audio stays uninitialized & locked before first user gesture
  const preGesture = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(preGesture.audioInitialized).toBe(false);
  expect(preGesture.audioUnlocked).toBe(false);
  expect(consoleWarnings).toEqual([]);

  // 2. Touch targets >= 44x44 px and HUD/canvas/evolution-ring fit within viewport
  const viewport = page.viewportSize()!;
  for (const selector of ['#shake-btn', '#pause-btn']) {
    const box = await page.locator(selector).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }

  for (const selector of ['#game-canvas', '#hud', '#evolution-ring']) {
    const box = await page.locator(selector).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(-1);
    expect(box!.y).toBeGreaterThanOrEqual(-1);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
  }

  // 3. Tapping UI controls (Pause, Mute, Resume, Shake) NEVER drops a jelly
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  await page.locator('#mute-btn').click();
  await page.locator('#resume-btn').click();
  await expect(page.locator('#pause-overlay')).toBeHidden();
  await page.locator('#shake-btn').click();

  const afterUiClicks = await page.evaluate(() => window.__JELLY_DIAGNOSTICS__!);
  expect(afterUiClicks.dropsCount).toBe(0);
  expect(afterUiClicks.shakesLeft).toBe(0);

  // 4. document.visibilitychange hidden auto-pauses and does not auto-resume unexpectedly
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('#pause-overlay')).toBeVisible();
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.paused)).toBe(true);

  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  expect(await page.evaluate(() => window.__JELLY_DIAGNOSTICS__?.paused)).toBe(true);
  await expect(page.locator('#pause-overlay')).toBeVisible();

  await page.locator('#resume-btn').click();
  await expect(page.locator('#pause-overlay')).toBeHidden();

  // Capture Phase 4 visual verification screenshot with a couple blobs & dropper
  await page.evaluate(() => {
    window.__JELLY_HOOKS__?.reset(19);
    window.__JELLY_HOOKS__?.spawnBlob(2, -1.1, 0.45);
    window.__JELLY_HOOKS__?.spawnBlob(4, 0.9, 0.65);
    window.__JELLY_HOOKS__?.spawnBlob(1, -0.2, 0.38);
    window.__JELLY_HOOKS__?.simulate(0.45);
  });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  mkdirSync(OUT_DIR, { recursive: true });
  await page.screenshot({ path: `${OUT_DIR}/${testInfo.project.name}-phase4.png` });

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
