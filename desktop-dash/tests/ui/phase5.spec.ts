import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

test('Phase 5 art & juice: Fredoka font, <35 draw calls, flat geometries, skin switch, death-only shake', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.addInitScript(() => {
    localStorage.setItem('desktop-dash:v1:checkmarks', '60');
  });

  await page.goto('/');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);

  // Verify Fredoka font loaded.
  const fredokaLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    await document.fonts.load('700 16px Fredoka');
    return document.fonts.check('700 16px Fredoka');
  });
  expect(fredokaLoaded).toBe(true);

  // Jump in normal play -> cameraShakeOffset must stay strictly 0.
  if (isMobile) {
    const box = (await page.locator('#game-canvas').boundingBox())!;
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  } else {
    await page.keyboard.press('Space');
  }
  await page.waitForTimeout(180);
  const midJump = await readDiag(page);
  expect(midJump.cameraShakeOffset.x).toBe(0);
  expect(midJump.cameraShakeOffset.y).toBe(0);
  expect(midJump.renderer.calls).toBeLessThan(35);
  const initialGeos = midJump.renderer.geometries;

  await page.screenshot({
    path: `test-results/phase5-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Switch skin in pause menu -> persists across reload.
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  await page.locator('[data-skin-id="check-gold"]').click();
  expect((await readDiag(page)).selectedSkin).toBe('check-gold');

  await page.reload();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
  const reloaded = await readDiag(page);
  expect(reloaded.selectedSkin).toBe('check-gold');
  expect(reloaded.renderer.geometries).toBe(initialGeos);

  // Trigger death -> cameraShakeOffset activates (> 0) and decays back to 0.
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.forceDeath?.('error-popup');
  });
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.flowState === 'dead');
  const shakeSample = await page.evaluate(
    () =>
      new Promise<{ maxMag: number }>((resolve) => {
        let maxMag = 0;
        let ticks = 0;
        const probe = () => {
          const d = window.__THREE_GAME_DIAGNOSTICS__;
          if (d) {
            const mag = Math.hypot(d.cameraShakeOffset.x, d.cameraShakeOffset.y);
            if (mag > maxMag) maxMag = mag;
          }
          ticks += 1;
          if (ticks >= 12) resolve({ maxMag });
          else requestAnimationFrame(probe);
        };
        requestAnimationFrame(probe);
      }),
  );
  expect(shakeSample.maxMag).toBeGreaterThan(0);

  await page.waitForTimeout(300);
  const settled = await readDiag(page);
  expect(settled.cameraShakeOffset.x).toBe(0);
  expect(settled.cameraShakeOffset.y).toBe(0);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
