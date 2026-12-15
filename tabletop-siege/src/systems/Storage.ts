import { clampDifficulty, DIFFICULTY } from '../data/rules';
import type { TowerId } from '../data/towers';

export const SAVE_KEY = 'tabletop-siege:v1';

export interface SaveDataV1 {
  version: 1;
  bestStarsByStyle: Record<string, number>;
  endlessBestWave: number;
  seenIntroTutorial: boolean;
  seenTutorials: Record<TowerId, boolean>;
  seenNudge: boolean;
  settings: {
    muted: boolean;
    difficulty: number;
  };
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultSave(): SaveDataV1 {
  return {
    version: 1,
    bestStarsByStyle: {},
    endlessBestWave: 0,
    seenIntroTutorial: false,
    seenTutorials: {
      dart: false,
      mortar: false,
      frost: false,
      tesla: false,
    },
    seenNudge: false,
    settings: {
      muted: false,
      difficulty: DIFFICULTY.default,
    },
  };
}

function cloneSave(src: SaveDataV1): SaveDataV1 {
  return {
    version: 1,
    bestStarsByStyle: { ...src.bestStarsByStyle },
    endlessBestWave: src.endlessBestWave,
    seenIntroTutorial: src.seenIntroTutorial,
    seenTutorials: { ...src.seenTutorials },
    seenNudge: src.seenNudge,
    settings: { ...src.settings },
  };
}

let memoryFallback: SaveDataV1 = defaultSave();

function resolveStorage(explicit?: StorageLike | null): StorageLike | null {
  if (explicit !== undefined) return explicit;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function migrateSave(raw: unknown): SaveDataV1 {
  const base = defaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  if (obj.bestStarsByStyle && typeof obj.bestStarsByStyle === 'object') {
    for (const [k, v] of Object.entries(obj.bestStarsByStyle as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        base.bestStarsByStyle[k] = Math.min(3, Math.floor(v));
      }
    }
  }

  if (typeof obj.endlessBestWave === 'number' && Number.isFinite(obj.endlessBestWave)) {
    base.endlessBestWave = Math.max(0, Math.floor(obj.endlessBestWave));
  }

  if (typeof obj.seenIntroTutorial === 'boolean') {
    base.seenIntroTutorial = obj.seenIntroTutorial;
  }

  if (obj.seenTutorials && typeof obj.seenTutorials === 'object') {
    const tut = obj.seenTutorials as Record<string, unknown>;
    base.seenTutorials.dart = tut.dart === true;
    base.seenTutorials.mortar = tut.mortar === true;
    base.seenTutorials.frost = tut.frost === true;
    base.seenTutorials.tesla = tut.tesla === true;
  }

  if (typeof obj.seenNudge === 'boolean') {
    base.seenNudge = obj.seenNudge;
  }

  if (obj.settings && typeof obj.settings === 'object') {
    const s = obj.settings as Record<string, unknown>;
    if (typeof s.muted === 'boolean') {
      base.settings.muted = s.muted;
    }
    if (typeof s.difficulty === 'number') {
      base.settings.difficulty = clampDifficulty(s.difficulty);
    }
  }

  return base;
}

export function loadSave(storage?: StorageLike | null): SaveDataV1 {
  const target = resolveStorage(storage);
  if (!target) return cloneSave(memoryFallback);
  try {
    const raw = target.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as unknown;
    const migrated = migrateSave(parsed);
    memoryFallback = cloneSave(migrated);
    return migrated;
  } catch {
    return cloneSave(memoryFallback);
  }
}

export function writeSave(data: SaveDataV1, storage?: StorageLike | null): SaveDataV1 {
  const normalized = migrateSave(data);
  memoryFallback = cloneSave(normalized);
  const target = resolveStorage(storage);
  if (target) {
    try {
      target.setItem(SAVE_KEY, JSON.stringify(normalized));
    } catch {
      // Restricted iframe/quota fallback: keep in-memory state for this session
    }
  }
  return normalized;
}

export function recordStyleStars(
  styleId: string,
  stars: number,
  storage?: StorageLike | null,
): { save: SaveDataV1; bestStars: number; isNewBest: boolean } {
  const current = loadSave(storage);
  const prev = current.bestStarsByStyle[styleId] ?? 0;
  const clamped = Math.max(0, Math.min(3, Math.floor(stars)));
  const isNewBest = clamped > prev;
  if (isNewBest) {
    current.bestStarsByStyle[styleId] = clamped;
  }
  const saved = writeSave(current, storage);
  return {
    save: saved,
    bestStars: saved.bestStarsByStyle[styleId] ?? 0,
    isNewBest,
  };
}

export function setMutedSetting(muted: boolean, storage?: StorageLike | null): SaveDataV1 {
  const current = loadSave(storage);
  current.settings.muted = muted;
  return writeSave(current, storage);
}

export function setDifficultySetting(
  difficulty: number,
  storage?: StorageLike | null,
): SaveDataV1 {
  const current = loadSave(storage);
  current.settings.difficulty = clampDifficulty(difficulty);
  return writeSave(current, storage);
}

export function recordEndlessBestWave(
  wave: number,
  storage?: StorageLike | null,
): { save: SaveDataV1; bestWave: number; isNewBest: boolean } {
  const current = loadSave(storage);
  const clamped = Math.max(0, Math.floor(wave));
  const isNewBest = clamped > current.endlessBestWave;
  if (isNewBest) {
    current.endlessBestWave = clamped;
  }
  const saved = writeSave(current, storage);
  return {
    save: saved,
    bestWave: saved.endlessBestWave,
    isNewBest,
  };
}

export function markIntroTutorialSeen(storage?: StorageLike | null): SaveDataV1 {
  const current = loadSave(storage);
  if (!current.seenIntroTutorial) {
    current.seenIntroTutorial = true;
    return writeSave(current, storage);
  }
  return current;
}

export function markTutorialSeen(towerId: TowerId, storage?: StorageLike | null): SaveDataV1 {
  const current = loadSave(storage);
  if (!current.seenTutorials[towerId]) {
    current.seenTutorials[towerId] = true;
    return writeSave(current, storage);
  }
  return current;
}

export function markNudgeSeen(storage?: StorageLike | null): SaveDataV1 {
  const current = loadSave(storage);
  if (!current.seenNudge) {
    current.seenNudge = true;
    return writeSave(current, storage);
  }
  return current;
}

export function resetTutorials(storage?: StorageLike | null): SaveDataV1 {
  const current = loadSave(storage);
  current.seenIntroTutorial = false;
  current.seenNudge = false;
  current.seenTutorials = {
    dart: false,
    mortar: false,
    frost: false,
    tesla: false,
  };
  return writeSave(current, storage);
}

export function resetMemoryFallbackForTests(): void {
  memoryFallback = defaultSave();
}
