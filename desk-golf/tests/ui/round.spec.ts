import { expect, test, type Page } from '@playwright/test';

const diag = (page: Page) => page.evaluate(() => window.__THREE_GAME_DIAGNOSTICS__!);

test('Random 9: nine fresh holes, a scorecard, then a completely new round', async ({ page }) => {
  test.setTimeout(150_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 4);

  const playRound = async () => {
    const prints: string[] = [], kinds: string[] = [];
    for (let n = 1; n <= 9; n++) {
      await expect(page.locator('#hud-hole-label')).toContainText(`Hole ${n}/9`);
      const d = await diag(page);
      prints.push(d.holeFingerprint);
      kinds.push(d.holeArchetype);
      await page.evaluate(() => window.__THREE_GAME_TEST_HOOKS__!.sinkBall());
      await expect(page.locator('#hole-complete-overlay')).toBeVisible();
      await expect(page.locator('#btn-next-hole')).toHaveText(n < 9 ? 'Next Hole' : 'Scorecard');
      await page.locator('#btn-next-hole').click();
    }
    await expect(page.locator('#scorecard-overlay')).toBeVisible();
    await expect(page.locator('#scorecard-body tr')).toHaveCount(9);
    await expect(page.locator('#scorecard-body')).not.toContainText('Not dealt yet');
    return { prints, kinds };
  };

  const a = await playRound();
  await page.screenshot({ path: `test-results/round-scorecard-${test.info().project.name}.png` });
  await page.locator('#btn-play-again').click();
  const b = await playRound();
  expect(new Set([...a.prints, ...b.prints]).size).toBe(18);
  for (const { kinds } of [a, b]) for (let i = 1; i < 9; i++) expect(kinds[i]).not.toBe(kinds[i - 1]);
  expect(errors).toEqual([]);
});

test('the club button switches between putter and chip, and is thumb sized', async ({ page }) => {
  await page.goto('/?mode=classic');
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 4);
  const btn = page.locator('#btn-club');
  const box = await btn.boundingBox();
  expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(56);
  await expect(btn).toHaveAttribute('data-club', 'putter');
  await btn.click();
  await expect(btn).toHaveAttribute('data-club', 'chip');
  await page.keyboard.press('KeyC');
  await expect(btn).toHaveAttribute('data-club', 'putter');
});
