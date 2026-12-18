import { expect, test, type Page } from '@playwright/test';

type Diagnostics = NonNullable<Window['__THREE_GAME_DIAGNOSTICS__']>;

async function readDiag(page: Page): Promise<Diagnostics> {
  return page.evaluate(() => {
    const diag = window.__THREE_GAME_DIAGNOSTICS__;
    if (!diag) throw new Error('Diagnostics are not published yet');
    return diag;
  });
}

test('Phase 4 phone shell: loading bar, 44px controls, pause/mute/haptics persistence, audio unlock', async ({
  page,
}, testInfo) => {
  const isMobile = testInfo.project.name === 'mobile-landscape';
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
  await expect(page.locator('#loading-overlay')).toBeHidden();
  await expect(page.locator('#rotate-overlay')).toBeHidden();

  // Audio must remain locked until first user gesture.
  const beforeGesture = await readDiag(page);
  expect(beforeGesture.audioUnlocked).toBe(false);

  // Verify Pause & Mute buttons meet >= 44x44 touch target minimum.
  const pauseBox = await page.locator('#pause-btn').boundingBox();
  const muteBox = await page.locator('#mute-btn').boundingBox();
  expect(pauseBox?.width).toBeGreaterThanOrEqual(44);
  expect(pauseBox?.height).toBeGreaterThanOrEqual(44);
  expect(muteBox?.width).toBeGreaterThanOrEqual(44);
  expect(muteBox?.height).toBeGreaterThanOrEqual(44);

  // Tapping Mute button unlocks audio, toggles muted, and does NOT jump.
  await page.locator('#mute-btn').click();
  await page.waitForTimeout(80);
  const afterMute = await readDiag(page);
  expect(afterMute.muted).toBe(true);
  expect(afterMute.player.grounded).toBe(true);

  // Clicking Pause pauses simulation and opens #pause-overlay without jumping.
  await page.locator('#pause-btn').click();
  await expect(page.locator('#pause-overlay')).toBeVisible();
  const xAtPause = (await readDiag(page)).player.x;
  await page.waitForTimeout(150);
  const xWhilePaused = (await readDiag(page)).player.x;
  expect(xWhilePaused).toBe(xAtPause);

  // Toggle haptics inside pause menu, then Resume.
  await page.locator('#pause-haptics-btn').click();
  await expect(page.locator('#pause-haptics-btn')).toHaveText('Haptics: Off');
  await page.locator('#resume-btn').click();
  await expect(page.locator('#pause-overlay')).toBeHidden();

  // Verify Mute & Haptics persist across reload.
  await page.reload();
  await page.waitForFunction(() => window.__THREE_GAME_DIAGNOSTICS__?.loadingComplete === true);
  const reloaded = await readDiag(page);
  expect(reloaded.muted).toBe(true);
  expect(reloaded.hapticsEnabled).toBe(false);

  if (!isMobile) {
    // Keyboard shortcuts: KeyP toggles pause, KeyM toggles mute.
    await page.keyboard.press('KeyP');
    await expect(page.locator('#pause-overlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#pause-overlay')).toBeHidden();

    await page.keyboard.press('KeyM');
    expect((await readDiag(page)).muted).toBe(false);
  }

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
