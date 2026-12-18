import { expect, test } from '@playwright/test';

test('Phase 4: Loading hide, Pause/Settings modal, sensitivity persistence, DPR<=2 & drawCalls<=32', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));
  await expect(page.locator('#loading-overlay')).toBeHidden();

  const pauseBtn = page.locator('#pause-btn');
  const pauseBox = await pauseBtn.boundingBox();
  expect(pauseBox).not.toBeNull();
  expect(pauseBox!.width).toBeGreaterThanOrEqual(44);
  expect(pauseBox!.height).toBeGreaterThanOrEqual(44);

  await pauseBtn.click();
  await expect(page.locator('#pause-overlay')).toBeVisible();

  const pausedState = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(pausedState.paused).toBe(true);
  expect(pausedState.dpr).toBeLessThanOrEqual(2);
  expect(pausedState.drawCalls).toBeLessThanOrEqual(32);

  // Verify Pause card fits within viewport (scrollable if tall)
  const cardBox = await page.locator('#pause-overlay .menu-card').boundingBox();
  expect(cardBox).not.toBeNull();
  const vp = page.viewportSize()!;
  expect(cardBox!.height).toBeLessThanOrEqual(vp.height);

  // Adjust Touch Sensitivity slider and toggle Haptics + Sound
  await page.locator('#pause-touch-sens').fill('1.6');
  await page.locator('#pause-touch-sens').dispatchEvent('input');
  await page.locator('#pause-haptics-btn').click();
  await page.locator('#pause-mute-btn').click();

  await page.locator('#pause-resume-btn').click();
  await expect(page.locator('#pause-overlay')).toBeHidden();

  // Reload and verify Touch Sensitivity persisted
  await page.reload();
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));
  const afterReload = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(afterReload.touchSensitivity).toBeCloseTo(1.6, 1);

  const shotName =
    testInfo.project.name === 'mobile-portrait'
      ? 'test-results/phase4-mobile-portrait.png'
      : testInfo.project.name === 'mobile-landscape'
        ? 'test-results/phase4-mobile-landscape.png'
        : 'test-results/phase4-desktop.png';
  await page.screenshot({ path: shotName });

  expect(errors).toEqual([]);
});
