import { expect, test } from '@playwright/test';
import { SafeStorage } from '@shell/headless';
import { DailyGoalsTracker, selectDailyGoalsForDate } from '../../src/sim/DailyGoals';

test('DailyGoals selects 3 deterministic goals per UTC date, tracks progress, and rolls over', () => {
  const day1 = new Date('2026-12-17T10:00:00Z');
  const day1Later = new Date('2026-12-17T22:00:00Z');
  const day2 = new Date('2026-12-18T00:05:00Z');

  const selA = selectDailyGoalsForDate(day1);
  const selB = selectDailyGoalsForDate(day1Later);
  expect(selA.goals).toHaveLength(3);
  expect(selA.goals.map((g) => g.id)).toEqual(selB.goals.map((g) => g.id));
  expect(new Set(selA.goals.map((g) => g.id)).size).toBe(3);

  const storage = new SafeStorage(null);
  const tracker = new DailyGoalsTracker(storage, day1);
  const goals = tracker.getGoals();
  const firstGoal = goals[0].def;

  // Partial progress
  const c1 = tracker.recordProgress(firstGoal.kind, Math.max(1, firstGoal.target - 1), day1);
  if (firstGoal.target > 1) {
    expect(c1).toEqual([]);
  }

  // Complete goal -> returns label once, subsequent calls do not re-emit
  const c2 = tracker.recordProgress(firstGoal.kind, firstGoal.target, day1);
  if (firstGoal.target > 1) {
    expect(c2).toEqual([firstGoal.label]);
  }
  const c3 = tracker.recordProgress(firstGoal.kind, 10, day1);
  expect(c3).toEqual([]);

  // Persistence across reload
  const reloaded = new DailyGoalsTracker(storage, day1Later);
  expect(reloaded.getGoals()[0].completed).toBe(true);

  // Date rollover resets progress
  reloaded.ensureCurrentDate(day2);
  expect(reloaded.getDateKey()).toBe('2026-12-18');
  expect(reloaded.getGoals().every((g) => g.progress === 0 && !g.completed)).toBe(true);
});
