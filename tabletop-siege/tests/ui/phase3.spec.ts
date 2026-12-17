import { expect, test, type Page } from '@playwright/test';
import { PNG } from 'pngjs';

type CanvasSample = {
  ok: boolean;
  reason: string;
  variance?: number;
  colorBuckets?: number;
};

async function sampleCanvas(page: Page): Promise<CanvasSample> {
  const canvas = page.locator('#game-canvas');
  const box = await canvas.boundingBox();
  if (!box || box.width < 32 || box.height < 32) {
    return { ok: false, reason: 'canvas-too-small' };
  }
  const buffer = await canvas.screenshot();
  const png = PNG.sync.read(buffer);
  let min = 255;
  let max = 0;
  let alphaPixels = 0;
  const buckets = new Set<string>();
  const stride = Math.max(1, Math.floor((png.width * png.height) / 4096));

  for (let pixel = 0; pixel < png.width * png.height; pixel += stride) {
    const offset = pixel * 4;
    const r = png.data[offset];
    const g = png.data[offset + 1];
    const b = png.data[offset + 2];
    const a = png.data[offset + 3];
    min = Math.min(min, r, g, b);
    max = Math.max(max, r, g, b);
    if (a > 0) alphaPixels += 1;
    buckets.add(`${r >> 4},${g >> 4},${b >> 4},${a >> 6}`);
  }

  const variance = max - min;
  return {
    ok: alphaPixels > 256 && (variance > 8 || buckets.size > 3),
    reason: 'sampled',
    variance,
    colorBuckets: buckets.size,
  };
}

async function tapTile(page: Page, c: number, r: number, isTouch: boolean): Promise<void> {
  const pos = await page.evaluate(
    ([col, row]) => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(col, row) ?? null,
    [c, r],
  );
  expect(pos).not.toBeNull();
  if (!pos) return;
  if (isTouch) {
    await page.touchscreen.tap(pos.x, pos.y);
  } else {
    await page.mouse.click(pos.x, pos.y);
  }
}

function boxesOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

