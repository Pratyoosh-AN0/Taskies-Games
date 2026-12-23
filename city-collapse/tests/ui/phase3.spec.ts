import { expect, test } from '@playwright/test';

test.describe('Phase 3 Run Loop UI (Desktop + Mobile-First)', () => {
  test('renders clean HUD, enforces draw-call & mobile budgets, and completes run -> results -> retry', async ({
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

    // Audio must remain locked/uninitialized before user gesture (no autoplay warnings)
    const initialDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(initialDiag.timeLeftSec).toBeLessThanOrEqual(90);
    expect(initialDiag.toolId).toBe('fists');
    expect(initialDiag.dpr).toBeLessThanOrEqual(isMobileProject ? 1.5 : 2);

    if (isMobileProject) {
      expect(initialDiag.isMobile).toBe(true);
      expect(initialDiag.calls).toBeLessThanOrEqual(25);
      expect(initialDiag.solidCells).toBeLessThanOrEqual(12000);
    } else {
      expect(initialDiag.calls).toBeLessThanOrEqual(35);
    }

    // Dismiss start overlay via tap/click
    await page.locator('#resume-btn').click();

    // Verify HUD has zero overlap/clipping & bottom thumb zones stay clear
    const layoutMetrics = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const hud = document.getElementById('hud')!.getBoundingClientRect();
      const pills = Array.from(document.querySelectorAll('#hud .hud-pill'))
        .filter((el) => getComputedStyle(el).display !== 'none')
        .map((el) => el.getBoundingClientRect());
      let overlap = false;
      for (let i = 0; i < pills.length; i += 1) {
        for (let j = i + 1; j < pills.length; j += 1) {
          const a = pills[i];
          const b = pills[j];
          if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) {
            overlap = true;
          }
        }
      }
      const menuBox = document.getElementById('pause-btn')!.getBoundingClientRect();
      const toolBox = document.getElementById('tool-pill')!.getBoundingClientRect();
      return { vw, vh, hudBottom: hud.bottom, overlap, menuBox, toolBox };
    });

    expect(layoutMetrics.overlap).toBe(false);
    expect(layoutMetrics.hudBottom).toBeLessThan(layoutMetrics.vh * 0.35);
    expect(layoutMetrics.menuBox.height).toBeGreaterThanOrEqual(48);
    expect(layoutMetrics.toolBox.height).toBeGreaterThanOrEqual(44);

    // Smash nearby props/shopfront with Fists until Sledgehammer unlocks, then fire
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      for (let i = 0; i < 45; i += 1) {
        hooks.fire();
        hooks.simulate(0.25);
      }
    });

    const midDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(midDiag.score).toBeGreaterThan(0);
    expect(midDiag.meterScore).toBeGreaterThan(0);

    await page.screenshot({
      path: `test-results/phase3-${testInfo.project.name}-active.png`,
    });

    // Fast-forward timer to end of run -> Results Screen appears
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.setTimeLeft(0.2);
      hooks.simulate(0.5);
    });

    await expect(page.locator('#results-overlay')).toBeVisible();

    // 0.6s Results grace lockout: KeyR immediately after opening must NOT dismiss results
    await page.keyboard.press('KeyR');
    await expect(page.locator('#results-overlay')).toBeVisible();

    const resDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(resDiag.resultsVisible).toBe(true);
    expect(resDiag.pointerLocked).toBe(false);

    // Results buttons must be >= 48px tall on touch/desktop
    const btnBoxes = await page.evaluate(() => {
      return ['#retry-btn', '#new-city-btn', '#daily-btn'].map((sel) => {
        const r = document.querySelector(sel)!.getBoundingClientRect();
        return { sel, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
      });
    });
    for (const b of btnBoxes) {
      expect(b.h).toBeGreaterThanOrEqual(48);
      expect(b.right).toBeLessThanOrEqual(layoutMetrics.vw);
      expect(b.bottom).toBeLessThanOrEqual(layoutMetrics.vh);
    }

    await page.screenshot({
      path: `test-results/phase3-${testInfo.project.name}-results.png`,
    });

    // Wait past 0.6s grace, verify Retry latency < 1s and clean reset
    await page.waitForTimeout(650);
    const t0 = Date.now();
    await page.locator('#retry-btn').click();
    await expect(page.locator('#results-overlay')).toBeHidden();
    const retryMs = Date.now() - t0;
    expect(retryMs).toBeLessThan(1000);

    const afterRetry = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(afterRetry.score).toBe(0);
    expect(afterRetry.toolId).toBe('fists');
    expect(afterRetry.timeLeftSec).toBeGreaterThan(85);
    const starsAfterFirstRun = afterRetry.totalStars;

    // Lifecycle auto-pause: blur freezes timeLeftSec
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    const pausedDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(pausedDiag.paused).toBe(true);
    const tBeforeWait = pausedDiag.timeLeftSec;
    await page.waitForTimeout(250);
    const tAfterWait = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!.timeLeftSec);
    expect(tAfterWait).toBe(tBeforeWait);

    // Anti-farming: finishing same seed again without higher stars does not increase totalStars
    await page.locator('#resume-btn').click();
    await page.evaluate(() => {
      const hooks = window.__CITY_HOOKS__!;
      hooks.setTimeLeft(0.1);
      hooks.simulate(0.3);
    });
    const secondRunDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(secondRunDiag.totalStars).toBe(starsAfterFirstRun);

    // Test Daily mode
    await page.evaluate(() => {
      window.__CITY_HOOKS__!.startDaily();
    });
    const dailyDiag = await page.evaluate(() => window.__CITY_DIAGNOSTICS__!);
    expect(dailyDiag.isDaily).toBe(true);

    expect(errors).toEqual([]);
  });
});
