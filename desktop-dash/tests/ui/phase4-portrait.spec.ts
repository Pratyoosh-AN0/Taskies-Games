import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

test('Phase 4 portrait gate: shows rotate prompt, freezes sim, and resumes cleanly in landscape', async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);

  await expect(page.locator('#rotate-overlay')).toBeVisible();
  const diag1 = await readDiag(page);
  expect(diag1.portraitPaused).toBe(true);
  expect(diag1.paused).toBe(true);

  const x0 = diag1.player.x;
  await page.waitForTimeout(200);
  const diag2 = await readDiag(page);
  expect(diag2.player.x).toBe(x0);

  await page.screenshot({ path: 'test-results/phase4-mobile-portrait.png' });

  // Rotate to landscape -> removes ONLY 'portrait' and resumes simulation.
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.portraitPaused === false);
  await expect(page.locator('#rotate-overlay')).toBeHidden();
  await page.waitForTimeout(200);
  const diagLandscape = await readDiag(page);
  expect(diagLandscape.paused).toBe(false);
  expect(diagLandscape.player.x).toBeGreaterThan(x0);

  // If user paused manually in landscape, rotating portrait -> landscape keeps user pause intact.
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('#rotate-overlay')).toBeVisible();
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('#rotate-overlay')).toBeHidden();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  expect((await readDiag(page)).paused).toBe(true);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
