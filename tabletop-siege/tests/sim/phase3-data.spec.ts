import { expect, test } from '@playwright/test';
import { TOWER_ORDER } from '../../src/data/towers';
import { FIRST_RUN_NUDGE, INTRO_TUTORIAL, TOWER_TUTORIALS, TUTORIALS } from '../../src/data/tutorials';
import { wavePreview, WAVES } from '../../src/data/waves';
import {
  loadSave,
  markIntroTutorialSeen,
  markNudgeSeen,
  markTutorialSeen,
  migrateSave,
  recordStyleStars,
  resetMemoryFallbackForTests,
  resetTutorials,
  SAVE_KEY,
  setMutedSetting,
  type StorageLike,
} from '../../src/systems/Storage';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

function createThrowingStorage(): StorageLike {
  return {
    getItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
    setItem: () => {
      throw new Error('QuotaExceededError: storage blocked');
    },
  };
}

test('wavePreview aggregates enemy counts and sets Air, Boss, and Spike badges accurately', () => {
  expect(wavePreview(0)).toBeNull();
  expect(wavePreview(WAVES.length + 1)?.wave).toBe(16);

  const w1 = wavePreview(1)!;
  expect(w1.hasAir).toBe(false);
  expect(w1.isBoss).toBe(false);
  expect(w1.counts).toEqual([{ enemy: 'mouse', count: 10 }]);

  const w4 = wavePreview(4)!;
  expect(w4.hasAir).toBe(true);
  expect(w4.isBoss).toBe(false);

  const w5 = wavePreview(5)!;
  expect(w5.isBoss).toBe(true);

  const w8 = wavePreview(8)!;
  expect(w8.spike).toBe('surge');
  expect(w8.hasAir).toBe(true);

  const w13 = wavePreview(13)!;
  expect(w13.spike).toBe('rush');
  expect(w13.counts.find((c) => c.enemy === 'marble')?.count).toBe(120);

  const w15 = wavePreview(15)!;
  expect(w15.isBoss).toBe(true);
  expect(w15.hasAir).toBe(true);
});

test('TUTORIALS covers intro + all 4 base towers and is frozen', () => {
  expect(Object.isFrozen(INTRO_TUTORIAL)).toBe(true);
  expect(Object.isFrozen(TOWER_TUTORIALS)).toBe(true);
  expect(Object.isFrozen(TUTORIALS)).toBe(true);
  expect(INTRO_TUTORIAL.title.length).toBeGreaterThan(3);
  expect(INTRO_TUTORIAL.copy.length).toBeGreaterThan(20);
  expect(FIRST_RUN_NUDGE.length).toBeGreaterThan(10);
  for (const id of TOWER_ORDER) {
    expect(TOWER_TUTORIALS[id].title.length).toBeGreaterThan(3);
    expect(TOWER_TUTORIALS[id].copy.length).toBeGreaterThan(15);
  }
});

test('Storage persists stars/mute/tutorials, migrates partial saves, and falls back when blocked', () => {
  resetMemoryFallbackForTests();
  const mem = createMemoryStorage();

  const initial = loadSave(mem);
  expect(initial.bestStarsByStyle).toEqual({});
  expect(initial.settings.muted).toBe(false);
  expect(initial.seenIntroTutorial).toBe(false);
  expect(initial.seenTutorials.dart).toBe(false);

  const r1 = recordStyleStars('kitchen', 2, mem);
  expect(r1.bestStars).toBe(2);
  expect(r1.isNewBest).toBe(true);

  const rLower = recordStyleStars('kitchen', 1, mem);
  expect(rLower.bestStars).toBe(2);
  expect(rLower.isNewBest).toBe(false);

  const rHigher = recordStyleStars('kitchen', 3, mem);
  expect(rHigher.bestStars).toBe(3);
  expect(rHigher.isNewBest).toBe(true);

  setMutedSetting(true, mem);
  markIntroTutorialSeen(mem);
  markTutorialSeen('dart', mem);
  markNudgeSeen(mem);

  const reloaded = loadSave(mem);
  expect(reloaded.settings.muted).toBe(true);
  expect(reloaded.seenIntroTutorial).toBe(true);
  expect(reloaded.seenTutorials.dart).toBe(true);
  expect(reloaded.seenTutorials.mortar).toBe(false);
  expect(reloaded.seenNudge).toBe(true);

  const afterReset = resetTutorials(mem);
  expect(afterReset.seenIntroTutorial).toBe(false);
  expect(afterReset.seenTutorials.dart).toBe(false);
  expect(afterReset.seenNudge).toBe(false);

  // Partial migration (older save shape without seenIntroTutorial / seenTutorials)
  mem.setItem(
    SAVE_KEY,
    JSON.stringify({ version: 1, bestStarsByStyle: { kitchen: 2 }, settings: { muted: true } }),
  );
  const migrated = loadSave(mem);
  expect(migrated.bestStarsByStyle.kitchen).toBe(2);
  expect(migrated.seenIntroTutorial).toBe(false);
  expect(migrated.seenTutorials.tesla).toBe(false);
  expect(migrated.settings.muted).toBe(true);
  expect(migrateSave('corrupt').version).toBe(1);

  // Restricted iframe fallback: throwing storage must not throw and retains in-memory session state
  resetMemoryFallbackForTests();
  const blocked = createThrowingStorage();
  expect(() => setMutedSetting(true, blocked)).not.toThrow();
  expect(() => markTutorialSeen('frost', blocked)).not.toThrow();
  expect(() => recordStyleStars('kitchen', 2, blocked)).not.toThrow();
  const fallbackState = loadSave(blocked);
  expect(fallbackState.settings.muted).toBe(true);
  expect(fallbackState.seenTutorials.frost).toBe(true);
  expect(fallbackState.bestStarsByStyle.kitchen).toBe(2);
});
