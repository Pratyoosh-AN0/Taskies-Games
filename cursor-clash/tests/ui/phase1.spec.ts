import { expect, test } from '@playwright/test';

interface DebugStats {
  drawCalls: number;
  triangles: number;
  geometries: number;
  dpr: number;
  phase: string;
  aliveCount: number;
  orbSpeed: number;
  playerPos: { x: number; z: number } | null;
  playerParryActive: number;
  playerDashCd: number;
}

declare global {
  interface Window {
    __CURSOR_CLASH_DEBUG__: {
      getStats: () => DebugStats;
      restart: () => void;
    };
  }
}

test.describe('Cursor Clash Phase 1 UI & Rendering', () => {
  test('renders cleanly, responds to movement/parry/dash, and keeps geometries flat across restarts', async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await page.waitForFunction(() => Boolean(window.__CURSOR_CLASH_DEBUG__));

    // Wait past 1.5s countdown
    await page.waitForFunction(
      () => window.__CURSOR_CLASH_DEBUG__.getStats().phase === 'active',
      null,
      { timeout: 5000 },
    );

    const canvas = page.locator('#game-canvas');
    await expect(canvas).toBeVisible();

    const parryBtn = page.locator('#btn-parry');
    const dashBtn = page.locator('#btn-dash');
    const restartBtn = page.locator('#btn-restart');

    const parryBox = await parryBtn.boundingBox();
    const dashBox = await dashBtn.boundingBox();
    const restartBox = await restartBtn.boundingBox();

    expect(parryBox).not.toBeNull();
    expect(dashBox).not.toBeNull();
    expect(restartBox).not.toBeNull();

    expect(parryBox!.width).toBeGreaterThanOrEqual(64);
    expect(parryBox!.height).toBeGreaterThanOrEqual(64);
    expect(dashBox!.width).toBeGreaterThanOrEqual(52);
    expect(dashBox!.height).toBeGreaterThanOrEqual(52);
    expect(restartBox!.width).toBeGreaterThanOrEqual(44);
    expect(restartBox!.height).toBeGreaterThanOrEqual(44);

    // Verify no overlap between PARRY and DASH
    const overlapX = parryBox!.x < dashBox!.x + dashBox!.width && parryBox!.x + parryBox!.width > dashBox!.x;
    const overlapY = parryBox!.y < dashBox!.y + dashBox!.height && parryBox!.y + parryBox!.height > dashBox!.y;
    expect(overlapX && overlapY).toBe(false);

    const beforeStats = await page.evaluate(() => window.__CURSOR_CLASH_DEBUG__.getStats());
    expect(beforeStats.drawCalls).toBeGreaterThan(0);
    expect(beforeStats.drawCalls).toBeLessThanOrEqual(22);
    expect(beforeStats.triangles).toBeGreaterThan(0);
    expect(beforeStats.dpr).toBeLessThanOrEqual(2);

    // Test Parry + Dash immediately while player is alive, then movement
    const startPos = beforeStats.playerPos!;
    if (testInfo.project.name === 'desktop-chrome') {
      const moveKey = startPos.z > 0 ? 'KeyW' : 'KeyS';
      await page.keyboard.press('Space');
      await page.keyboard.press('ShiftLeft');
      await page.keyboard.down(moveKey);
      await page.waitForTimeout(260);
      await page.keyboard.up(moveKey);
    } else {
      const vp = page.viewportSize()!;
      await parryBtn.tap();
      await dashBtn.tap();
      await page.touchscreen.tap(vp.width * 0.25, vp.height * 0.35);
      await page.waitForTimeout(260);
    }

    await page.waitForTimeout(160);
    const afterStats = await page.evaluate(() => window.__CURSOR_CLASH_DEBUG__.getStats());
    const movedDist = Math.hypot(
      afterStats.playerPos!.x - startPos.x,
      afterStats.playerPos!.z - startPos.z,
    );
    expect(movedDist).toBeGreaterThan(0.25);
    expect(afterStats.playerDashCd).toBeGreaterThan(0);

    await page.screenshot({
      path: `test-results/phase1-${testInfo.project.name}.png`,
    });

    // Verify flat geometries across 3 restarts
    const geomCounts: number[] = [];
    for (let r = 0; r < 3; r++) {
      await restartBtn.click();
      await page.waitForTimeout(120);
      const st = await page.evaluate(() => window.__CURSOR_CLASH_DEBUG__.getStats());
      geomCounts.push(st.geometries);
    }
    expect(geomCounts[0]).toBe(geomCounts[1]);
    expect(geomCounts[1]).toBe(geomCounts[2]);

    expect(errors).toEqual([]);
  });
});
