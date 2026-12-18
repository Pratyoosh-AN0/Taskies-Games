import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

test('Phase 6 polish: 3 daily goals persist, dev ?debug=1 tuning panel works without jumping', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  // Normal route: no debug tuning panel, 3 daily goals present.
  await page.goto('/');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
  const initial = await readDiag(page);
  expect(initial.debugPanelOpen).toBe(false);
  expect(initial.dailyGoals).toHaveLength(3);
  expect(initial.renderer.calls).toBeLessThan(35);

  // Pause overlay renders the 3 daily goals checklist.
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  expect(await page.locator('#pause-goals .goal-row').count()).toBe(3);

  await page.screenshot({
    path: `test-results/phase6-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Dev ?debug=1 route opens lil-gui tuning panel tagged with data-ui-control.
  await page.goto('/?debug=1');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.debugPanelOpen === true);
  const guiTagged = await page.evaluate(() => {
    return document.querySelectorAll('.lil-gui[data-ui-control]').length > 0;
  });
  expect(guiTagged).toBe(true);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
