import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const d = window.__THREE_GAME_DIAGNOSTICS__;
    if (!d) throw new Error('Missing diagnostics');
    return d;
  });
}

async function drag(
  page: Page,
  from: { x: number; y: number },
  to: { x: number; y: number },
  pointerId = 81,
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

test('Phase 3: 3D multi-tier holes, post-hole stability, Overview toggle, Survival, Daily & flat GPU memory', async ({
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
  expect(baseline.holeCount).toBe(9);
  expect(baseline.totalPar).toBe(27);
  expect(baseline.renderer.calls).toBeLessThanOrEqual(50);
  expect(baseline.canvas.dpr).toBeLessThanOrEqual(2);

  // Overview toggle button + KeyV
  await page.locator('#btn-camera').click();
  expect((await readDiag(page)).cameraMode).toBe('overview');
  await page.keyboard.press('KeyV');
  expect((await readDiag(page)).cameraMode).toBe('follow');

  // Verify >= 44x44 px on Modes button and modal buttons
  const modesBtnBox = await page.locator('#btn-modes').boundingBox();
  expect(modesBtnBox!.width).toBeGreaterThanOrEqual(44);
  expect(modesBtnBox!.height).toBeGreaterThanOrEqual(44);
  await page.locator('#btn-modes').click();
  await expect(page.locator('#modes-overlay')).toBeVisible();
  for (const sel of ['#btn-modes-close', '#btn-mode-course', '#btn-mode-survival', '#btn-mode-daily']) {
    const box = await page.locator(sel).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  await page.locator('#btn-modes-close').click();

  // Trigger Hole-in-One on Hole 1 -> verify zero post-hole vibration over 250ms
  const vp = page.viewportSize()!;
  const cx = vp.width * 0.5;
  const cy = vp.height * 0.45;
  await drag(page, { x: cx, y: cy }, { x: cx, y: cy + 58 }, 81);
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true, null, {
    timeout: 45_000,
  });
  const settledA = (await readDiag(page)).ball;
  await page.waitForTimeout(250);
  const settledB = (await readDiag(page)).ball;
  expect(settledB.x).toBe(settledA.x);
  expect(settledB.y).toBe(settledA.y);
  expect(settledB.z).toBe(settledA.z);
  expect(settledB.vx).toBe(0);
  expect(settledB.vz).toBe(0);

  await page.locator('#btn-retry').click();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.timeScale === 1);

  // Cycle through all 9 holes (verifying Hole 6 rotating gate advances simTime & Hole 9 renders)
  for (let i = 1; i < 9; i++) {
    await page.evaluate((idx) => window.__THREE_GAME_TEST_HOOKS__!.loadHole(idx), i);
    await page.waitForFunction((idx) => window.__THREE_GAME_DIAGNOSTICS__?.holeIndex === idx, i);
    if (i === 5) {
      const t0 = (await readDiag(page)).simTime;
      await page.waitForTimeout(150);
      const t1 = (await readDiag(page)).simTime;
      expect(t1).toBeGreaterThan(t0);
    }
  }
  await page.screenshot({
    path: `test-results/phase3-hole9-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Return to Hole 1 -> geometries & textures match baseline
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.loadHole(0));
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.holeIndex === 0);
  const cycled = await readDiag(page);
  expect(cycled.renderer.geometries).toBe(baseline.renderer.geometries);
  expect(cycled.renderer.textures).toBe(baseline.renderer.textures);
  expect(cycled.renderer.calls).toBeLessThanOrEqual(50);

  // Survival Mode: sink Hole 1 in 1 stroke (+6 ace bonus -> 12 - 1 + 6 = 17 bank)
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.startMode('survival'));
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.mode === 'survival');
  await expect(page.locator('#hud-bank-pill')).toBeVisible();
  await drag(page, { x: cx, y: cy }, { x: cx, y: cy + 44 }, 82);
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.ball.holed === true, null, {
    timeout: 45_000,
  });
  const surv = await readDiag(page);
  expect(surv.survivalBank).toBe(17);
  expect(surv.survivalCleared).toBe(1);

  // Daily Mode: deterministic dateKey, single-attempt lock
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.startMode('daily', '20261220'));
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.mode === 'daily');
  const daily = await readDiag(page);
  expect(daily.dailyDateKey).toBe('20261220');
  expect(daily.dailyLocked).toBe(false);

  expect(errors).toEqual([]);
});
