import { expect, test } from '@playwright/test';

test('Phase 3: Play Menu, Endless Mode streaming, Random 12-stage Generator, draw calls & flat geometries', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await page.waitForFunction(() => Boolean(window.__SKY_SURF_DEBUG__));

  // Verify MAPS button >= 44x44 and open Play Menu
  const menuBtn = page.locator('#menu-btn');
  const menuBox = await menuBtn.boundingBox();
  expect(menuBox).not.toBeNull();
  expect(menuBox!.width).toBeGreaterThanOrEqual(44);
  expect(menuBox!.height).toBeGreaterThanOrEqual(44);

  await menuBtn.click();
  await expect(page.locator('#play-menu-overlay')).toBeVisible();

  // 1. Launch Endless Mode
  await page.locator('#menu-endless-btn').click();
  await expect(page.locator('#play-menu-overlay')).toBeHidden();

  await page.evaluate(() => window.__SKY_SURF_DEBUG__!().advanceEndlessStageForTest(12));
  await page.waitForTimeout(100);
  const endlessState = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(endlessState.endlessMode).toBe(true);
  expect(endlessState.stage).toBe(12);
  expect(endlessState.drawCalls).toBeLessThanOrEqual(32);
  const endlessGeos = endlessState.geometries;

  await page.evaluate(() => window.__SKY_SURF_DEBUG__!().advanceEndlessStageForTest(20));
  await page.waitForTimeout(100);
  const endlessAfter = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(endlessAfter.drawCalls).toBeLessThanOrEqual(32);
  expect(endlessAfter.geometries).toBeLessThanOrEqual(endlessGeos + 1);

  // 2. Open Play Menu -> Roll Random 12-stage map
  await menuBtn.click();
  await page.locator('[data-gen-stages="12"]').click();
  await page.locator('#gen-random-btn').click();
  await page.locator('#gen-play-btn').click();

  await page.waitForTimeout(120);
  const customState = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(customState.totalStages).toBe(12);
  expect(customState.drawCalls).toBeLessThanOrEqual(32);
  expect(page.url()).toContain('seed=');
  const customGeos = customState.geometries;

  // Re-roll 5 times via Finish -> Next Random Map and assert flat geometries
  for (let i = 0; i < 5; i += 1) {
    await page.evaluate(() => window.__SKY_SURF_DEBUG__!().triggerFinishForTest());
    await expect(page.locator('#finish-next-random-btn')).toBeVisible();
    await page.locator('#finish-next-random-btn').click();
    await page.waitForTimeout(80);
  }
  const afterRerolls = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(afterRerolls.geometries).toBe(customGeos);
  expect(afterRerolls.drawCalls).toBeLessThanOrEqual(32);

  // 3. Switch to Kitsune Neon curated course
  await menuBtn.click();
  await page.locator('[data-course-id="kitsune-neon"]').click();
  await page.waitForTimeout(120);
  const curatedState = await page.evaluate(() => window.__SKY_SURF_DEBUG__!());
  expect(curatedState.courseId).toBe('kitsune-neon');
  expect(curatedState.totalStages).toBe(7);

  const shotName =
    testInfo.project.name === 'mobile-portrait'
      ? 'test-results/phase3-mobile-portrait.png'
      : testInfo.project.name === 'mobile-landscape'
        ? 'test-results/phase3-mobile-landscape.png'
        : 'test-results/phase3-desktop.png';
  await page.screenshot({ path: shotName });

  expect(errors).toEqual([]);
});
