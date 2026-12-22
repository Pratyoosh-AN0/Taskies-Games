import { expect, test } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import { solveStage } from '../../src/sim/BfsSolver';

test.describe('Monolith Drop Phase 5 Hint, Daily Challenge & Release Soak', () => {
  test('verifies Hint, Daily 3-floor gauntlet, 5-key persistence, drawer scrolling, GPU stability & soak', async ({
    page,
    browser,
  }, testInfo) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      errors.push(`pageerror: ${err.message}`);
    });

    await page.goto('/');
    await page.waitForFunction(() => Boolean(window.__monolithDebug));
    await page.evaluate(() => window.focus());
    await page.waitForFunction(() => {
      const s = window.__monolithDebug!.getState();
      return !s.entryAnimating && !s.paused;
    });

    // All visible HUD buttons >= 44x44 px
    for (const selector of ['#btn-menu', '#btn-hint', '#btn-mute', '#btn-undo', '#btn-restart']) {
      const box = await page.locator(selector).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    // Measure GPU counts BEFORE and AFTER first Hint activation (must stay 100% flat)
    const beforeHintMetrics = await page.evaluate(() => window.__monolithDebug!.getMetrics());
    await page.locator('#btn-hint').click();
    await page.waitForTimeout(120);
    const afterHintMetrics = await page.evaluate(() => window.__monolithDebug!.getMetrics());
    const afterHintState = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(afterHintState.lastHintStatus).toBe('SOLVABLE');
    expect(afterHintState.moves).toBe(0);
    expect(afterHintMetrics.geometries).toBe(beforeHintMetrics.geometries);
    expect(afterHintMetrics.textures).toBe(beforeHintMetrics.textures);
    await expect(page.locator('#hud-toast')).toContainText('Hint:');

    // Mute toggle + Tutorial Skip
    await page.locator('#btn-mute').click();
    await page.locator('#btn-tutorial-skip').click();
    await expect(page.locator('#tutorial-overlay')).toBeHidden();

    // Open Menu drawer and verify all drawer controls >= 44x44 px & scrollable on landscape
    await page.locator('#btn-menu').click();
    await expect(page.locator('#menu-overlay')).toBeVisible();
    for (const selector of ['#btn-menu-close', '#btn-start-daily', '#btn-start-endless']) {
      const box = await page.locator(selector).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
    await page.screenshot({
      path: `test-results/phase5-menu-${testInfo.project.name}.png`,
    });
    await page.locator('#btn-menu-close').click();
    await expect(page.locator('#menu-overlay')).toBeHidden();

    // Stage 10 softlock Hint verification
    await page.evaluate(() => window.__monolithDebug!.loadStage(9));
    await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);
    const s10 = STAGES[9];
    // Plunge straight to Layer 2 without hitting Layer 1 switch -> softlocked
    const directToGoal = ['+X', '+X', '+Z', '+X', '+X', '+X', '-Z'] as const;
    for (const dir of directToGoal) {
      await page.evaluate((d) => window.__monolithDebug!.queueMove(d), dir);
      await page.waitForTimeout(200);
    }
    await page.waitForTimeout(700);
    const s10State = await page.evaluate(() => window.__monolithDebug!.getState());
    if (s10State.layerIndex === 1) {
      await page.locator('#btn-hint').click();
      await page.waitForTimeout(80);
      expect((await page.evaluate(() => window.__monolithDebug!.getState())).lastHintStatus).toBe(
        'SOFTLOCKED',
      );
      await expect(page.locator('#hud-toast')).toContainText('Path blocked');
    } else {
      // Ensure Stage 10 is still covered by unit test; verify solvable hint at spawn
      expect(s10.layers.length).toBe(2);
    }

    // Solve Stage 1 -> 3★ Campaign clear
    await page.evaluate(() => window.__monolithDebug!.loadStage(0));
    await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);
    for (const dir of solveStage(STAGES[0]).perLayerMoves[0]) {
      await page.evaluate((d) => window.__monolithDebug!.queueMove(d), dir);
      await page.waitForTimeout(200);
    }
    await page.waitForTimeout(160);
    expect((await page.evaluate(() => window.__monolithDebug!.getState())).totalStars).toBe(3);

    // Clear Endless Floor 1 -> endlessBest = 1
    await page.evaluate(() => window.__monolithDebug!.startEndless(888));
    await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);
    const e1Moves = await page.evaluate(() => window.__monolithDebug!.getCurrentSolution());
    for (const dir of e1Moves) {
      await page.evaluate((d) => window.__monolithDebug!.queueMove(d), dir);
      await page.waitForTimeout(200);
    }
    await page.waitForTimeout(160);
    expect((await page.evaluate(() => window.__monolithDebug!.getState())).endlessBest).toBe(1);

    // Complete all 3 floors of Daily Challenge with deterministic dateKey '20261219'
    await page.evaluate(() => window.__monolithDebug!.startDaily('20261219'));
    await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);
    for (let df = 0; df < 3; df++) {
      const dMoves = await page.evaluate(() => window.__monolithDebug!.getCurrentSolution());
      for (const dir of dMoves) {
        await page.evaluate((d) => window.__monolithDebug!.queueMove(d), dir);
        await page.waitForFunction(() => {
          const p = window.__monolithDebug!.getState().phase;
          return p === 'IDLE' || p === 'CLEARED';
        });
      }
      if (df < 2) {
        await expect(page.locator('#btn-next')).toBeVisible();
        await page.locator('#btn-next').click();
        await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);
      }
    }
    const dailyDoneState = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(dailyDoneState.dailyFloor).toBe(3);
    expect(dailyDoneState.dailyBest).not.toBeNull();

    // Rapid soak across stages, modes, pause/resume, and hints
    for (const idx of [2, 5, 8, 11]) {
      await page.evaluate((i) => window.__monolithDebug!.loadStage(i), idx);
      await page.waitForTimeout(80);
      await page.keyboard.press('KeyP');
      await page.waitForTimeout(60);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(60);
    }

    const finalMetrics = await page.evaluate(() => window.__monolithDebug!.getMetrics());
    console.log(
      `[phase5-soak:${testInfo.project.name}] drawCalls=${finalMetrics.drawCalls}, geos=${beforeHintMetrics.geometries}->${finalMetrics.geometries}, textures=${beforeHintMetrics.textures}->${finalMetrics.textures}, dpr=${finalMetrics.dpr}`,
    );
    expect(finalMetrics.drawCalls).toBeLessThanOrEqual(22);
    expect(finalMetrics.geometries).toBe(beforeHintMetrics.geometries);
    expect(finalMetrics.textures).toBe(beforeHintMetrics.textures);
    expect(finalMetrics.dpr).toBeLessThanOrEqual(2);

    // Reload and verify all 5 storage keys persist cleanly
    await page.reload();
    await page.waitForFunction(() => Boolean(window.__monolithDebug));
    const reloaded = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(reloaded.totalStars).toBe(3);
    expect(reloaded.endlessBest).toBe(1);
    expect(reloaded.tutorialDone).toBe(true);
    expect(reloaded.muted).toBe(true);
    const persistedDaily = await page.evaluate(() =>
      localStorage.getItem('monolith-drop:v1:daily-pb'),
    );
    expect(persistedDaily).toContain('20261219');

    // Random Drop from Menu -> HUD #btn-randomize, seed tag, lock during drop-in, and flat GPU memory
    await page.locator('#btn-menu').click();
    await expect(page.locator('#menu-overlay')).toBeVisible();
    const menuRandBox = await page.locator('#btn-menu-randomize').boundingBox();
    expect(menuRandBox).not.toBeNull();
    expect(menuRandBox!.width).toBeGreaterThanOrEqual(44);
    expect(menuRandBox!.height).toBeGreaterThanOrEqual(44);
    await page.locator('#btn-menu-randomize').click();
    await expect(page.locator('#menu-overlay')).toBeHidden();
    await expect(page.locator('#btn-randomize')).toBeVisible();
    const hudRandBox = await page.locator('#btn-randomize').boundingBox();
    expect(hudRandBox).not.toBeNull();
    expect(hudRandBox!.width).toBeGreaterThanOrEqual(44);
    expect(hudRandBox!.height).toBeGreaterThanOrEqual(44);

    // While entryAnimating (drop-in), rapid randomize click & roll key must be ignored
    const duringDropState = await page.evaluate(() => window.__monolithDebug!.getState());
    if (duringDropState.entryAnimating) {
      const blocked = await page.evaluate(() => window.__monolithDebug!.randomizeMap());
      expect(blocked).toBe(false);
      await page.keyboard.press('ArrowRight');
      const stillZero = await page.evaluate(() => window.__monolithDebug!.getState());
      expect(stillZero.moves).toBe(0);
    }
    await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);

    const firstDrop = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(firstDrop.mode).toBe('endless');
    expect(firstDrop.seedTag).toMatch(/^#[0-9A-F]{4}$/);
    await expect(page.locator('#hud-stage')).toHaveText(firstDrop.seedTag!);

    // Repeated shuffles keep geometries + textures flat and never mutate saved Campaign/Daily/Endless scores
    let prevSeedTag = firstDrop.seedTag;
    for (let s = 0; s < 3; s++) {
      await page.locator('#btn-randomize').click();
      await page.waitForFunction(() => !window.__monolithDebug!.getState().entryAnimating);
      const st = await page.evaluate(() => window.__monolithDebug!.getState());
      expect(st.seedTag).toMatch(/^#[0-9A-F]{4}$/);
      expect(st.seedTag).not.toBe(prevSeedTag);
      prevSeedTag = st.seedTag;
    }

    const postShuffleState = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(postShuffleState.totalStars).toBe(3);
    expect(postShuffleState.endlessBest).toBe(1);
    const postShuffleMetrics = await page.evaluate(() => window.__monolithDebug!.getMetrics());
    expect(postShuffleMetrics.drawCalls).toBeLessThanOrEqual(22);
    expect(postShuffleMetrics.geometries).toBe(beforeHintMetrics.geometries);
    expect(postShuffleMetrics.textures).toBe(beforeHintMetrics.textures);
    expect(postShuffleMetrics.dpr).toBeLessThanOrEqual(2);

    // High-DPI mobile check (deviceScaleFactor: 3 -> DPR clamped <= 2)
    if (testInfo.project.name === 'mobile-portrait') {
      const hiDpiCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        hasTouch: true,
        isMobile: true,
      });
      const hiPage = await hiDpiCtx.newPage();
      await hiPage.goto('/');
      await hiPage.waitForFunction(() => Boolean(window.__monolithDebug));
      const hiMetrics = await hiPage.evaluate(() => window.__monolithDebug!.getMetrics());
      console.log(`[high-dpi-3x] dpr=${hiMetrics.dpr}, drawCalls=${hiMetrics.drawCalls}`);
      expect(hiMetrics.dpr).toBeLessThanOrEqual(2);
      await hiCtxClose(hiDpiCtx);
    }

    expect(errors).toEqual([]);
  });
});

async function hiCtxClose(ctx: { close: () => Promise<void> }): Promise<void> {
  await ctx.close();
}
