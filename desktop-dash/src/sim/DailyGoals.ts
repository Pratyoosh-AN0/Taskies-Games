import { SeededRng, type SafeStorage } from '@shell/headless';
import { STORAGE_KEYS } from '../data/content';
import {
  DAILY_GOALS_COUNT,
  DAILY_GOAL_POOL,
  type DailyGoalDef,
  type DailyGoalKind,
} from '../data/dailyGoals';
import { dailySeedForDate } from './DailySeed';

export interface DailyGoalState {
  def: DailyGoalDef;
  progress: number;
  completed: boolean;
}

interface StoredDailyGoals {
  dateKey: string;
  progress: Record<string, number>;
  completed: Record<string, boolean>;
}

function isStoredDailyGoals(value: unknown): value is StoredDailyGoals {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  if (typeof v.dateKey !== 'string') return false;
  if (!v.progress || typeof v.progress !== 'object') return false;
  if (!v.completed || typeof v.completed !== 'object') return false;
  return true;
}

export function selectDailyGoalsForDate(date: Date = new Date()): {
  dateKey: string;
  goals: DailyGoalDef[];
} {
  const { dateKey, seed } = dailySeedForDate(date);
  const rng = new SeededRng((seed ^ 0x474f414c) >>> 0);
  const pool = DAILY_GOAL_POOL.slice();
  const goals: DailyGoalDef[] = [];

  for (let i = 0; i < DAILY_GOALS_COUNT && pool.length > 0; i += 1) {
    const idx = rng.int(0, pool.length - 1);
    goals.push(pool.splice(idx, 1)[0]);
  }
  return { dateKey, goals };
}

/**
 * Tracks 3 deterministic UTC-day goals persisted via SafeStorage.
 */
export class DailyGoalsTracker {
  private dateKey: string;
  private goals: DailyGoalDef[];
  private progress: Record<string, number> = {};
  private completed: Record<string, boolean> = {};

  constructor(
    private readonly storage: SafeStorage,
    date: Date = new Date(),
  ) {
    const selected = selectDailyGoalsForDate(date);
    this.dateKey = selected.dateKey;
    this.goals = selected.goals;
    this.load(date);
  }

  private load(date: Date): void {
    const selected = selectDailyGoalsForDate(date);
    this.dateKey = selected.dateKey;
    this.goals = selected.goals;

    const saved = this.storage.getJson<StoredDailyGoals | null>(
      STORAGE_KEYS.dailyGoals,
      null,
      (v): v is StoredDailyGoals | null => v === null || isStoredDailyGoals(v),
    );
    if (saved && saved.dateKey === this.dateKey) {
      this.progress = { ...saved.progress };
      this.completed = { ...saved.completed };
    } else {
      this.progress = {};
      this.completed = {};
      this.save();
    }
  }

  ensureCurrentDate(date: Date = new Date()): void {
    const { dateKey } = dailySeedForDate(date);
    if (dateKey !== this.dateKey) {
      this.load(date);
    }
  }

  getDateKey(): string {
    return this.dateKey;
  }

  getGoals(): DailyGoalState[] {
    return this.goals.map((def) => ({
      def,
      progress: Math.min(def.target, Math.floor(this.progress[def.id] ?? 0)),
      completed: this.completed[def.id] === true,
    }));
  }

  /**
   * Records progress for a goal kind. Returns labels of goals newly completed
   * on this call (deduplicated so each goal completes at most once per day).
   */
  recordProgress(kind: DailyGoalKind, amount: number, date?: Date): string[] {
    if (date) this.ensureCurrentDate(date);
    if (!Number.isFinite(amount) || amount <= 0) return [];

    const newlyCompleted: string[] = [];
    let dirty = false;

    for (const def of this.goals) {
      if (def.kind !== kind) continue;
      if (this.completed[def.id]) continue;

      const prev = this.progress[def.id] ?? 0;
      const next = def.perRun ? Math.max(prev, amount) : prev + amount;
      const clamped = Math.min(def.target, next);
      if (clamped !== prev) {
        this.progress[def.id] = clamped;
        dirty = true;
      }
      if (clamped >= def.target) {
        this.completed[def.id] = true;
        newlyCompleted.push(def.label);
        dirty = true;
      }
    }

    if (dirty) this.save();
    return newlyCompleted;
  }

  private save(): void {
    this.storage.setJson(STORAGE_KEYS.dailyGoals, {
      dateKey: this.dateKey,
      progress: this.progress,
      completed: this.completed,
    } satisfies StoredDailyGoals);
  }
}
