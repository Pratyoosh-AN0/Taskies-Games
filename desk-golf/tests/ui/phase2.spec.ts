import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

async function drag(
  page: Page,
  from: { x: number; y: number },
  to: { x: number; y: number },
  pointerId = 71,
): Promise<void> {
  const send = (type: string, x: number, y: number, buttons: number) =>
    page.evaluate(
      ({ t, px, py, btn, id }) => {
        const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas')!;
        canvas.dispatchEvent(
          new PointerEvent(t, {
            bubbles: true,
            cancelable: true,
            pointerId: id,
            pointerType: 'touch',
            isPrimary: true,
            clientX: px,
            clientY: py,
            button: 0,
            buttons: btn,
          }),
        );
      },
      { t: type, px: x, py: y, btn: buttons, id: pointerId },
    );
  await send('pointerdown', from.x, from.y, 1);
  await page.waitForTimeout(50);
  await send('pointermove', to.x, to.y, 1);
  await page.waitForTimeout(50);
  await send('pointerup', to.x, to.y, 0);
}

test('Phase 2: 3D progression, HUD isolation, ink penalty, GPU disposal & scorecard', async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000);
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

  await page.goto('/?mode=classic');
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.skipIntro());

  const baseline = await readDiag(page);
  expect(baseline.holeIndex).toBe(0);
  expect(baseline.par).toBe(2);
  expect(baseline.holeCount).toBe(9);
  expect(baseline.renderer.calls).toBeLessThanOrEqual(45);

  for (const sel of ['#btn-camera', '#btn-restart', '#btn-scorecard']) {
    const box = await page.locator(sel).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }

  // Clicking Scorecard mid-round shows '—' for unplayed holes and disables drag-aim
  await page.locator('#btn-scorecard').click();
  await expect(page.locator('#scorecard-overlay')).toBeVisible();
  await expect(page.locator('#scorecard-total-strokes')).toHaveText('—');
  const closeBox = await page.locator('#btn-scorecard-close').boundingBox();
  expect(closeBox!.height).toBeGreaterThanOrEqual(44);
  await page.locator('#btn-scorecard-close').click();
  await expect(page.locator('#scorecard-overlay')).toBeHidden();

  // Sink Hole 1 via slingshot pull -> Hole Complete card appears with 3★
  const vp = page.viewportSize()!;
  const cx = vp.width * 0.5;
  const cy = vp.height * 0.45;
  await drag(page, { x: cx, y: cy }, { x: cx, y: cy + 58 }, 71);
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true, null, {
    timeout: 45_000,
  });
  await expect(page.locator('#hole-complete-overlay')).toBeVisible();
  await expect(page.locator('#hole-complete-stars')).toHaveText('★★★');

  // Advance to Hole 2 (Terrace Dogleg)
  const nextBox = await page.locator('#btn-next-hole').boundingBox();
  expect(nextBox!.height).toBeGreaterThanOrEqual(44);
  await page.locator('#btn-next-hole').click();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.holeIndex === 1);
  const hole2 = await readDiag(page);
  expect(hole2.holeName).toBe('Terrace Dogleg');
  expect(hole2.par).toBe(3);

  await page.screenshot({
    path: `test-results/phase2-hole2-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Load Hole 3 (Mug Terrace) and test ink hazard reset + +1 stroke penalty
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.loadHole(2));
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.holeIndex === 2);
  const hole3 = await readDiag(page);
  expect(hole3.holeName).toBe('Mug Terrace');
  expect(hole3.par).toBe(3);

  // Pull down-left to aim right-forward toward ink pool (2.3, 2.2) from tee (-4.2, 3.0)
  await drag(page, { x: cx, y: cy }, { x: cx - 80, y: cy + 115 }, 72);
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.inkResets ?? 0) >= 1, null, {
    timeout: 20_000,
  });
  const afterInk = await readDiag(page);
  expect(afterInk.strokes).toBe(2);
  expect(afterInk.ball.x).toBeCloseTo(hole3.course.teeX, 2);
  expect(afterInk.ball.z).toBeCloseTo(hole3.course.teeZ, 2);

  await page.screenshot({
    path: `test-results/phase2-hole3-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Open Scorecard -> Play Again cycles back to Hole 1 with exact baseline geometries + textures
  await page.locator('#btn-scorecard').click();
  await expect(page.locator('#scorecard-overlay')).toBeVisible();
  const playAgainBox = await page.locator('#btn-play-again').boundingBox();
  expect(playAgainBox!.height).toBeGreaterThanOrEqual(44);
  await page.locator('#btn-play-again').click();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.holeIndex === 0);

  const cycled = await readDiag(page);
  expect(cycled.renderer.geometries).toBe(baseline.renderer.geometries);
  expect(cycled.renderer.textures).toBe(baseline.renderer.textures);
  expect(cycled.totalStrokes).toBe(0);

  expect(errors).toEqual([]);
});
