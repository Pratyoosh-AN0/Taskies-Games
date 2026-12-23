import { expect, test } from '@playwright/test';
import { dailySeedFromDate } from '../../src/data/run';
import { CitySim } from '../../src/sim/CitySim';
import { OPENING_SECONDS, WOOD_TO_UPGRADE, WOOD_WINDOW_SECONDS } from '../../src/sim/OpeningDirector';

test.describe('Opening', () => {
  test.fixme('prompts the player to break glass by hand at the start', () => {});
  test.fixme('breaking the glass grants the ball-peen hammer', () => {});
  test.fixme('the ball-peen hammer can break wood', () => {});
  test.fixme(`breaking ${WOOD_TO_UPGRADE} wood within ${WOOD_WINDOW_SECONDS}s grants the sledgehammer`, () => {});
  test.fixme('each further upgrade unlocks the next tool, up to the RPG', () => {});
  test.fixme(`the opening fits in the first ${OPENING_SECONDS} seconds`, () => {});

  test('a daily seed still gives the same city hash', () => {
    const seed = dailySeedFromDate('2026-12-23');
    const a = new CitySim({ seed });
    const b = new CitySim({ seed });
    expect(a.cityHash).toBe(b.cityHash);
  });
});
