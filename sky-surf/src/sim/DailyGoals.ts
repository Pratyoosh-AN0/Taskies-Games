import { SeededRng, type SafeStorage } from '@shell/headless';
import { DAILY_GOAL_POOL, type DailyGoalDef, type DailyGoalId } from '../data/dailyGoals';
import type { CourseMode } from '../data/course';
import { getTodayDateKey, hashDateSeed } from './DailySeed';
import type { MedalTier } from './MedalEvaluator';

export interface DailyGoalsState {
  date: string;
  completed: DailyGoalId[];
  progress: Record<string, number>;
}

export interface DailyGoalViewItem {
  id: DailyGoalId;
  label: string;
  target: number;
  value: number;
  done: boolean;
}

const STORAGE_KEY = 'sky-surf:v1:daily-goals';

function isDailyGoalsState(v: unknown): v is DailyGoalsState {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.date === 'string' &&
    Array.isArray(o.completed) &&
    o.completed.every((c) => typeof c === 'string') &&
    !!o.progress &&
    typeof o.progress === 'object' &&
    !Array.isArray(o.progress)
  );
}

export function selectGoalsForDate(dateKey: string): DailyGoalDef[] {
  const rng = new SeededRng(hashDateSeed(dateKey) ^ 0x51f1);
  const pool = DAILY_GOAL_POOL.slice();
  const chosen: DailyGoalDef[] = [];
  while (chosen.length < 3 && pool.length > 0) {
    const idx = rng.int(0, pool.length - 1);
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return chosen;
}

export class DailyGoals {
  private dateKey: string;
  private goals: DailyGoalDef[];
  private state: DailyGoalsState;

  constructor(
    private readonly storage: SafeStorage,
    date = new Date(),
  ) {
    this.dateKey = getTodayDateKey(date);
    this.goals = selectGoalsForDate(this.dateKey);
    const loaded = this.storage.getJson<DailyGoalsState>(
      STORAGE_KEY,
      { date: this.dateKey, completed: [], progress: {} },
      isDailyGoalsState,
    );

    if (loaded.date !== this.dateKey) {
      this.state = { date: this.dateKey, completed: [], progress: {} };
      this.save();
    } else {
      this.state = loaded;
    }
  }

  getItems(): DailyGoalViewItem[] {
    return this.goals.map((g) => {
      const done = this.state.completed.includes(g.id);
      const val = done ? g.target : Math.min(g.target, this.state.progress[g.id] ?? 0);
      return { id: g.id, label: g.label, target: g.target, value: val, done };
    });
  }

  getCompletedCount(): number {
    return this.state.completed.length;
  }

  evaluateTick(speedUnits: number, endlessStage: number, boostsInRun: number): DailyGoalDef[] {
    const newly: DailyGoalDef[] = [];
    this.checkGoal('reach-speed-950', speedUnits, newly);
    if (endlessStage > 0) {
      this.checkGoal('endless-stages-5', endlessStage, newly);
    }
    this.checkGoal('chain-boosts-3', boostsInRun, newly);
    if (newly.length > 0) {
      this.save();
    }
    return newly;
  }

  evaluateFinish(opts: {
    practiceMode: boolean;
    courseMode: CourseMode | undefined;
    medal: MedalTier;
  }): DailyGoalDef[] {
    if (opts.practiceMode) return [];
    const newly: DailyGoalDef[] = [];
    if (opts.courseMode === 'daily') {
      this.checkGoal('finish-daily', 1, newly);
    }
    if (opts.medal === 'silver' || opts.medal === 'gold' || opts.medal === 'author') {
      this.checkGoal('earn-silver-medal', 1, newly);
    }
    if (newly.length > 0) {
      this.save();
    }
    return newly;
  }

  private checkGoal(id: DailyGoalId, value: number, newly: DailyGoalDef[]): void {
    const def = this.goals.find((g) => g.id === id);
    if (!def) return;
    if (this.state.completed.includes(id)) return;

    const prev = this.state.progress[id] ?? 0;
    if (value > prev) {
      this.state.progress[id] = value;
    }
    if (value >= def.target) {
      this.state.completed.push(id);
      this.state.progress[id] = def.target;
      newly.push(def);
    }
  }

  private save(): void {
    this.storage.setJson(STORAGE_KEY, this.state);
  }
}
