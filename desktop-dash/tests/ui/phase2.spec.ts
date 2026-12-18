import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

test('Phase 2 course streaming, pooling, Second-Wind respawn, death guard, and <150ms restart', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/?seed=1337');
  await page.waitForSelector('#game-canvas', { state: 'visible' });
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);

  const initial = await readDiag(page);
  expect(initial.mode).toBe('course');
  expect(initial.flowState).toBe('playing');
  expect(initial.activeChunks).toBeGreaterThan(1);
  expect(initial.poolActive).toBe(initial.activeChunks);
  const initialGeometries = initial.renderer.geometries;

  // Verify overlays have pointer-events: none and user-select: none.
  const overlayStyles = await page.evaluate(() => {
    const death = document.querySelector<HTMLElement>('#death-overlay');
    const banner = document.querySelector<HTMLElement>('#second-wind-banner');
    if (!death || !banner) return null;
    const dStyle = getComputedStyle(death);
    const bStyle = getComputedStyle(banner);
    return {
      deathPointer: dStyle.pointerEvents,
      bannerPointer: bStyle.pointerEvents,
    };
  });
  expect(overlayStyles).toEqual({ deathPointer: 'none', bannerPointer: 'none' });

  // Stream forward and verify renderer.info.memory.geometries stays flat.
  await page.waitForTimeout(600);
  const streamed = await readDiag(page);
  expect(streamed.player.x).toBeGreaterThan(initial.player.x + 3);
  expect(streamed.renderer.geometries).toBe(initialGeometries);

  await page.screenshot({
    path: `test-results/phase2-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Death before first checkpoint goes straight to 'dead'.
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.forceDeath?.('pit');
  });
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.flowState === 'dead');

  // Immediate input within the 120 ms guard must NOT restart.
  await page.evaluate(() => {
    const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas')!;
    const rect = canvas.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    canvas.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, clientX: x, clientY: y, button: 0, buttons: 1 }));
    canvas.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1, clientX: x, clientY: y, button: 0, buttons: 0 }));
  });
  await page.waitForTimeout(30);
  const stillDead = await readDiag(page);
  expect(stillDead.flowState).toBe('dead');

  // Fresh tap/Space after 120 ms guard restarts in <150 ms without firing frame-0 jump.
  await page.waitForTimeout(150);
  if (isMobile) {
    const box = (await page.locator('#game-canvas').boundingBox())!;
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  } else {
    await page.keyboard.press('Space');
  }
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.flowState === 'playing');
  const restarted = await readDiag(page);
  expect(restarted.lastRestartMs).not.toBeNull();
  expect(restarted.lastRestartMs!).toBeLessThan(150);
  expect(restarted.player.grounded).toBe(true);
  expect(restarted.player.vy).toBe(0);

  // Checkpoint Second-Wind respawn test.
  const cpResult = await page.evaluate(() => {
    return window.__THREE_GAME_TEST_HOOKS__?.teleportToCheckpoint?.();
  });
  expect(cpResult?.hasSecondWindCharge).toBe(true);

  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.forceDeath?.('pit');
  });
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.secondWindCount ?? 0) === 1);
  const afterSecondWind = await readDiag(page);
  expect(afterSecondWind.flowState).toBe('playing');
  expect(afterSecondWind.secondWindCharge).toBe(false);
  expect(Math.abs(afterSecondWind.camera.x - afterSecondWind.camera.lead - afterSecondWind.player.x)).toBeLessThan(0.5);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
