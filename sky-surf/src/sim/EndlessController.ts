import { SeededRng, type SafeStorage } from '@shell/headless';
import type { CourseDef, CoursePalette, GeneratedStage, StageAnchor } from '../data/course';
import { COURSE_PALETTES } from '../data/courses';
import { generateVerifiedNextStage } from './MapValidator';
import type { SurfSim } from './SurfSim';

export interface EndlessPb {
  bestStages: number;
  bestDistance: number;
  bestScore: number;
}

export interface EndlessAdvanceResult {
  appended: GeneratedStage;
  evictedStage: number | null;
  palette: CoursePalette | null;
}

const ENDLESS_PB_KEY = 'sky-surf:v1:endless-pb';
const WINDOW_AHEAD = 3;
const WINDOW_BEHIND = 1;

function isEndlessPb(v: unknown): v is EndlessPb {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.bestStages === 'number' &&
    typeof o.bestDistance === 'number' &&
    typeof o.bestScore === 'number'
  );
}

export class EndlessController {
  private rng: SeededRng;
  private anchor: StageAnchor = { x: 0, y: 24, z: 0, yaw: 0 };
  private generatedUpTo = 0;
  private pb: EndlessPb;
  private activeStageNumbers = new Set<number>();

  constructor(
    private readonly storage: SafeStorage,
    seed = 777123,
  ) {
    this.rng = new SeededRng(seed);
    this.pb = this.storage.getJson<EndlessPb>(
      ENDLESS_PB_KEY,
      { bestStages: 0, bestDistance: 0, bestScore: 0 },
      isEndlessPb,
    );
  }

  getPb(): EndlessPb {
    return { ...this.pb };
  }

  getActiveStageCount(): number {
    return this.activeStageNumbers.size;
  }

  createInitialCourse(seed = Date.now() % 900000 + 100000): CourseDef {
    this.rng = new SeededRng(seed);
    this.anchor = { x: 0, y: 24, z: 0, yaw: 0 };
    this.generatedUpTo = 0;
    this.activeStageNumbers.clear();

    const stages: GeneratedStage[] = [];
    const pads: CourseDef['pads'] = [];
    const ramps: CourseDef['ramps'] = [];
    const boostRings: CourseDef['boostRings'] = [];
    const gates: NonNullable<CourseDef['gates']> = [];
    let minY = 0;

    // Initial window: stages 1..4 (with active=1 -> 1+3=4)
    for (let i = 1; i <= 1 + WINDOW_AHEAD; i += 1) {
      const tier = i <= 3 ? 1 : 2;
      const st = generateVerifiedNextStage(this.anchor, i, tier, this.rng, false);
      stages.push(st);
      this.activeStageNumbers.add(i);
      this.generatedUpTo = i;
      this.anchor = st.nextAnchor;
      pads.push(...st.pads);
      ramps.push(...st.ramps);
      boostRings.push(...st.boostRings);
      gates.push(...st.gates);
      minY = Math.min(minY, st.minY);
    }

    return {
      id: 'endless',
      name: 'Endless Surf',
      killY: minY - 22,
      tier: 1,
      seed,
      mode: 'endless',
      palette: COURSE_PALETTES[0],
      pads,
      ramps,
      boostRings,
      gates,
      stages,
    };
  }

  onStageAdvance(newStage: number, sim: SurfSim): EndlessAdvanceResult | null {
    const targetMax = newStage + WINDOW_AHEAD;
    if (targetMax <= this.generatedUpTo) return null;

    const nextIdx = this.generatedUpTo + 1;
    const tier = nextIdx <= 4 ? 1 : nextIdx <= 10 ? 2 : 3;
    const appended = generateVerifiedNextStage(this.anchor, nextIdx, tier, this.rng, false);
    this.generatedUpTo = nextIdx;
    this.anchor = appended.nextAnchor;
    this.activeStageNumbers.add(nextIdx);
    sim.appendStage(appended);

    let evictedStage: number | null = null;
    const evictIdx = newStage - WINDOW_BEHIND - 1;
    if (evictIdx >= 1 && this.activeStageNumbers.has(evictIdx)) {
      this.activeStageNumbers.delete(evictIdx);
      sim.evictStage(evictIdx);
      evictedStage = evictIdx;
    }

    let palette: CoursePalette | null = null;
    if (newStage % 5 === 1 && newStage > 1) {
      const pIdx = Math.floor((newStage - 1) / 5) % COURSE_PALETTES.length;
      palette = COURSE_PALETTES[pIdx];
    }

    return { appended, evictedStage, palette };
  }

  checkOriginRebase(sim: SurfSim): { dx: number; dy: number; dz: number } | null {
    if (Math.abs(sim.pos.z) <= 2000 && Math.abs(sim.pos.y) <= 1000) {
      return null;
    }
    const dx = -sim.pos.x;
    const dy = -sim.pos.y;
    const dz = -sim.pos.z;
    sim.applyOriginShift(dx, dy, dz);
    this.anchor.x += dx;
    this.anchor.y += dy;
    this.anchor.z += dz;
    return { dx, dy, dz };
  }

  recordRunEnd(stagesCleared: number, distanceMeters: number, topSpeedUnits: number): {
    score: number;
    isNewPb: boolean;
    pb: EndlessPb;
  } {
    const score = Math.round(stagesCleared * 500 + distanceMeters + topSpeedUnits * 0.5);
    const isNewPb = score > this.pb.bestScore || stagesCleared > this.pb.bestStages;
    if (stagesCleared > this.pb.bestStages) this.pb.bestStages = stagesCleared;
    if (distanceMeters > this.pb.bestDistance) this.pb.bestDistance = distanceMeters;
    if (score > this.pb.bestScore) this.pb.bestScore = score;
    if (isNewPb) {
      this.storage.setJson(ENDLESS_PB_KEY, this.pb);
    }
    return { score, isNewPb, pb: this.getPb() };
  }
}
