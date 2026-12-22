import type { SafeStorage } from '@shell/headless';
import { DEFAULT_SKIN_ID, resolveUnlockedSkin, type SkinId } from './skins';

export const STORAGE_KEYS = {
  progress: 'monolith-drop:v1:progress',
  skin: 'monolith-drop:v1:skin',
  endlessBest: 'monolith-drop:v1:endless-best',
  tutorialDone: 'monolith-drop:v1:tutorial-done',
  dailyPb: 'monolith-drop:v1:daily-pb',
} as const;

const MAX_DAILY_ENTRIES = 7;

export interface StageProgressEntry {
  cleared: boolean;
  bestMoves: number | null;
  stars: 0 | 1 | 2 | 3;
}

export type ProgressMap = Record<number, StageProgressEntry>;
export type DailyPbMap = Record<string, number>;

function isValidEntry(v: unknown): v is StageProgressEntry {
  if (!v || typeof v !== 'object') return false;
  const obj = v as Record<string, unknown>;
  return (
    typeof obj.cleared === 'boolean' &&
    (obj.bestMoves === null || (typeof obj.bestMoves === 'number' && obj.bestMoves > 0)) &&
    (obj.stars === 0 || obj.stars === 1 || obj.stars === 2 || obj.stars === 3)
  );
}

function isProgressMap(v: unknown): v is ProgressMap {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  for (const val of Object.values(v as Record<string, unknown>)) {
    if (!isValidEntry(val)) return false;
  }
  return true;
}

function isNonNegativeInt(v: unknown): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0;
}

function isBoolean(v: unknown): v is boolean {
  return typeof v === 'boolean';
}

function isDailyPbMap(v: unknown): v is DailyPbMap {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
    if (!/^\d{8}$/.test(k)) return false;
    if (typeof val !== 'number' || !Number.isInteger(val) || val <= 0) return false;
  }
  return true;
}

export class ProgressStore {
  private progress: ProgressMap;
  private endlessBest: number;
  private tutorialDone: boolean;
  private selectedSkin: SkinId;
  private dailyPb: DailyPbMap;

  constructor(private readonly storage: SafeStorage) {
    this.progress = this.storage.getJson<ProgressMap>(
      STORAGE_KEYS.progress,
      {},
      isProgressMap,
    );
    this.endlessBest = this.storage.getJson<number>(
      STORAGE_KEYS.endlessBest,
      0,
      isNonNegativeInt,
    );
    this.tutorialDone = this.storage.getJson<boolean>(
      STORAGE_KEYS.tutorialDone,
      false,
      isBoolean,
    );
    this.dailyPb = this.storage.getJson<DailyPbMap>(
      STORAGE_KEYS.dailyPb,
      {},
      isDailyPbMap,
    );
    const rawSkin = this.storage.getJson<unknown>(STORAGE_KEYS.skin, DEFAULT_SKIN_ID);
    this.selectedSkin = resolveUnlockedSkin(rawSkin, this.getTotalStars());
  }

  getStageProgress(stageId: number): StageProgressEntry {
    return (
      this.progress[stageId] ?? {
        cleared: false,
        bestMoves: null,
        stars: 0,
      }
    );
  }

  getTotalStars(): number {
    let total = 0;
    for (const entry of Object.values(this.progress)) {
      total += entry.stars;
    }
    return total;
  }

  recordCampaignClear(stageId: number, moves: number, stars: 1 | 2 | 3): void {
    const prev = this.getStageProgress(stageId);
    const bestMoves =
      prev.bestMoves === null ? moves : Math.min(prev.bestMoves, moves);
    const bestStars = Math.max(prev.stars, stars) as 0 | 1 | 2 | 3;

    this.progress[stageId] = {
      cleared: true,
      bestMoves,
      stars: bestStars,
    };
    this.storage.setJson(STORAGE_KEYS.progress, this.progress);
  }

  getSelectedSkin(): SkinId {
    this.selectedSkin = resolveUnlockedSkin(this.selectedSkin, this.getTotalStars());
    return this.selectedSkin;
  }

  setSelectedSkin(id: SkinId): boolean {
    const resolved = resolveUnlockedSkin(id, this.getTotalStars());
    if (resolved !== id) return false;
    this.selectedSkin = id;
    this.storage.setJson(STORAGE_KEYS.skin, id);
    return true;
  }

  getEndlessBest(): number {
    return this.endlessBest;
  }

  recordEndlessFloor(floor: number): number {
    if (floor > this.endlessBest) {
      this.endlessBest = floor;
      this.storage.setJson(STORAGE_KEYS.endlessBest, this.endlessBest);
    }
    return this.endlessBest;
  }

  isTutorialDone(): boolean {
    return this.tutorialDone;
  }

  setTutorialDone(done: boolean): void {
    this.tutorialDone = done;
    this.storage.setJson(STORAGE_KEYS.tutorialDone, done);
  }

  getDailyBest(dateKey: string): number | null {
    return this.dailyPb[dateKey] ?? null;
  }

  recordDailyClear(dateKey: string, totalMoves: number): number {
    if (!/^\d{8}$/.test(dateKey) || totalMoves <= 0) return totalMoves;
    const prev = this.dailyPb[dateKey];
    const best = prev === undefined ? totalMoves : Math.min(prev, totalMoves);
    this.dailyPb[dateKey] = best;

    // Prune to the 7 most recent UTC date keys
    const keys = Object.keys(this.dailyPb).sort();
    while (keys.length > MAX_DAILY_ENTRIES) {
      const oldest = keys.shift()!;
      delete this.dailyPb[oldest];
    }

    this.storage.setJson(STORAGE_KEYS.dailyPb, this.dailyPb);
    return best;
  }
}
