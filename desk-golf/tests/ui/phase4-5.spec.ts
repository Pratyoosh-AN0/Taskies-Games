import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const d = window.__THREE_GAME_DIAGNOSTICS__;
    if (!d) throw new Error('Missing diagnostics');
    return d;
  });
}

test('Phase 4–5: adaptive orientation, loading overlay, theme cycle GPU memory, persistence & controls', async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

  await page.goto('/');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 4);
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.skipIntro());

  // No blocking rotate overlay on any viewport (including mobile-portrait 390x844)
  await expect(page.locator('#rotate-overlay')).toHaveCount(0);
  await expect(page.locator('#game-canvas')).toBeVisible();

  const baseline = await readDiag(page);
  expect(baseline.renderer.calls).toBeLessThanOrEqual(50);
  expect(baseline.canvas.dpr).toBeLessThanOrEqual(2);
  expect(baseline.canvas.clientWidth).toBeGreaterThan(250);
  expect(baseline.canvas.clientHeight).toBeGreaterThan(250);

  // Touch target >= 44x44 px on Mute button and Menu drawer controls
  const muteBox = await page.locator('#btn-mute').boundingBox();
  expect(muteBox!.width).toBeGreaterThanOrEqual(44);
  expect(muteBox!.height).toBeGreaterThanOrEqual(44);

  // Toggle Mute (KeyM), Haptics, and Theme (mayan-temple), then verify reload persistence
  const initialMuted = baseline.muted;
  await page.keyboard.press('KeyM');
  await page.waitForFunction((m) => window.__THREE_GAME_DIAGNOSTICS__?.muted === !m, initialMuted);

  await page.locator('#btn-modes').click();
  await expect(page.locator('#modes-overlay')).toBeVisible();

  const hapticsBox = await page.locator('#btn-haptics').boundingBox();
  expect(hapticsBox!.height).toBeGreaterThanOrEqual(44);
  const initialHaptics = (await readDiag(page)).hapticsEnabled;
  await page.locator('#btn-haptics').click();
  await page.waitForFunction(
    (h) => window.__THREE_GAME_DIAGNOSTICS__?.hapticsEnabled === !h,
    initialHaptics,
  );

  // Cycle all 4 themes and return to pine-valley -> flat GPU memory
  // Wait for first visit of all 4 themes to warm the PMREM/bundle caches, then measure a full cycle
  for (const tid of ['mayan-temple', 'sakura-garden', 'sunset-coast', 'pine-valley'] as const) {
    await page.evaluate((id) => window.__THREE_GAME_TEST_HOOKS__?.setTheme(id), tid);
    await page.waitForFunction((id) => window.__THREE_GAME_DIAGNOSTICS__?.themeId === id, tid);
  }
  const warmed = await readDiag(page);
  for (const tid of ['mayan-temple', 'sakura-garden', 'sunset-coast', 'pine-valley'] as const) {
    await page.evaluate((id) => window.__THREE_GAME_TEST_HOOKS__?.setTheme(id), tid);
    await page.waitForFunction((id) => window.__THREE_GAME_DIAGNOSTICS__?.themeId === id, tid);
  }
  const afterThemeCycle = await readDiag(page);
  expect(afterThemeCycle.renderer.geometries).toBe(warmed.renderer.geometries);
  expect(afterThemeCycle.renderer.textures).toBe(warmed.renderer.textures);
  expect(afterThemeCycle.renderer.calls).toBeLessThanOrEqual(50);

  // Persist mayan-temple and reload
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.setTheme('mayan-temple'));
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.themeId === 'mayan-temple');
  await page.locator('#btn-modes-close').click();

  await page.reload();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
  const reloaded = await readDiag(page);
  expect(reloaded.muted).toBe(!initialMuted);
  expect(reloaded.hapticsEnabled).toBe(!initialHaptics);
  expect(reloaded.themeId).toBe('mayan-temple');

  await page.screenshot({
    path: `test-results/phase5-${testInfo.project.name}.png`,
  });

  expect(errors).toEqual([]);
});

test('Phase 5: deviceScaleFactor 3 clamps canvas DPR <= 2', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-portrait', 'Run 3x DPI check once');
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

  await page.goto('/');
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 6);
  const diag = await readDiag(page);
  expect(diag.canvas.dpr).toBeLessThanOrEqual(2);
  expect(diag.canvas.dpr).toBeGreaterThanOrEqual(1);
  expect(errors).toEqual([]);
  await context.close();
});