test('Phase 3 UI: title, portrait rotation, tutorials, timer freeze, speed, pause, persistence', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  const isTouch = testInfo.project.use.hasTouch === true;
  const isPortrait = testInfo.project.name === 'mobile-chrome';

  // Fresh save for first-run experience
  await page.goto('/?seed=1');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('#game-canvas')).toBeVisible();
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);

  const sample = await sampleCanvas(page);
  expect(sample, JSON.stringify(sample)).toMatchObject({ ok: true });

  // Title overlay visible on fresh load
  await expect(page.locator('#title-overlay')).toBeVisible();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.screen)).toBe('title');
  const outDir = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p3-title.png` });

  // Verify touch target sizes on Title
  const playBox = (await page.locator('#play-btn').boundingBox())!;
  expect(playBox.width).toBeGreaterThanOrEqual(44);
  expect(playBox.height).toBeGreaterThanOrEqual(44);

  // Enter gameplay -> 1.2s drop-in settles -> Game-Start Intro tutorial opens once, centered, and freezes timers
  await page.locator('#play-btn').click();
  await expect(page.locator('#title-overlay')).toBeHidden();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.dropInActive === false);
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  await expect(page.locator('#tutorial-card')).toHaveClass(/intro-mode/);
  await expect(page.locator('#nudge-pill')).toBeHidden();

  const introDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(introDiag.screen).toBe('playing');
  expect(introDiag.activeTutorial).toBe('intro');
  expect(introDiag.tutorialPaused).toBe(true);
  expect(introDiag.tutorialAnimating).toBe(true);

  // seenIntroTutorial must NOT be persisted until user dismisses it
  const saveBeforeDismiss = await page.evaluate(() => localStorage.getItem('tabletop-siege:v1'));
  if (saveBeforeDismiss) {
    expect(JSON.parse(saveBeforeDismiss).seenIntroTutorial).toBe(false);
  }

  const hudBox = (await page.locator('#hud').boundingBox())!;
  const introBox = (await page.locator('#tutorial-card').boundingBox())!;
  expect(boxesOverlap(introBox, hudBox)).toBe(false);

  const introElapsedBefore = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.elapsed);
  await page.waitForTimeout(250);
  const introElapsedAfter = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.elapsed);
  expect(introElapsedAfter).toBe(introElapsedBefore);

  // Dismiss intro via Got it -> persists seenIntroTutorial & reveals nudge pill
  await page.locator('#tutorial-got-it-btn').click();
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);
  await expect(page.locator('#nudge-pill')).toBeVisible();
  const saveAfterDismiss = JSON.parse(
    (await page.evaluate(() => localStorage.getItem('tabletop-siege:v1')))!,
  );
  expect(saveAfterDismiss.seenIntroTutorial).toBe(true);

  const diagPlay = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(diagPlay.screen).toBe('playing');
  expect(diagPlay.showNudge).toBe(true);
  expect(diagPlay.tutorialPaused).toBe(false);

  const expectedPath = diagPlay.mapSignature
    .split('')
    .filter((ch) => ch === '#' || ch === 'S' || ch === 'E').length;
  expect(diagPlay.pathCells).toBe(expectedPath);

  // Check portrait 90° rotation & HUD-safe board framing
  const viewport = page.viewportSize()!;
  const beforeCorner00 = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(0, 0) ?? null,
  );
  const beforeCornerEnd = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(11, 7) ?? null,
  );
  expect(beforeCorner00).not.toBeNull();
  expect(beforeCornerEnd).not.toBeNull();

  if (isPortrait) {
    expect(diagPlay.orientation).toBe('portrait');
    const spawnPt = await page.evaluate(
      () => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(0, 1) ?? null,
    );
    const cakePt = await page.evaluate(
      () => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(11, 1) ?? null,
    );
    expect(spawnPt!.y).toBeLessThan(cakePt!.y); // S at top, E at bottom
    const safeH = viewport.height - diagPlay.safePad.top - diagPlay.safePad.bottom;
    expect(cakePt!.y - spawnPt!.y).toBeGreaterThan(safeH * 0.45);
  } else {
    expect(diagPlay.orientation).toBe('landscape');
  }

  for (const [c, r] of [
    [0, 0],
    [11, 0],
    [0, 7],
    [11, 7],
  ] as [number, number][]) {
    const pt = await page.evaluate(
      ([col, row]) => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(col, row) ?? null,
      [c, r],
    );
    expect(pt).not.toBeNull();
    if (pt) {
      expect(pt.x).toBeGreaterThan(0);
      expect(pt.x).toBeLessThan(viewport.width);
      expect(pt.y).toBeGreaterThan(hudBox.y + hudBox.height);
      expect(pt.y).toBeLessThan(viewport.height - diagPlay.safePad.bottom + 12);
    }
  }

  // Tap first grass tile -> nudge clears, build panel & Dart tutorial open, zero camera jitter
  const ranked = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.getBuildableTiles?.(2.5) ?? [],
  );
  const topTile = ranked[0];
  await tapTile(page, topTile.c, topTile.r, isTouch);

  await expect(page.locator('#nudge-pill')).toBeHidden();
  await expect(page.locator('#build-panel')).not.toHaveClass(/panel-hidden/);
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);

  const tutDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(tutDiag.activeTutorial).toBe('dart');
  expect(tutDiag.tutorialPaused).toBe(true);
  expect(tutDiag.tutorialAnimating).toBe(true);

  // Assert zero camera jitter when build panel opens
  const openCorner00 = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(0, 0) ?? null,
  );
  const openCornerEnd = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.tileScreenPosition?.(11, 7) ?? null,
  );
  expect(Math.abs(openCorner00!.x - beforeCorner00!.x)).toBeLessThan(0.5);
  expect(Math.abs(openCorner00!.y - beforeCorner00!.y)).toBeLessThan(0.5);
  expect(Math.abs(openCornerEnd!.x - beforeCornerEnd!.x)).toBeLessThan(0.5);
  expect(Math.abs(openCornerEnd!.y - beforeCornerEnd!.y)).toBeLessThan(0.5);

  // Assert tutorial card never overlaps #hud or #build-panel even at 844x390
  const tutBox = (await page.locator('#tutorial-card').boundingBox())!;
  const buildBox = (await page.locator('#build-panel').boundingBox())!;
  expect(boxesOverlap(tutBox, hudBox)).toBe(false);
  expect(boxesOverlap(tutBox, buildBox)).toBe(false);

  // Elapsed freezes while tutorial card is open
  const elapsedBefore = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.elapsed);
  await page.waitForTimeout(300);
  const elapsedAfter = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.elapsed);
  expect(elapsedAfter).toBe(elapsedBefore);

  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p3-tutorial.png` });

  // Space dismisses Dart tutorial WITHOUT calling Wave 1 and WITHOUT closing build panel
  await page.keyboard.press('Space');
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);
  await expect(page.locator('#build-panel')).not.toHaveClass(/panel-hidden/);
  const afterSpaceDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(afterSpaceDiag.activeTutorial).toBeNull();
  expect(afterSpaceDiag.tutorialPaused).toBe(false);
  expect(afterSpaceDiag.tutorialAnimating).toBe(false);
  expect(afterSpaceDiag.wavePhase).toBe('awaitStart');

  // Mortar tutorial opens -> Esc dismisses WITHOUT deselecting tile
  await page.locator('#pick-mortar').click();
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.activeTutorial)).toBe('mortar');
  await page.keyboard.press('Escape');
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);
  await expect(page.locator('#build-panel')).not.toHaveClass(/panel-hidden/);

  // Frost tutorial -> Got it button dismisses & persists seenTutorials
  await page.locator('#pick-frost').click();
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  await page.locator('#tutorial-got-it-btn').click();
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);

  // Re-selecting Dart does NOT re-open tutorial
  await page.locator('#pick-dart').click();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.activeTutorial)).toBeNull();

  // Build Dart (coins: 200 -> 150)
  await page.locator('#build-btn').click();
  await expect(page.locator('#build-panel')).toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.towers)).toBe(1);

  // Inspect tower: upgrade L2 (150 -> 110) -> verify L3 branch counter hints -> Branch A (110 -> 35) -> Sell (+99 -> 134)
  await tapTile(page, topTile.c, topTile.r, isTouch);
  await expect(page.locator('#inspect-panel')).not.toHaveClass(/panel-hidden/);
  await page.locator('#upgrade-btn').click();
  await expect(page.locator('#branch-a-btn')).toContainText('Rapid Swarm Shredder');
  await expect(page.locator('#branch-b-btn')).toContainText('Boss & Air Killer');
  await page.locator('#branch-a-btn').click();
  await page.locator('#sell-btn').click();
  await expect(page.locator('#inspect-panel')).toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.coins)).toBe(134);

  // Pause overlay & Reset Tips re-enables Dart tutorial and Intro tutorial
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p3-pause.png` });
  await page.locator('#reset-tips-btn').click();
  const saveAfterReset = JSON.parse(
    (await page.evaluate(() => localStorage.getItem('tabletop-siege:v1')))!,
  );
  expect(saveAfterReset.seenIntroTutorial).toBe(false);
  expect(saveAfterReset.seenTutorials.dart).toBe(false);
  await page.locator('#resume-btn').click();
  await expect(page.locator('#pause-overlay')).toBeHidden();

  // Re-opening Restart from Pause after Reset Tips triggers drop-in then intro once again
  await page.locator('#pause-btn').click();
  await page.locator('#pause-restart-btn').click();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.dropInActive === false);
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.activeTutorial)).toBe('intro');
  await page.keyboard.press('Space');
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.wavePhase)).toBe('awaitStart');

  // Re-evaluate ranked buildable tile after fresh seed & confirm Dart tutorial opens cleanly
  const resetRanked = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.getBuildableTiles?.(2.5) ?? [],
  );
  const secondTile = resetRanked[0];
  await tapTile(page, secondTile.c, secondTile.r, isTouch);
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.activeTutorial)).toBe('dart');

  // Reduced motion stops rAF loop
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.setReducedMotion?.(true));
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.tutorialAnimating)).toBe(false);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.setReducedMotion?.(false));

  // Build directly while tutorial open: dismisses & builds cleanly (200 -> 150)
  await page.locator('#build-btn').click();
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);
  await expect(page.locator('#build-panel')).toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.towers)).toBe(1);

  // Place 2 more Darts & verify Wave 2 countdown freezes when Tesla tutorial opens
  await page.evaluate(
    ([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('dart', c, r),
    [resetRanked[1].c, resetRanked[1].r],
  );
  await page.evaluate(
    ([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('dart', c, r),
    [resetRanked[2].c, resetRanked[2].r],
  );
  await page.locator('#call-wave-btn').click();
  for (let i = 0; i < 80; i += 1) {
    const ph = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.wavePhase);
    if (ph === 'countdown') break;
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.5));
  }
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.wave)).toBe(2);

  // Open Tesla tutorial during Wave 2 countdown -> countdownLeft freezes
  await tapTile(page, resetRanked[3].c, resetRanked[3].r, isTouch);
  await page.locator('#pick-tesla').click();
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  const cdBefore = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.countdownLeft);
  await page.waitForTimeout(300);
  const cdAfter = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.countdownLeft);
  expect(cdAfter).toBe(cdBefore);
  await page.locator('#tutorial-got-it-btn').click();
  await page.locator('#cancel-build-btn').click();

  // Next-wave preview badges: Air (W4), Boss (W5), Surge (W8)
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.jumpToWave?.(4));
  await expect(page.locator('#badge-air')).toBeVisible();
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.jumpToWave?.(8));
  await expect(page.locator('#badge-spike')).toHaveText('SURGE');
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.jumpToWave?.(5));
  await expect(page.locator('#badge-boss')).toBeVisible();

  // Speed 1x / 2x & Pause during active Wave 5
  await page.locator('#speed-btn').click();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.gameSpeed)).toBe(2);
  await page.keyboard.press('Digit1');
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.gameSpeed)).toBe(1);

  await page.locator('#call-wave-btn').click();
  await page.keyboard.press('Space'); // pauses active wave
  await expect.poll(() => page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.paused)).toBe(true);
  const waveElapsed1 = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.elapsed);
  await page.waitForTimeout(250);
  const waveElapsed2 = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!.elapsed);
  expect(waveElapsed2).toBe(waveElapsed1);
  await page.keyboard.press('Space'); // resumes
  await expect.poll(() => page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.paused)).toBe(false);

  for (let i = 0; i < 35; i += 1) {
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(1));
    const d = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
    if (d.bossActive && d.bossHpFrac < 1) break;
  }
  await expect(page.locator('#boss-bar')).not.toHaveClass(/panel-hidden/);
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p3-play.png` });

  // Audit all visible interactive buttons >= 44x44 px
  const btnBoxes = await page.evaluate(() => {
    const out: { id: string; w: number; h: number }[] = [];
    document.querySelectorAll('button').forEach((btn) => {
      const style = window.getComputedStyle(btn);
      if (style.display === 'none' || style.visibility === 'hidden') return;
      const r = btn.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      out.push({ id: btn.id || btn.textContent?.trim() || 'btn', w: r.width, h: r.height });
    });
    return out;
  });
  for (const b of btnBoxes) {
    expect(b.w, `Button ${b.id} width`).toBeGreaterThanOrEqual(44);
    expect(b.h, `Button ${b.id} height`).toBeGreaterThanOrEqual(44);
  }

  // Mute + Win persistence across reload
  await page.locator('#mute-btn').click();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.muted)).toBe(true);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.winRun?.(19));
  await expect(page.locator('#end-overlay')).toBeVisible();
  await expect(page.locator('#end-title')).toHaveText('Victory!');
  await expect(page.locator('#end-new-best')).toBeVisible();
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p3-win.png` });

  const savedRaw = await page.evaluate(() => localStorage.getItem('tabletop-siege:v1'));
  expect(savedRaw).not.toBeNull();
  const saved = JSON.parse(savedRaw!);
  expect(saved.bestStarsByStyle.kitchen).toBe(3);
  expect(saved.settings.muted).toBe(true);

  await page.reload();
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);
  await expect(page.locator('#title-best-stars')).toBeVisible();
  await expect(page.locator('#title-best-stars')).toContainText('★★★');
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.muted)).toBe(true);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
