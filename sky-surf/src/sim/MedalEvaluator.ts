import type { SafeStorage } from '@shell/headless';
import type { MedalTargets } from '../data/course';

export type MedalTier = 'none' | 'bronze' | 'silver' | 'gold' | 'author';

const MEDAL_RANK: Record<MedalTier, number> = {
  none: 0,
  bronze: 1,
  silver: 2,
  gold: 3,
  author: 4,
};

const STORAGE_KEY = 'sky-surf:v1:medals';

function isMedalMap(v: unknown): v is Record<string, MedalTier> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  for (const val of Object.values(v)) {
    if (typeof val !== 'string' || !(val in MEDAL_RANK)) return false;
  }
  return true;
}

export function evaluateMedal(timeSec: number, targets?: MedalTargets): MedalTier {
  if (!targets || !Number.isFinite(timeSec) || timeSec <= 0) return 'none';
  if (timeSec <= targets.author) return 'author';
  if (timeSec <= targets.gold) return 'gold';
  if (timeSec <= targets.silver) return 'silver';
  if (timeSec <= targets.bronze) return 'bronze';
  return 'none';
}

export class MedalEvaluator {
  private medals: Record<string, MedalTier>;

  constructor(private readonly storage: SafeStorage) {
    this.medals = this.storage.getJson<Record<string, MedalTier>>(STORAGE_KEY, {}, isMedalMap);
  }

  getCourseMedal(courseId: string): MedalTier {
    return this.medals[courseId] ?? 'none';
  }

  getTotalMedalCount(): number {
    let count = 0;
    for (const m of Object.values(this.medals)) {
      if (m !== 'none') count += 1;
    }
    return count;
  }

  recordFinish(courseId: string, timeSec: number, targets?: MedalTargets): MedalTier {
    const earned = evaluateMedal(timeSec, targets);
    const prev = this.getCourseMedal(courseId);
    if (MEDAL_RANK[earned] > MEDAL_RANK[prev]) {
      this.medals[courseId] = earned;
      this.storage.setJson(STORAGE_KEY, this.medals);
    }
    return earned;
  }
}
