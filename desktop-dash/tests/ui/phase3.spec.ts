import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

test('Phase 3 content: HUD, flat geometries, Daily Seed, PB persistence, death cause + PB gap', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/?daily=1');
  await page.waitForSelector('#game-canvas', { state: 'visible' });
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);

  const initial = await readDiag(page);
  expect(initial.dailyMode).toBe(true);
  expect(initial.bestDistance).toBe(0);
  const initialGeos = initial.renderer.geometries;

  // HUD must be visible and non-interactive (pointer-events: none).
  const hudPointer = await page.evaluate(() => {
    const hud = document.querySelector<HTMLElement>('#hud');
    return hud ? getComputedStyle(hud).pointerEvents : null;
  });
  expect(hudPointer).toBe('none');
  await expect(page.locator('#hud-daily-badge')).toBeVisible();

  await page.waitForTimeout(700);
  const mid = await readDiag(page);
  expect(mid.renderer.geometries).toBe(initialGeos);
  expect(mid.distance).toBeGreaterThan(3);

  await page.screenshot({
    path: `test-results/phase3-${isMobile ? 'mobile-landscape' : 'desktop'}.png`,
  });

  // Trigger hazard death -> verify death cause + New Best text -> reload & verify daily PB persists.
  await page.evaluate(() => {
    window.__THREE_GAME_TEST_HOOKS__?.forceDeath?.('error-popup');
  });
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.flowState === 'dead');
  await expect(page.locator('#death-reason')).toHaveText('Hit an error pop-up');
  await expect(page.locator('#death-best-gap')).toContainText('New Best!');

  const savedBest = (await readDiag(page)).bestDistance;
  expect(savedBest).toBeGreaterThan(0);

  await page.reload();
  await page.waitForFunction(() => (window.__THREE_GAME_DIAGNOSTICS__?.frame ?? 0) > 10);
  const reloaded = await readDiag(page);
  expect(reloaded.bestDistance).toBe(savedBest);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
