import { expect, test } from '@playwright/test';

test('Phase 1 playability, draw-call budget, and controls', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  const canvas = page.locator('#game-canvas');
  await expect(canvas).toBeVisible();

  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));
  await page.waitForTimeout(350);

  const initial = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(initial.drawCalls).toBeLessThanOrEqual(20);
  expect(initial.stage).toBe(1);
  expect(initial.totalStages).toBeGreaterThanOrEqual(3);

  const isMobile = testInfo.project.name.startsWith('mobile-');

  if (!isMobile) {
    // Desktop: immediate W/D steering + C camera toggle + R reset
    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(450);
    await page.keyboard.up('KeyW');
    await page.keyboard.up('KeyD');

    const moved = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(moved.pos.z).toBeLessThan(initial.pos.z - 0.5);

    await page.keyboard.press('KeyC');
    await page.waitForTimeout(100);
    const camThird = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(camThird.cameraMode).toBe('third-person');

    await page.screenshot({ path: 'test-results/phase1-desktop.png' });

    await page.keyboard.press('KeyR');
    await page.waitForTimeout(120);
    const afterReset = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(afterReset.resetCount).toBeGreaterThan(moved.resetCount);
    expect(afterReset.stage).toBe(1);
  } else {
    // Mobile landscape: hit target >= 44x44 and single-finger touch-drag steering
    const restartBtn = page.locator('#restart-btn');
    const box = await restartBtn.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    // Simulate horizontal touch-drag on canvas
    await page.evaluate(() => {
      const c = document.getElementById('game-canvas')!;
      c.dispatchEvent(
        new PointerEvent('pointerdown', {
          pointerId: 1,
          pointerType: 'touch',
          clientX: 300,
          clientY: 200,
          bubbles: true,
        }),
      );
      window.dispatchEvent(
        new PointerEvent('pointermove', {
          pointerId: 1,
          pointerType: 'touch',
          clientX: 410,
          clientY: 200,
          bubbles: true,
        }),
      );
    });
    await page.waitForTimeout(300);
    await page.evaluate(() => {
      window.dispatchEvent(
        new PointerEvent('pointerup', {
          pointerId: 1,
          pointerType: 'touch',
          clientX: 410,
          clientY: 200,
          bubbles: true,
        }),
      );
    });

    await page.screenshot({ path: 'test-results/phase1-mobile-landscape.png' });

    await restartBtn.tap();
    await page.waitForTimeout(100);
    const afterTap = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
    expect(afterTap.resetCount).toBeGreaterThan(initial.resetCount);
  }

  expect(errors).toEqual([]);
});
