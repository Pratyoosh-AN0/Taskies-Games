import type { JsonValidator, SafeStorage } from '@shell/headless';
import { PHYSICS } from './physics';

export const STORAGE_KEYS = {
  campaign: 'desk-golf:v1:campaign',
  survivalPb: 'desk-golf:v1:survival-pb',
  dailyPb: 'desk-golf:v1:daily-pb',
  ghosts: 'desk-golf:v1:ghosts',
} as const;

export interface CampaignHoleRecord {
  bestStrokes: number;
  bestStars: 0 | 1 | 2 | 3;
}

export type CampaignRecordMap = Record<string, CampaignHoleRecord>;

export interface DailyRecord {
  holeId: number;
  strokes: number;
  stars: 0 | 1 | 2 | 3;
}

export type DailyRecordMap = Record<string, DailyRecord>;
export type GhostMap = Record<string, number[]>;

const MAX_DAILY_ENTRIES = 7;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

const isCampaignMap: JsonValidator<CampaignRecordMap> = (v): v is CampaignRecordMap => {
  if (!isRecord(v)) return false;
  for (const val of Object.values(v)) {
    if (!isRecord(val)) return false;
    if (
      typeof val.bestStrokes !== 'number' ||
      !Number.isInteger(val.bestStrokes) ||
      val.bestStrokes < 1
    ) {
      return false;
    }
    if (val.bestStars !== 0 && val.bestStars !== 1 && val.bestStars !== 2 && val.bestStars !== 3) {
      return false;
    }
  }
  return true;
};

const isNonNegativeInt: JsonValidator<number> = (v): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= 0;

const isDailyMap: JsonValidator<DailyRecordMap> = (v): v is DailyRecordMap => {
  if (!isRecord(v)) return false;
  for (const [key, val] of Object.entries(v)) {
    if (!/^\d{8}$/.test(key) || !isRecord(val)) return false;
    if (typeof val.holeId !== 'number' || !Number.isInteger(val.holeId) || val.holeId < 1) {
      return false;
    }
    if (typeof val.strokes !== 'number' || !Number.isInteger(val.strokes) || val.strokes < 1) {
      return false;
    }
    if (val.stars !== 0 && val.stars !== 1 && val.stars !== 2 && val.stars !== 3) {
      return false;
    }
  }
  return true;
};

const isGhostMap: JsonValidator<GhostMap> = (v): v is GhostMap => {
  if (!isRecord(v)) return false;
  const maxInts = PHYSICS.maxGhostPoints * 2;
  for (const val of Object.values(v)) {
    if (!Array.isArray(val) || val.length > maxInts || val.length % 2 !== 0) return false;
    for (let i = 0; i < val.length; i++) {
      if (typeof val[i] !== 'number' || !Number.isFinite(val[i])) return false;
    }
  }
  return true;
};

export class ProgressStore {
  private campaign: CampaignRecordMap;
  private survivalPb: number;
  private dailyPb: DailyRecordMap;
  private ghosts: GhostMap;

  constructor(private readonly storage: SafeStorage) {
    this.campaign = storage.getJson(STORAGE_KEYS.campaign, {}, isCampaignMap);
    this.survivalPb = storage.getJson(STORAGE_KEYS.survivalPb, 0, isNonNegativeInt);
    this.dailyPb = storage.getJson(STORAGE_KEYS.dailyPb, {}, isDailyMap);
    this.ghosts = storage.getJson(STORAGE_KEYS.ghosts, {}, isGhostMap);
  }

  getHoleRecord(holeId: number): CampaignHoleRecord | null {
    return this.campaign[String(holeId)] ?? null;
  }

  recordCourseHole(holeId: number, strokes: number, stars: 0 | 1 | 2 | 3): void {
    const key = String(holeId);
    const prev = this.campaign[key];
    if (!prev) {
      this.campaign[key] = { bestStrokes: strokes, bestStars: stars };
    } else {
      this.campaign[key] = {
        bestStrokes: Math.min(prev.bestStrokes, strokes),
        bestStars: Math.max(prev.bestStars, stars) as 0 | 1 | 2 | 3,
      };
    }
    this.storage.setJson(STORAGE_KEYS.campaign, this.campaign);
  }

  getSurvivalPb(): number {
    return this.survivalPb;
  }

  recordSurvivalClear(holesCleared: number): number {
    if (holesCleared > this.survivalPb) {
      this.survivalPb = holesCleared;
      this.storage.setJson(STORAGE_KEYS.survivalPb, this.survivalPb);
    }
    return this.survivalPb;
  }

  getDailyResult(dateKey: string): DailyRecord | null {
    return this.dailyPb[dateKey] ?? null;
  }

  recordDailyResult(dateKey: string, holeId: number, strokes: number, stars: 0 | 1 | 2 | 3): void {
    if (!/^\d{8}$/.test(dateKey) || this.dailyPb[dateKey]) return;
    this.dailyPb[dateKey] = { holeId, strokes, stars };

    // Prune oldest UTC date keys beyond 7 entries
    const keys = Object.keys(this.dailyPb).sort();
    while (keys.length > MAX_DAILY_ENTRIES) {
      const oldest = keys.shift()!;
      delete this.dailyPb[oldest];
    }
    this.storage.setJson(STORAGE_KEYS.dailyPb, this.dailyPb);
  }

  getGhost(holeId: number): readonly number[] | null {
    return this.ghosts[String(holeId)] ?? null;
  }

  saveGhostIfBest(holeId: number, strokes: number, frames: readonly number[]): void {
    if (frames.length === 0 || frames.length % 2 !== 0) return;
    const key = String(holeId);
    const prev = this.campaign[key];
    if (prev && strokes > prev.bestStrokes) return;
    const capped = frames.slice(0, PHYSICS.maxGhostPoints * 2);
    this.ghosts[key] = capped;
    this.storage.setJson(STORAGE_KEYS.ghosts, this.ghosts);
  }
}
