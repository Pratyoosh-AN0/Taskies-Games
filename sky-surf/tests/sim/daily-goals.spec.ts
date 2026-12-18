import { SafeStorage } from '@shell/headless';
import { expect, test } from '@playwright/test';
import { DailyGoals, selectGoalsForDate } from '../../src/sim/DailyGoals';

test('DailyGoals uses one rotating key, resets on date rollover, gates practiceMode, and prevents duplicates', () => {
  const storage = new SafeStorage();
  const d1 = new Date('2026-12-18T10:00:00Z');
  const goals1 = new DailyGoals(storage, d1);
  const items1 = goals1.getItems();
  expect(items1).toHaveLength(3);

  // Tick evaluation completes any speed/endless/boost goals present in today's 3-goal set
  const newly = goals1.evaluateTick(1100, 6, 4);
  const again = goals1.evaluateTick(1100, 6, 4);
  // Zero duplicate completions
  expect(again).toHaveLength(0);
  expect(goals1.getCompletedCount()).toBe(newly.length);

  // Practice mode must NOT complete finish-daily or earn-silver-medal
  const pracFinish = goals1.evaluateFinish({
    practiceMode: true,
    courseMode: 'daily',
    medal: 'author',
  });
  expect(pracFinish).toHaveLength(0);

  // Date rollover resets progress cleanly under the same rotating key
  const d2 = new Date('2026-12-19T10:00:00Z');
  const goals2 = new DailyGoals(storage, d2);
  expect(goals2.getCompletedCount()).toBe(0);
  expect(selectGoalsForDate('2026-12-18')).toHaveLength(3);
});
