import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

async function resetRun(page: Page): Promise<void> {
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.setState('playing');
  });
}

async function screenPoint(
  page: Page,
  worldX: number,
  worldZ: number,
): Promise<{ x: number; y: number }> {
  return page.evaluate(
    ([wx, wz]) => {
      const hooks = window.__THREE_GAME_TEST_HOOKS__;
      if (!hooks) throw new Error('Test hooks are not installed');
      return hooks.screenPointOf(wx, wz);
    },
    [worldX, worldZ] as const,
  );
}

async function dispatchPointer(
  page: Page,
  type: 'pointerdown' | 'pointermove' | 'pointerup',
  pointerId: number,
  clientX: number,
  clientY: number,
): Promise<void> {
  await page.evaluate(
    (event) => {
      const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
      if (!canvas) throw new Error('Missing #game-canvas');
      canvas.dispatchEvent(
        new PointerEvent(event.type, {
          bubbles: true,
          cancelable: true,
          pointerId: event.pointerId,
          pointerType: 'touch',
          isPrimary: true,
          clientX: event.clientX,
          clientY: event.clientY,
          button: 0,
          buttons: event.type === 'pointerup' ? 0 : 1,
        }),
      );
    },
    { type, pointerId, clientX, clientY },
  );
}

async function drag(
  page: Page,
  from: { x: number; y: number },
  to: { x: number; y: number },
  pointerId = 51,
): Promise<void> {
  await dispatchPointer(page, 'pointerdown', pointerId, from.x, from.y);
  await page.waitForTimeout(40);
  await dispatchPointer(page, 'pointermove', pointerId, to.x, to.y);
  await page.waitForTimeout(40);
  await dispatchPointer(page, 'pointerup', pointerId, to.x, to.y);
}

test('Phase 1 feel: drag-aim, shoot, sink, stroke count and restart', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  await page.waitForSelector('#game-canvas', { state: 'visible' });
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);

  const box = await page.locator('#game-canvas').boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();
  if (box && viewport) {
    expect(Math.abs(box.width - viewport.width)).toBeLessThan(1.5);
    expect(Math.abs(box.height - viewport.height)).toBeLessThan(1.5);
  }

  const first = await readDiag(page);
  expect(first.strokes).toBe(0);
  expect(first.state).toBe('aiming');
  expect(first.ball.holed).toBe(false);
  expect(first.canvas.dpr).toBeLessThanOrEqual(2);
  expect(first.renderer.calls).toBeGreaterThan(0);
  expect(first.renderer.triangles).toBeGreaterThan(0);

  const teeScreen = await screenPoint(page, first.course.teeX, first.course.teeZ);
  const cupScreen = await screenPoint(page, first.course.cupX, first.course.cupZ);

  // A tap (press and release at the same point) is inside the dead zone: no shot.
  await dispatchPointer(page, 'pointerdown', 50, teeScreen.x, teeScreen.y);
  await page.waitForTimeout(40);
  await dispatchPointer(page, 'pointerup', 50, teeScreen.x, teeScreen.y);
  await page.waitForTimeout(120);
  const afterTap = await readDiag(page);
  expect(afterTap.strokes).toBe(0);
  expect(afterTap.state).toBe('aiming');

  // A real drag "back from the ball" (toward the near wall, +z) shoots the ball
  // toward the cup (-z). Pull of 1.5 world units gives a launch speed of 7 u/s,
  // slow enough to be captured as it crosses the cup.
  const pullPoint = await screenPoint(page, first.course.teeX, first.course.teeZ + 1.5);
  await dispatchPointer(page, 'pointerdown', 51, teeScreen.x, teeScreen.y);
  await page.waitForTimeout(40);
  await dispatchPointer(page, 'pointermove', 51, pullPoint.x, pullPoint.y);
  await page.waitForTimeout(40);
  const aiming = await readDiag(page);
  expect(aiming.aim.active).toBe(true);
  expect(aiming.aim.pull).toBeGreaterThan(1);
  await page.screenshot({
    path: `artifacts/phase1-aim-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });
  await dispatchPointer(page, 'pointerup', 51, pullPoint.x, pullPoint.y);

  await page.waitForFunction(
    () => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true,
    null,
    { timeout: 4000 },
  );
  const holed = await readDiag(page);
  expect(holed.strokes).toBe(1);
  expect(holed.state).toBe('holed');
  expect(holed.ball.holed).toBe(true);

  await page.screenshot({
    path: `artifacts/phase1-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Space / R restarts the hole: ball back at the tee, stroke count reset.
  await page.keyboard.press(isMobile ? 'KeyR' : 'Space');
  await page.waitForFunction(
    () => window.__THREE_GAME_DIAGNOSTICS__?.strokes === 0,
    null,
    { timeout: 2000 },
  );
  const restarted = await readDiag(page);
  expect(restarted.strokes).toBe(0);
  expect(restarted.state).toBe('aiming');
  expect(restarted.ball.holed).toBe(false);

  // A second sink confirms the ball is shootable again after restart.
  await drag(page, teeScreen, pullPoint, 52);
  await page.waitForFunction(
    () => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true,
    null,
    { timeout: 4000 },
  );
  const second = await readDiag(page);
  expect(second.strokes).toBe(1);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
