import { expect, test, type Page } from '@playwright/test';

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

test('Phase 4 UI: drop-in skip, merge workflow, 16-tower kit, 3 bosses, VFX/shake/cake/coins, and Endless Mode', async ({
  page,
}, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  const isTouch = testInfo.project.use.hasTouch === true;

  await page.goto('/?seed=2');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('#game-canvas')).toBeVisible();
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);

  // 1. Drop-in map intro triggers on Play, skips cleanly on Space WITHOUT dismissing 'intro'
  await page.locator('#play-btn').click();
  await expect(page.locator('#title-overlay')).toBeHidden();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.audioUnlocked)).toBe(true);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.dropInActive)).toBe(true);

  await page.keyboard.press('Space'); // Consumed purely by drop-in skip!
  await expect
    .poll(() => page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.dropInActive))
    .toBe(false);
  await expect(page.locator('#tutorial-card')).not.toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.activeTutorial)).toBe('intro');

  // Dismiss intro cleanly, mark all tutorials seen so Merge/Tower tests flow smoothly
  await page.locator('#tutorial-got-it-btn').click();
  await expect(page.locator('#tutorial-card')).toHaveClass(/panel-hidden/);

  // Reduced motion settles drop-in immediately
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.setReducedMotion?.(true));
  await page.locator('#pause-btn').click();
  await page.locator('#pause-restart-btn').click();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.dropInActive)).toBe(false);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.setReducedMotion?.(false));

  // 3. Tower Merging UI: Lv 1+1 -> Lv 2, then Lv 2+2 -> Lv 2 ★ -> upgrade Lv 3 ★ preserving star
  await page.evaluate(() => {
    const raw = localStorage.getItem('tabletop-siege:v1');
    const saved = raw ? JSON.parse(raw) : {};
    saved.seenIntroTutorial = true;
    saved.seenNudge = true;
    saved.seenTutorials = { dart: true, mortar: true, frost: true, tesla: true };
    localStorage.setItem('tabletop-siege:v1', JSON.stringify(saved));
    window.__THREE_GAME_TEST_HOOKS__?.setState('build');
  });

  const ranked = await page.evaluate(
    () => window.__THREE_GAME_TEST_HOOKS__?.getBuildableTiles?.(2.5) ?? [],
  );
  expect(ranked.length).toBeGreaterThanOrEqual(18);

  const id1 = await page.evaluate(
    ([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('dart', c, r) ?? null,
    [ranked[0].c, ranked[0].r],
  );
  const id2 = await page.evaluate(
    ([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('dart', c, r) ?? null,
    [ranked[1].c, ranked[1].r],
  );
  expect(id1).not.toBeNull();
  expect(id2).not.toBeNull();

  // Inspect first Dart -> click Merge -> verify prompt -> tap partner Dart -> merges into Lv 2
  await tapTile(page, ranked[0].c, ranked[0].r, isTouch);
  await expect(page.locator('#merge-btn')).toBeVisible();
  await page.locator('#merge-btn').click();
  await expect(page.locator('#merge-prompt')).toBeVisible();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.mergePicking)).toBe(true);

  await tapTile(page, ranked[1].c, ranked[1].r, isTouch);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.mergePicking)).toBe(false);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.towers)).toBe(1);
  await expect(page.locator('#inspect-stats')).toContainText('Lv 2');
  await page.locator('#close-inspect-btn').click();

  // Merge Lv 2 + Lv 2 -> Lv 2 ★ then upgrade to Lv 3 ★
  const d3 = await page.evaluate(
    ([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('dart', c, r) ?? null,
    [ranked[1].c, ranked[1].r],
  );
  await page.evaluate((id) => window.__THREE_GAME_TEST_HOOKS__?.upgradeTower?.(id!), d3);
  await page.evaluate(([t, p]) => window.__THREE_GAME_TEST_HOOKS__?.mergeTowers?.(t!, p!), [id1, d3]);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.grantCoins?.(500));
  await tapTile(page, ranked[0].c, ranked[0].r, isTouch);
  await expect(page.locator('#inspect-stats')).toContainText('Lv 2 ★');
  await page.locator('#branch-a-btn').click();
  await expect(page.locator('#inspect-stats')).toContainText('Lv 3 ★');
  await page.locator('#close-inspect-btn').click();

  // Double-click turret picker button places turret immediately
  await tapTile(page, ranked[2].c, ranked[2].r, isTouch);
  if (await page.locator('#tutorial-got-it-btn').isVisible()) {
    await page.locator('#tutorial-got-it-btn').click();
  }
  await expect(page.locator('#build-panel')).not.toHaveClass(/panel-hidden/);
  await page.locator('#pick-dart').click();
  await page.locator('#pick-dart').click();
  await expect(page.locator('#build-panel')).toHaveClass(/panel-hidden/);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.towers)).toBe(2);

  // 4. Showcase all 16 tower states simultaneously within budget (<= 120 draw calls)
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.setState('build');
    window.__THREE_GAME_TEST_HOOKS__?.grantCoins?.(9999);
    const tiles = window.__THREE_GAME_TEST_HOOKS__?.getBuildableTiles?.(2.5) ?? [];
    const types = ['dart', 'mortar', 'frost', 'tesla'] as const;
    let idx = 0;
    for (const type of types) {
      window.__THREE_GAME_TEST_HOOKS__?.placeTower?.(type, tiles[idx].c, tiles[idx].r);
      idx += 1;
      const l2 = window.__THREE_GAME_TEST_HOOKS__?.placeTower?.(type, tiles[idx].c, tiles[idx].r);
      idx += 1;
      if (l2) window.__THREE_GAME_TEST_HOOKS__?.upgradeTower?.(l2);
      const l3a = window.__THREE_GAME_TEST_HOOKS__?.placeTower?.(type, tiles[idx].c, tiles[idx].r);
      idx += 1;
      if (l3a) {
        window.__THREE_GAME_TEST_HOOKS__?.upgradeTower?.(l3a);
        window.__THREE_GAME_TEST_HOOKS__?.chooseBranch?.(l3a, 'A');
      }
      const l3b = window.__THREE_GAME_TEST_HOOKS__?.placeTower?.(type, tiles[idx].c, tiles[idx].r);
      idx += 1;
      if (l3b) {
        window.__THREE_GAME_TEST_HOOKS__?.upgradeTower?.(l3b);
        window.__THREE_GAME_TEST_HOOKS__?.chooseBranch?.(l3b, 'B');
      }
    }
  });
  // Let upgrade rings settle cleanly before capturing showcase screenshot
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.5));
  await page.waitForTimeout(120);
  const showcaseDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(showcaseDiag.towers).toBe(16);
  expect(showcaseDiag.renderer.calls).toBeLessThanOrEqual(120);
  const outDir = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p4-towers.png` });

  // Reset board cleanly for Wave 5 / 10 / 15 combat checks
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.setState('build');
  });

  // Jump to Wave 5 (Jack-in-the-box), build strong defense across Wave 1-4? Let's place Dart + Mortar for Wave 5 Boss
  await page.evaluate(([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('dart', c, r), [
    ranked[0].c,
    ranked[0].r,
  ]);
  await page.evaluate(([c, r]) => window.__THREE_GAME_TEST_HOOKS__?.placeTower?.('mortar', c, r), [
    ranked[1].c,
    ranked[1].r,
  ]);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.jumpToWave?.(5));
  await page.locator('#call-wave-btn').click();

  let sawBoss5 = false;
  let sawParticles = false;
  let sawCoins = false;
  let sawShake = false;

  for (let i = 0; i < 120; i += 1) {
    const d = await page.evaluate(() => {
      window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.12);
      return window.__THREE_GAME_DIAGNOSTICS__!;
    });
    if (d.bossActive && d.bossId === 'boss') sawBoss5 = true;
    if (d.activeVfxParticles > 0) sawParticles = true;
    if (d.activeFlyingCoins > 0) sawCoins = true;
    if (d.cameraShake > 0) sawShake = true;
    if (sawBoss5 && sawParticles && sawCoins && sawShake) break;
  }

  expect(sawBoss5).toBe(true);
  await expect(page.locator('#boss-label')).toContainText('Jack-in-the-box');
  expect(sawParticles).toBe(true);
  expect(sawCoins).toBe(true);
  expect(sawShake).toBe(true);

  const combatDiag = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
  expect(combatDiag.renderer.calls).toBeLessThanOrEqual(120);
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p4-combat.png` });

  // Wait for camera shake to decay cleanly
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(2.0));
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.cameraShake)).toBe(0);

  // 5. Wave 10 Boss (Clockwork Zeppelin) & Wave 15 Boss (Clockwork Tin Titan) labels + Cake slice loss
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.jumpToWave?.(10));
  await page.locator('#call-wave-btn').click();
  for (let i = 0; i < 20; i += 1) {
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.5));
    const d = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
    if (d.bossId === 'boss_blimp') break;
  }
  await expect(page.locator('#boss-label')).toContainText('Clockwork Zeppelin');

  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.jumpToWave?.(15));
  await page.locator('#call-wave-btn').click();
  for (let i = 0; i < 20; i += 1) {
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(0.5));
    const d = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
    if (d.bossId === 'boss_golem') break;
  }
  await expect(page.locator('#boss-label')).toContainText('Clockwork Tin Titan');

  // Let a few enemies leak to verify cakeSlicesVisible drops below 10
  for (let i = 0; i < 60; i += 1) {
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(1.0));
    const d = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);
    if (d.cakeSlicesVisible < 10) break;
  }
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.cakeSlicesVisible)).toBeLessThan(10);

  // 6. Victory -> Continue Endless -> Wave 16 active with infinity HUD + mid-run persistence
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.winRun?.(18));
  await expect(page.locator('#endless-btn')).toBeVisible();
  await page.locator('#endless-btn').click();
  await expect(page.locator('#end-overlay')).toBeHidden();
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.endlessMode)).toBe(true);
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.wave)).toBe(16);
  await expect(page.locator('#wave-total')).toHaveText('∞');
  const savedBeforeW16 = JSON.parse(
    (await page.evaluate(() => localStorage.getItem('tabletop-siege:v1')))!,
  );
  expect(savedBeforeW16.endlessBestWave).toBeGreaterThanOrEqual(15);

  // Add upgraded defense and clear Wave 16 -> endlessBestWave >= 16 persisted mid-run!
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.grantCoins?.(15000);
    const tiles = window.__THREE_GAME_TEST_HOOKS__?.getBuildableTiles?.(2.5) ?? [];
    const roster: Array<{ type: 'dart' | 'mortar' | 'frost' | 'tesla'; branch: 'A' | 'B' }> = [
      { type: 'frost', branch: 'B' },
      { type: 'mortar', branch: 'B' },
      { type: 'tesla', branch: 'A' },
      { type: 'dart', branch: 'A' },
      { type: 'tesla', branch: 'A' },
      { type: 'mortar', branch: 'A' },
      { type: 'frost', branch: 'A' },
      { type: 'dart', branch: 'B' },
      { type: 'tesla', branch: 'A' },
      { type: 'dart', branch: 'A' },
      { type: 'tesla', branch: 'B' },
      { type: 'mortar', branch: 'A' },
    ];
    for (let i = 0; i < roster.length && i < tiles.length; i += 1) {
      const id = window.__THREE_GAME_TEST_HOOKS__?.placeTower?.(
        roster[i].type,
        tiles[i].c,
        tiles[i].r,
      );
      if (id) {
        window.__THREE_GAME_TEST_HOOKS__?.upgradeTower?.(id);
        window.__THREE_GAME_TEST_HOOKS__?.chooseBranch?.(id, roster[i].branch);
      }
    }
  });
  await page.locator('#call-wave-btn').click();
  for (let i = 0; i < 80; i += 1) {
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.simulate?.(1.0));
    const w = await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.wave ?? 16);
    if (w >= 17) break;
  }
  expect(await page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__?.wave)).toBeGreaterThanOrEqual(17);
  const savedAfterW16 = JSON.parse(
    (await page.evaluate(() => localStorage.getItem('tabletop-siege:v1')))!,
  );
  expect(savedAfterW16.endlessBestWave).toBeGreaterThanOrEqual(16);
  await page.screenshot({ path: `${outDir}/${testInfo.project.name}-p4-endless.png` });

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
