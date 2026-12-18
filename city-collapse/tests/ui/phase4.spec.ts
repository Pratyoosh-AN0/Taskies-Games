import { expect, test } from '@playwright/test';

test.describe('Phase 4 Tools 1-6 UI (Desktop + Mobile-First)', () => {
  test('supports compacted 7-tool cycling, Sledgehammer charge ring + blur cancel, Firecrackers & Dynamite', async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    const isMobileProject = testInfo.project.name === 'mobile-landscape';
    await page.goto('/?seed=7');
    await page.waitForFunction(() => Boolean(window.__CITY_DIAGNOSTICS__ && window.__CITY_HOOKS__));
    await page.locator('#resume-btn').click();

    // Smash plaza targets & shopfront windows/wood (stepping slightly forward & panning) to unlock Fists -> Wooden Hammer -> Ball Peen -> Sledgehammer
    const unlockedAll = await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      const d0 = window.__CITY_DIAGNOSTICS__!;
      for (let i = 0; i < 80; i += 1) {
        const yaw = ((i % 9) - 4) * 0.35;
        const pitch = ((Math.floor(i / 9) % 4) - 1) * 0.25;
        const zStep = Math.min(5.0, Math.floor(i / 18) * 1.5);
        hooks.setPlayerPose(d0.playerX, d0.playerY, d0.playerZ - zStep, yaw, pitch);
        hooks.fire();
        hooks.simulate(0.3);
        if (window.__CITY_DIAGNOSTICS__!.unlockedTools.length >= 4) break;
      }
      return window.__CITY_DIAGNOSTICS__!.unlockedTools;
    });

    // At least Fists, Wooden Hammer, Ball Peen, Sledgehammer (or more) unlocked quickly from plaza
    expect(unlockedAll.length).toBeGreaterThanOrEqual(4);

    // Compacted tool count = 7 (no blank Flamethrower slot)
    const diagTools = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(diagTools.toolCount).toBe(7);

    // Verify Sledgehammer charge ring + blur cancel
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.selectTool('sledgehammer');
      hooks.beginCharge();
      hooks.simulate(0.35);
    });
    await expect(page.locator('#charge-ring')).toBeVisible();

    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    await expect(page.locator('#charge-ring')).toBeHidden();
    const afterBlur = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(afterBlur.sledgeCharge).toBe(0);

    // Resume & test throwables in ?mode=slice (all 7 tools unlocked)
    await page.goto('/?mode=slice');
    await page.waitForFunction(() => Boolean(window.__CITY_DIAGNOSTICS__ && window.__CITY_HOOKS__));
    await page.locator('#resume-btn').click();

    // Test KeyQ backward cycling & #tool-pill cycling
    await page.evaluate(() => window.__CITY_HOOKS__!.selectTool('dynamite'));
    await page.keyboard.press('KeyQ');
    const afterQ = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!.toolId);
    expect(afterQ).toBe('firecrackers');

    // Throw Firecrackers (5 active throwables)
    const threwFc = await page.evaluate(() => window.__CITY_HOOKS__!.fire());
    expect(threwFc).toBe(true);
    const fcDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(fcDiag.activeThrowables).toBe(5);

    // Throw Dynamite as well
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.selectTool('dynamite');
      hooks.fire();
      hooks.simulate(0.1);
    });

    const activeDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(activeDiag.activeThrowables).toBeGreaterThan(0);
    expect(activeDiag.dpr).toBeLessThanOrEqual(isMobileProject ? 1.5 : 2);
    if (isMobileProject) {
      expect(activeDiag.calls).toBeLessThanOrEqual(25);
    } else {
      expect(activeDiag.calls).toBeLessThanOrEqual(35);
    }

    await page.screenshot({
      path: `test-results/phase4-${testInfo.project.name}.png`,
    });

    // Simulate past 1.2s dynamite fuse -> all throwables detonate cleanly
    await page.evaluate(() => window.__CITY_HOOKS__!.simulate(1.5));
    const postDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(postDiag.activeThrowables).toBe(0);

    expect(errors).toEqual([]);
  });
});
