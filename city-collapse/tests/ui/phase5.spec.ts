import { expect, test } from '@playwright/test';

test.describe('Phase 5 Fire & Heavy Tools UI (Desktop + Mobile-First)', () => {
  test('streams Flamethrower (<= 400 cap + blur cancel) and fires 4-missile salvo within draw-call budgets', async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    const isMobileProject = testInfo.project.name === 'mobile-landscape';
    await page.goto('/?mode=slice');
    await page.waitForFunction(() => Boolean(window.__CITY_DIAGNOSTICS__ && window.__CITY_HOOKS__));
    await page.locator('#resume-btn').click();

    const d0 = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(d0.toolCount).toBe(9);

    // 1. Fire Missile Launcher 4-missile salvo
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.selectTool('missile_launcher');
      hooks.setPlayerPose(-5, 0, 6, 0, 0.08);
      hooks.fire();
      hooks.simulate(0.2);
    });

    const salvoDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(salvoDiag.toolId).toBe('missile_launcher');
    expect(salvoDiag.activeRockets).toBeGreaterThanOrEqual(2);
    if (isMobileProject) {
      expect(salvoDiag.calls).toBeLessThanOrEqual(25);
    } else {
      expect(salvoDiag.calls).toBeLessThanOrEqual(35);
    }

    // Simulate to impact / expiry (max rocket lifetime 3.5s)
    await page.evaluate(() => window.__CITY_HOOKS__!.simulate(3.8));
    const postDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(postDiag.score).toBeGreaterThan(0);
    expect(postDiag.activeRockets).toBe(0);

    // 2. Stream Flamethrower at intact Tower B base (x = 9..17, z = -16..-8) -> activeBurningCells > 0 && <= 400
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.selectTool('flamethrower');
      hooks.setPlayerPose(13, 0, -4, 0, 0.05);
      hooks.setFlameStreaming(true);
      hooks.simulate(1.2);
    });

    const flameDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(flameDiag.toolId).toBe('flamethrower');
    expect(flameDiag.activeBurningCells).toBeGreaterThan(0);
    expect(flameDiag.activeBurningCells).toBeLessThanOrEqual(400);
    expect(flameDiag.dpr).toBeLessThanOrEqual(isMobileProject ? 1.5 : 2);
    if (isMobileProject) {
      expect(flameDiag.calls).toBeLessThanOrEqual(25);
    } else {
      expect(flameDiag.calls).toBeLessThanOrEqual(35);
    }

    await page.screenshot({
      path: `test-results/phase5-${testInfo.project.name}.png`,
    });

    // 3. Blur cancels flame streaming cleanly
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    const blurDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(blurDiag.paused).toBe(true);

    expect(errors).toEqual([]);
  });
});
