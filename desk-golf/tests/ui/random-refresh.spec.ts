import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const d = window.__THREE_GAME_DIAGNOSTICS__;
    if (!d) throw new Error('Missing diagnostics');
    return d;
  });
}

test('Fresh procedural hole on every browser reload & 🎲 button shuffle', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

  const reloads: Array<{ seed: number; archetype: string; fingerprint: string; summary: string }> = [];

  for (let i = 0; i < 3; i++) {
    if (i === 0) {
      await page.goto('/');
    } else {
      await page.reload();
    }
    await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
    await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 4);
    const d = await readDiag(page);
    expect(d.mode).toBe('infinite');
    reloads.push({
      seed: d.runSeed,
      archetype: d.holeArchetype,
      fingerprint: d.holeFingerprint,
      summary: d.obstacleSummary,
    });
  }

  console.log('3-Reload proof:', JSON.stringify(reloads));

  // All 3 reloads produce DIFFERENT runSeed AND DIFFERENT holeFingerprint
  expect(new Set(reloads.map((r) => r.seed)).size).toBe(3);
  expect(new Set(reloads.map((r) => r.fingerprint)).size).toBe(3);
  expect(new Set(reloads.map((r) => r.archetype)).size).toBeGreaterThanOrEqual(2);

  // Verify 🎲 button is >= 44x44 px and immediately changes holeFingerprint
  const shuffleBtn = page.locator('#btn-next-random');
  await expect(shuffleBtn).toBeVisible();
  const box = await shuffleBtn.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);

  const beforeShuffle = (await readDiag(page)).holeFingerprint;
  await shuffleBtn.click();
  await page.waitForFunction(
    (prev) => window.__THREE_GAME_DIAGNOSTICS__?.holeFingerprint !== prev,
    beforeShuffle,
  );

  // Warm the ink texture once via loadHole(8), then cycle 10 consecutive random holes
  // and verify renderer.textures stays strictly flat.
  await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.loadHole(8));
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.holeIndex === 8);
  const startTex = (await readDiag(page)).renderer.textures;
  for (let i = 0; i < 10; i++) {
    const prev = (await readDiag(page)).holeFingerprint;
    await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__?.nextRandomHole());
    await page.waitForFunction(
      (fp) => window.__THREE_GAME_DIAGNOSTICS__?.holeFingerprint !== fp,
      prev,
    );
  }
  const afterTex = (await readDiag(page)).renderer.textures;
  expect(afterTex).toBe(startTex);

  expect(errors).toEqual([]);
});
