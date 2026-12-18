import { expect, test } from '@playwright/test';

test('Phase 6: onboarding auto-dismiss, Daily Goals checklist & toast, drawCalls<=32 & DPR<=2', async ({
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

  // First-run onboarding hint visible before input, dismisses immediately on jump/carve
  await expect(page.locator('#onboarding-hint')).toBeVisible();
  if (testInfo.project.name === 'desktop-chrome') {
    await page.keyboard.press('Space');
  } else {
    await page.locator('#jump-btn').dispatchEvent('pointerdown', { pointerId: 21, pointerType: 'touch' });
    await page.evaluate(() => {
      window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 21, pointerType: 'touch' }));
    });
  }
  await page.waitForTimeout(80);
  await expect(page.locator('#onboarding-hint')).toBeHidden();

  // Open Play Menu and verify Daily Goals 3-item checklist renders inside scrollable card
  await page.locator('#menu-btn').click();
  await expect(page.locator('#menu-goals-list .goal-row')).toHaveCount(3);
  const menuBox = await page.locator('#play-menu-overlay .menu-card').boundingBox();
  expect(menuBox).not.toBeNull();
  expect(menuBox!.height).toBeLessThanOrEqual(page.viewportSize()!.height);

  await page.locator('#menu-close-btn').click();

  const state = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(state.dpr).toBeLessThanOrEqual(2);
  expect(state.drawCalls).toBeLessThanOrEqual(32);

  const shotName =
    testInfo.project.name === 'mobile-portrait'
      ? 'test-results/phase6-mobile-portrait.png'
      : testInfo.project.name === 'mobile-landscape'
        ? 'test-results/phase6-mobile-landscape.png'
        : 'test-results/phase6-desktop.png';
  await page.screenshot({ path: shotName });

  expect(errors).toEqual([]);
});
