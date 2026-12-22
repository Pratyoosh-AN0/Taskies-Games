import { expect, test } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import { solveStage } from '../../src/sim/BfsSolver';

test.describe('Monolith Drop Phase 4 UI, Tutorial, Endless & Shell', () => {
  test('verifies tutorial, menu drawer, endless mode, persistence, GPU budgets, and touch targets', async ({
    page,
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

    // Non-blank WebGL canvas check
    const canvasBox = await page.locator('#game-canvas').boundingBox();
    expect(canvasBox).not.toBeNull();
    expect(canvasBox!.width).toBeGreaterThan(200);
    expect(canvasBox!.height).toBeGreaterThan(200);

    const metrics = await page.evaluate(() => window.__monolithDebug!.getMetrics());
    expect(metrics.drawCalls).toBeGreaterThan(0);
    expect(metrics.drawCalls).toBeLessThanOrEqual(22);
    expect(metrics.dpr).toBeLessThanOrEqual(2);

    // Touch target check (>= 44x44 px)
    for (const selector of ['#btn-menu', '#btn-mute', '#btn-undo', '#btn-restart']) {
      const box = await page.locator(selector).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    // Tutorial Beat 1 visible on Stage 1
    await expect(page.locator('#tutorial-overlay')).toBeVisible();

    // HUD tap isolation + Mute persistence
    await page.locator('#btn-mute').click();
    await page.waitForTimeout(80);
    const stateAfterMute = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(stateAfterMute.muted).toBe(true);
    expect(stateAfterMute.moves).toBe(0);

    // Input roll test advances Tutorial Beat 1 -> Beat 2
    if (testInfo.project.name === 'desktop-chrome') {
      await page.keyboard.press('KeyD');
    } else {
      const cx = canvasBox!.x + canvasBox!.width * 0.5;
      const cy = canvasBox!.y + canvasBox!.height * 0.5;
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(cx + 60, cy, { steps: 6 });
      await page.mouse.up();
    }
    await page.waitForTimeout(240);
    const afterMoveState = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(afterMoveState.moves).toBe(1);
    await expect(page.locator('#tutorial-text')).toContainText('UPRIGHT');

    // Skip tutorial and verify persistence
    await page.locator('#btn-tutorial-skip').click();
    await expect(page.locator('#tutorial-overlay')).toBeHidden();
    expect((await page.evaluate(() => window.__monolithDebug!.getState())).tutorialDone).toBe(true);

    // Save routine screenshot
    await page.screenshot({
      path: `test-results/phase4-${testInfo.project.name}.png`,
    });

    // Open Menu drawer, verify pause + input block + tap isolation, then Replay Tutorial
    await page.locator('#btn-menu').click();
    await expect(page.locator('#menu-overlay')).toBeVisible();
    const pausedState = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(pausedState.paused).toBe(true);
    expect(pausedState.menuOpen).toBe(true);

    await page.keyboard.press('KeyD');
    await page.waitForTimeout(100);
    expect((await page.evaluate(() => window.__monolithDebug!.getState())).moves).toBe(1);

    await page.locator('#btn-menu-tutorial').click();
    await expect(page.locator('#menu-overlay')).toBeHidden();
    await page.waitForTimeout(360);
    await expect(page.locator('#tutorial-overlay')).toBeVisible();

    // Solve Stage 1 -> earns 3★ + completes tutorial
    const s1Moves = solveStage(STAGES[0]).perLayerMoves[0];
    for (const dir of s1Moves) {
      await page.evaluate((d) => window.__monolithDebug!.queueMove(d), dir);
      await page.waitForTimeout(220);
    }
    await page.waitForTimeout(200);
    const clearedState = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(clearedState.phase).toBe('CLEARED');
    expect(clearedState.totalStars).toBe(3);
    expect(clearedState.tutorialDone).toBe(true);

    // Start Endless Mode, clear Floor 1 -> advances to Floor 2 and persists endlessBest=1
    await page.evaluate(() => window.__monolithDebug!.startEndless(777));
    await page.waitForTimeout(360);
    expect((await page.evaluate(() => window.__monolithDebug!.getState())).mode).toBe('endless');
    const endlessMoves = await page.evaluate(() => window.__monolithDebug!.getCurrentSolution());
    expect(endlessMoves.length).toBeGreaterThan(0);
    for (const dir of endlessMoves) {
      await page.evaluate((d) => window.__monolithDebug!.queueMove(d), dir);
      await page.waitForTimeout(220);
    }
    await page.waitForTimeout(200);
    await expect(page.locator('#clear-overlay')).toBeVisible();
    await page.locator('#btn-next').click();
    await page.waitForTimeout(360);
    const floor2State = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(floor2State.endlessFloor).toBe(2);
    expect(floor2State.endlessBest).toBe(1);

    // Verify flat geometries & textures across restarts, stage swaps, and Endless
    const initialGeos = metrics.geometries;
    const initialTextures = metrics.textures;
    for (let r = 0; r < 2; r++) {
      await page.evaluate(() => window.__monolithDebug!.restartStage());
      await page.waitForTimeout(80);
    }
    await page.evaluate(() => window.__monolithDebug!.loadStage(9));
    await page.waitForTimeout(80);

    const afterMetrics = await page.evaluate(() => window.__monolithDebug!.getMetrics());
    console.log(
      `[${testInfo.project.name}] drawCalls=${afterMetrics.drawCalls}, geos=${initialGeos}->${afterMetrics.geometries}, textures=${initialTextures}->${afterMetrics.textures}, dpr=${afterMetrics.dpr}`,
    );
    expect(afterMetrics.geometries).toBe(initialGeos);
    expect(afterMetrics.textures).toBe(initialTextures);
    expect(afterMetrics.drawCalls).toBeLessThanOrEqual(22);

    // Reload and verify persisted stars, endlessBest, muted, tutorialDone
    await page.reload();
    await page.waitForFunction(() => Boolean(window.__monolithDebug));
    await page.waitForTimeout(360);
    const reloaded = await page.evaluate(() => window.__monolithDebug!.getState());
    expect(reloaded.totalStars).toBe(3);
    expect(reloaded.endlessBest).toBe(1);
    expect(reloaded.muted).toBe(true);
    expect(reloaded.tutorialDone).toBe(true);

    expect(errors).toEqual([]);
  });
});
