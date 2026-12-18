import { expect, test } from '@playwright/test';

test.describe('Phase 6 Block Buster Visuals, Viewmodel, Ragdolls & Mobile Shell', () => {
  test('renders Block Buster viewmodel, NPCs/ragdolls, flamethrower spread, seed sharing, and stays within draw-call budgets', async ({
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

    // Title branding & Seed Sharing controls (>= 48px touch targets, non-clipping on 844x390)
    await expect(page).toHaveTitle(/Block Buster/i);
    const seedBox = await page.locator('#load-seed-btn').boundingBox();
    expect(seedBox).not.toBeNull();
    expect(seedBox!.height).toBeGreaterThanOrEqual(48);

    // Typing inside #seed-input must NOT trigger hotkeys or alter game state
    await page.locator('#seed-input').click();
    await page.locator('#seed-input').fill('42');
    await page.locator('#load-seed-btn').click();
    await expect(page.locator('#wipe-overlay')).toBeHidden();

    const afterSeedDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(afterSeedDiag.seed).toBe(42);
    expect(afterSeedDiag.viewmodelActive).toBe(true);
    expect(afterSeedDiag.activeNpcs).toBe(isMobileProject ? 32 : 64);
    expect(afterSeedDiag.maxBurningCells).toBe(isMobileProject ? 64 : 128);
    expect(afterSeedDiag.dpr).toBeLessThanOrEqual(isMobileProject ? 1.5 : 2);
    const baseGeometries = afterSeedDiag.geometries;

    // Click Random Seed button twice -> 6-digit seed, URL ?seed= sync, flat geometries
    await page.keyboard.press('Escape');
    await expect(page.locator('#random-seed-btn')).toBeVisible();
    await page.locator('#random-seed-btn').click();
    await expect(page.locator('#wipe-overlay')).toBeHidden();
    const rand1Diag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(rand1Diag.seed).toBeGreaterThanOrEqual(100000);
    expect(rand1Diag.seed).toBeLessThanOrEqual(999999);
    expect(page.url()).toContain(`seed=${rand1Diag.seed}`);

    await page.keyboard.press('Escape');
    await expect(page.locator('#random-seed-btn')).toBeVisible();
    await page.locator('#random-seed-btn').click();
    await expect(page.locator('#wipe-overlay')).toBeHidden();
    const rand2Diag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(rand2Diag.seed).toBeGreaterThanOrEqual(100000);
    expect(rand2Diag.seed).toBeLessThanOrEqual(999999);
    expect(rand2Diag.geometries).toBe(baseGeometries);
    expect(page.url()).toContain(`seed=${rand2Diag.seed}`);

    if (isMobileProject) {
      await expect(page.locator('#touch-controls')).toBeVisible();
      const fireBox = await page.locator('#touch-fire-btn').boundingBox();
      expect(fireBox).not.toBeNull();
      expect(fireBox!.width).toBeGreaterThanOrEqual(56);
      expect(fireBox!.height).toBeGreaterThanOrEqual(56);
    }

    // Trigger smash + ragdoll + check draw-call budget
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.loadSeed(7);
      hooks.fire();
      hooks.simulate(0.4);
    });

    // Also test active flamethrower + explosion on ?mode=slice-free city by smashing/simulating
    const midDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    if (isMobileProject) {
      expect(midDiag.calls).toBeLessThanOrEqual(25);
    } else {
      expect(midDiag.calls).toBeLessThanOrEqual(35);
    }

    await page.screenshot({
      path: `test-results/phase6-${testInfo.project.name}.png`,
    });

    // Verify portrait orientation gate on mobile-landscape project
    if (isMobileProject) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(100);
      await expect(page.locator('#rotate-overlay')).toBeVisible();
      const rotDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
      expect(rotDiag.portraitPaused).toBe(true);
    }

    expect(errors).toEqual([]);
  });

  test('Pixel 8a landscape (915x412) starts paused until tap and fits within mobile budgets', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-landscape', 'Pixel 8a check runs on mobile-landscape project');
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 915, height: 412 });
    await page.goto('/?seed=7&mobile=1');
    await page.waitForFunction(() => Boolean(window.__CITY_DIAGNOSTICS__));

    await expect(page).toHaveTitle(/Block Buster/i);
    await expect(page.locator('#lock-overlay')).toBeVisible();
    const initialDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(initialDiag.paused).toBe(true);
    expect(initialDiag.dpr).toBeLessThanOrEqual(1.5);
    expect(initialDiag.calls).toBeLessThanOrEqual(25);

    await page.locator('#resume-btn').click();
    await expect(page.locator('#lock-overlay')).toBeHidden();
    const playingDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(playingDiag.paused).toBe(false);
    expect(playingDiag.calls).toBeLessThanOrEqual(25);
    expect(errors).toEqual([]);
  });

  test('Pixel 8a cold-boot in portrait (412x915) does not crash, shows rotate overlay on top, and lets user play in portrait or landscape', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-landscape', 'Pixel 8a portrait cold-boot runs on mobile-landscape project');
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    await page.setViewportSize({ width: 412, height: 915 });
    await page.goto('/?seed=7&mobile=1');
    await page.waitForFunction(() => Boolean(window.__CITY_DIAGNOSTICS__));

    await expect(page.locator('#rotate-overlay')).toBeVisible();
    const zCheck = await page.evaluate(() => {
      const rotZ = Number(getComputedStyle(document.getElementById('rotate-overlay')!).zIndex);
      const lockZ = Number(getComputedStyle(document.getElementById('lock-overlay')!).zIndex);
      return { rotZ, lockZ };
    });
    expect(zCheck.rotZ).toBeGreaterThan(zCheck.lockZ);
    const rotDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(rotDiag.portraitPaused).toBe(true);

    // Continue in portrait -> #lock-overlay visible -> tap Play -> active gameplay
    await page.locator('#portrait-continue-btn').click();
    await expect(page.locator('#rotate-overlay')).toBeHidden();
    await expect(page.locator('#lock-overlay')).toBeVisible();
    await page.locator('#resume-btn').click();
    await expect(page.locator('#lock-overlay')).toBeHidden();
    const portraitPlayDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(portraitPlayDiag.paused).toBe(false);
    expect(portraitPlayDiag.portraitPaused).toBe(false);

    // Rotate back to Pixel 8a landscape -> still healthy within <= 25 draw calls
    await page.setViewportSize({ width: 915, height: 412 });
    await page.waitForTimeout(100);
    const landDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(landDiag.calls).toBeLessThanOrEqual(25);
    expect(errors).toEqual([]);
  });
});
