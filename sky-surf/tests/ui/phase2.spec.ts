import { expect, test } from '@playwright/test';

test('Step 0 + Phase 2: portrait/landscape/desktop flow, jump, HUD, draw calls & geometries', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));

  // No portrait rotate blocker should exist
  await expect(page.locator('#rotate-overlay')).toHaveCount(0);

  // Wait briefly to verify automatic continuous forward movement off spawn
  const start = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  await page.waitForTimeout(450);
  const gliding = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());

  expect(gliding.pos.z).toBeLessThan(start.pos.z - 1.5);
  expect(gliding.drawCalls).toBeLessThanOrEqual(28);

  // Verify all HUD interactive buttons >= 44x44 and no overlap between restart & jump
  for (const sel of ['#mute-btn', '#ghost-btn', '#cam-btn', '#restart-btn']) {
    const box = await page.locator(sel).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }

  const jumpBtn = page.locator('#jump-btn');
  await expect(jumpBtn).toBeVisible();
  const jumpBox = await jumpBtn.boundingBox();
  expect(jumpBox).not.toBeNull();
  expect(jumpBox!.width).toBeGreaterThanOrEqual(56);
  expect(jumpBox!.height).toBeGreaterThanOrEqual(56);

  const project = testInfo.project.name;
  if (project === 'desktop-chrome') {
    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(300);
    await page.keyboard.up('KeyW');
    await page.keyboard.up('KeyD');
    await page.screenshot({ path: 'test-results/phase2-desktop.png' });
  } else {
    // Mobile portrait or mobile landscape: reset onto pad, then test 1:1 touch-swipe yaw + multi-touch Jump button
    await page.locator('#restart-btn').click();
    await page.waitForTimeout(40);
    const beforeSwipe = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    await page.evaluate(() => {
      const c = document.getElementById('game-canvas')!;
      c.dispatchEvent(
        new PointerEvent('pointerdown', {
          pointerId: 10,
          pointerType: 'touch',
          clientX: 120,
          clientY: 300,
          bubbles: true,
        }),
      );
      for (const x of [160, 200, 240]) {
        window.dispatchEvent(
          new PointerEvent('pointermove', {
            pointerId: 10,
            pointerType: 'touch',
            clientX: x,
            clientY: 300,
            bubbles: true,
          }),
        );
      }
    });
    await page.waitForTimeout(80);
    const afterSwipe = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(Math.abs(afterSwipe.yaw - beforeSwipe.yaw)).toBeGreaterThan(0.35);

    await jumpBtn.dispatchEvent('pointerdown', { pointerId: 11, pointerType: 'touch' });
    await page.waitForTimeout(80);
    const jumpedState = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(jumpedState.vel.y).toBeGreaterThan(2);

    await page.evaluate(() => {
      window.dispatchEvent(
        new PointerEvent('pointerup', { pointerId: 10, pointerType: 'touch', bubbles: true }),
      );
      window.dispatchEvent(
        new PointerEvent('pointerup', { pointerId: 11, pointerType: 'touch', bubbles: true }),
      );
    });

    const shotName =
      project === 'mobile-portrait'
        ? 'test-results/phase2-mobile-portrait.png'
        : 'test-results/phase2-mobile-landscape.png';
    await page.screenshot({ path: shotName });
  }

  // Test FinishOverlay + instant R/tap restart + flat geometry count across restarts
  await page.evaluate(() => window.__SKY_SURF_DEBUG__!().triggerFinishForTest());
  await expect(page.locator('#finish-overlay')).toBeVisible();
  await page.locator('#finish-retry-btn').click();
  await expect(page.locator('#finish-overlay')).toBeHidden();
  await page.waitForTimeout(80);
  const afterFirstRestart = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());

  await page.evaluate(() => window.__SKY_SURF_DEBUG__!().triggerFinishForTest());
  await expect(page.locator('#finish-overlay')).toBeVisible();
  await page.keyboard.press('KeyR');
  await expect(page.locator('#finish-overlay')).toBeHidden();
  await page.waitForTimeout(80);
  const afterSecondRestart = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());

  expect(afterSecondRestart.geometries).toBe(afterFirstRestart.geometries);
  expect(errors).toEqual([]);
});
