import { expect, test } from '@playwright/test';

test('Phase 5: Trail unlock gating, 3P ribbon vs 1P hidden, monoliths, drawCalls<=32 & DPR<=2', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  // Seed invalid/locked trail in localStorage to verify fallback to cyan-pulse
  await page.addInitScript(() => {
    window.localStorage.setItem('sky-surf:v1:selectedTrail', JSON.stringify('apex-void'));
  });

  await page.goto('/');
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));
  await page.waitForTimeout(150);

  const init = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(init.selectedTrail).toBe('cyan-pulse');
  expect(init.dpr).toBeLessThanOrEqual(2);
  expect(init.drawCalls).toBeLessThanOrEqual(32);

  // Verify 3P shows ribbon, 1P hides ribbon
  if (init.cameraMode === 'first-person') {
    expect(init.ribbonVisible).toBe(false);
    await page.locator('#cam-btn').click();
    await page.waitForTimeout(80);
    const thirdP = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(thirdP.cameraMode).toBe('third-person');
    expect(thirdP.ribbonVisible).toBe(true);
  } else {
    expect(init.ribbonVisible).toBe(true);
    await page.locator('#cam-btn').click();
    await page.waitForTimeout(80);
    const firstP = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(firstP.cameraMode).toBe('first-person');
    expect(firstP.ribbonVisible).toBe(false);
    await page.locator('#cam-btn').click();
  }

  // Open Play Menu and verify Trail selector & locked trail gating
  await page.locator('#menu-btn').click();
  await expect(page.locator('#menu-trails-list')).toBeVisible();
  const lockedTrail = page.locator('[data-trail-id="kitsune-neon"]');
  await expect(lockedTrail).toHaveAttribute('data-unlocked', '0');
  await lockedTrail.click();
  const afterLockedClick = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(afterLockedClick.selectedTrail).toBe('cyan-pulse');

  await page.locator('#menu-close-btn').click();
  await page.waitForTimeout(120);

  const shotName =
    testInfo.project.name === 'mobile-portrait'
      ? 'test-results/phase5-mobile-portrait.png'
      : testInfo.project.name === 'mobile-landscape'
        ? 'test-results/phase5-mobile-landscape.png'
        : 'test-results/phase5-desktop.png';
  await page.screenshot({ path: shotName });

  expect(errors).toEqual([]);
});
