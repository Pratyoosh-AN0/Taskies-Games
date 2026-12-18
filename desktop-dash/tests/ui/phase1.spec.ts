import { expect, test, type Page } from '@playwright/test';
import { PHYSICS } from '../../src/data/physics';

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

async function pauseForScreenshot(page: Page, paused: boolean): Promise<void> {
  await page.evaluate((value) => {
    window.__THREE_GAME_TEST_HOOKS__?.setPausedForScreenshot(value);
  }, paused);
}

async function getCanvasCenter(page: Page): Promise<{ x: number; y: number }> {
  return page.evaluate(() => {
    const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
    if (!canvas) throw new Error('Missing #game-canvas');
    const rect = canvas.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
}

async function dispatchPointer(
  page: Page,
  type: 'pointerdown' | 'pointermove' | 'pointerup',
  pointerId: number,
  clientX: number,
  clientY: number,
  isPrimary: boolean,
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
          isPrimary: event.isPrimary,
          clientX: event.clientX,
          clientY: event.clientY,
          button: 0,
          buttons: event.type === 'pointerup' ? 0 : 1,
        }),
      );
    },
    { type, pointerId, clientX, clientY, isPrimary },
  );
}

test('Phase 1 feel: auto-run, jump, double jump, slam, zero-lag camera and ground coverage', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/?mode=flat');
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

  // Auto-run, zero-lag camera base, lead bounds and ground recentering.
  const first = await readDiag(page);
  await page.waitForTimeout(250);
  const second = await readDiag(page);
  expect(second.player.x).toBeGreaterThan(first.player.x);
  expect(second.player.x - first.player.x).toBeGreaterThan(1);
  expect(second.camera.baseX).toBeCloseTo(second.player.x, 6);
  expect(
    Math.abs(second.camera.x - second.camera.lead - second.player.x),
  ).toBeLessThan(1e-5);
  expect(second.camera.lead).toBeGreaterThanOrEqual(0.4 - 1e-6);
  expect(second.camera.lead).toBeLessThanOrEqual(2.6 + 1e-6);
  const playerDelta = second.player.x - first.player.x;
  const baseDelta =
    second.camera.x - second.camera.lead - (first.camera.x - first.camera.lead);
  expect(Math.abs(baseDelta - playerDelta)).toBeLessThan(1e-4);
  expect(
    Math.abs(
      second.world.centerX -
        Math.round(second.camera.x / second.world.seamSpacing) *
          second.world.seamSpacing,
    ),
  ).toBeLessThan(1e-6);
  expect(second.renderer.calls).toBeGreaterThan(0);
  expect(second.renderer.triangles).toBeGreaterThan(0);
  expect(second.canvas.dpr).toBeLessThanOrEqual(2);
  expect(second.canvas.width).toBeGreaterThan(0);
  expect(second.canvas.height).toBeGreaterThan(0);

  const center = await getCanvasCenter(page);

  if (!isMobile) {
    // Keyboard: jump, hold, release, double jump.
    await page.keyboard.down('Space');
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.grounded === false,
      null,
      { timeout: 1500 },
    );
    const jumpDiag = await readDiag(page);
    expect(jumpDiag.player.vy).toBeGreaterThan(0);
    await page.waitForTimeout(80);
    await page.keyboard.up('Space');
    await page.keyboard.down('Space');
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.airJumpsLeft === 0,
      null,
      { timeout: 1500 },
    );
    await page.keyboard.up('Space');

    // Keyboard: ArrowDown slam while airborne.
    await resetRun(page);
    await page.keyboard.down('Space');
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.grounded === false,
      null,
      { timeout: 1500 },
    );
    await page.waitForTimeout(220);
    await page.keyboard.press('ArrowDown');
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.slamming === true,
      null,
      { timeout: 1500 },
    );
    await pauseForScreenshot(page, true);
    const slamDiag = await readDiag(page);
    expect(slamDiag.player.slamming).toBe(true);
    expect(slamDiag.player.vy).toBeLessThanOrEqual(PHYSICS.slamVelocity);
    expect(slamDiag.player.airJumpsLeft).toBe(1);
    await pauseForScreenshot(page, false);
    await page.keyboard.up('Space');

    // Mouse press also jumps.
    await resetRun(page);
    await page.mouse.move(center.x, center.y);
    await page.mouse.down();
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.grounded === false,
      null,
      { timeout: 1500 },
    );
    await page.mouse.up();
  } else {
    // Real touch tap jumps.
    await page.touchscreen.tap(center.x, center.y);
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.grounded === false,
      null,
      { timeout: 1500 },
    );

    // Two thumbs: second pointer latches another jump; releasing the first keeps held true.
    await resetRun(page);
    await dispatchPointer(page, 'pointerdown', 11, center.x, center.y, true);
    await page.waitForFunction(
      () => {
        const diag = window.__THREE_GAME_DIAGNOSTICS__;
        return diag?.input.jumpHeld === true && diag.player.grounded === false;
      },
      null,
      { timeout: 1500 },
    );
    await dispatchPointer(page, 'pointerdown', 12, center.x + 60, center.y + 30, false);
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.airJumpsLeft === 0,
      null,
      { timeout: 1500 },
    );
    let held = await readDiag(page);
    expect(held.input.jumpHeld).toBe(true);
    await dispatchPointer(page, 'pointerup', 11, center.x, center.y, true);
    await page.waitForTimeout(60);
    held = await readDiag(page);
    expect(held.input.jumpHeld).toBe(true);
    await dispatchPointer(page, 'pointerup', 12, center.x + 60, center.y + 30, false);
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.input.jumpHeld === false,
      null,
      { timeout: 1500 },
    );

    // Hold-jump pointer, then drag the same active pointer down > 24 px mid-air.
    await resetRun(page);
    await dispatchPointer(page, 'pointerdown', 21, center.x, center.y, true);
    await page.waitForFunction(
      () => {
        const diag = window.__THREE_GAME_DIAGNOSTICS__;
        return diag?.input.jumpHeld === true && diag.player.grounded === false;
      },
      null,
      { timeout: 1500 },
    );
    const beforeSwipe = await readDiag(page);
    expect(beforeSwipe.player.airJumpsLeft).toBe(1);
    await page.waitForTimeout(220);
    await dispatchPointer(page, 'pointermove', 21, center.x, center.y + 30, true);
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.player.slamming === true,
      null,
      { timeout: 1500 },
    );
    await pauseForScreenshot(page, true);
    const swipeDiag = await readDiag(page);
    expect(swipeDiag.player.slamming).toBe(true);
    expect(swipeDiag.player.airJumpsLeft).toBe(1);
    expect(swipeDiag.player.vy).toBeLessThanOrEqual(PHYSICS.slamVelocity);
    await pauseForScreenshot(page, false);
    await dispatchPointer(page, 'pointerup', 21, center.x, center.y + 30, true);
  }

  // Artifact screenshot while airborne.
  await resetRun(page);
  if (isMobile) {
    await dispatchPointer(page, 'pointerdown', 31, center.x, center.y, true);
  } else {
    await page.keyboard.down('Space');
  }
  await page.waitForFunction(
    () => window.__THREE_GAME_DIAGNOSTICS__?.player.grounded === false,
    null,
    { timeout: 1500 },
  );
  await page.waitForTimeout(140);
  const screenshotDir =
    process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
  await page.screenshot({
    path: `${screenshotDir}/phase1-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });
  if (isMobile) {
    await dispatchPointer(page, 'pointerup', 31, center.x, center.y, true);
  } else {
    await page.keyboard.up('Space');
  }

  if (!isMobile) {
    // Ultrawide resize: ground stays centered under the camera and covers the view.
    await resetRun(page);
    await page.setViewportSize({ width: 1920, height: 600 });
    await page.waitForFunction(
      () => window.__THREE_GAME_DIAGNOSTICS__?.canvas.clientWidth === 1920,
      null,
      { timeout: 2000 },
    );
    await page.waitForTimeout(120);
    const wide = await readDiag(page);
    expect(wide.canvas.clientWidth).toBe(1920);
    expect(wide.canvas.clientHeight).toBe(600);
    expect(wide.camera.baseX).toBeCloseTo(wide.player.x, 6);
    expect(
      Math.abs(wide.camera.x - wide.camera.lead - wide.player.x),
    ).toBeLessThan(1e-5);
    expect(
      Math.abs(
        wide.world.centerX -
          Math.round(wide.camera.x / wide.world.seamSpacing) *
            wide.world.seamSpacing,
      ),
    ).toBeLessThan(1e-6);
    expect(wide.camera.lead).toBeLessThanOrEqual(2.6 + 1e-6);
    const screenshotDirWide =
      process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
    await page.screenshot({ path: `${screenshotDirWide}/phase1-ultrawide.png` });
  }

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
