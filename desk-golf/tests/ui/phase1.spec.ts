import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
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
  test.setTimeout(120_000);
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/?mode=classic');
  await page.waitForSelector('#game-canvas', { state: 'visible' });
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.skipIntro());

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

  const cx = viewport!.width * 0.5;
  const cy = viewport!.height * 0.45;

  // A small pull (< 18px dead zone) cancels cleanly with no shot
  await dispatchPointer(page, 'pointerdown', 50, cx, cy);
  await page.waitForTimeout(40);
  await dispatchPointer(page, 'pointermove', 50, cx, cy + 8);
  await page.waitForTimeout(40);
  const deadAim = await readDiag(page);
  expect(deadAim.aim.active).toBe(true);
  expect(deadAim.aim.inDeadZone).toBe(true);
  await dispatchPointer(page, 'pointerup', 50, cx, cy + 8);
  await page.waitForTimeout(120);
  const afterTap = await readDiag(page);
  expect(afterTap.strokes).toBe(0);
  expect(afterTap.state).toBe('aiming');

  // Slingshot drag straight down/back anywhere on canvas launches straight downhill into the cup
  await dispatchPointer(page, 'pointerdown', 51, cx, cy);
  await page.waitForTimeout(40);
  await dispatchPointer(page, 'pointermove', 51, cx, cy + 58);
  await page.waitForTimeout(40);
  const aiming = await readDiag(page);
  expect(aiming.aim.active).toBe(true);
  expect(aiming.aim.inDeadZone).toBe(false);
  expect(aiming.aim.pull).toBeGreaterThan(0.2);
  await page.screenshot({
    path: `test-results/phase1-aim-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });
  await dispatchPointer(page, 'pointerup', 51, cx, cy + 58);

  await page.waitForFunction(
    () => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true,
    null,
    { timeout: 45_000 },
  );
  const holed = await readDiag(page);
  expect(holed.strokes).toBe(1);
  expect(holed.state).toBe('holed');
  expect(holed.ball.holed).toBe(true);

  await page.screenshot({
    path: `test-results/phase1-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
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
  await drag(page, { x: cx, y: cy }, { x: cx, y: cy + 44 }, 52);
  await page.waitForFunction(
    () => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true,
    null,
    { timeout: 45_000 },
  );
  const second = await readDiag(page);
  expect(second.strokes).toBe(1);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
