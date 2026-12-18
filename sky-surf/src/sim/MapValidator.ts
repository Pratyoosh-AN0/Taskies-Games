import { SeededRng } from '@shell/headless';
import type {
  CourseDef,
  CourseMode,
  CoursePalette,
  GeneratedStage,
  MedalTargets,
  StageAnchor,
  StageArchetype,
} from '../data/course';
import { FIXED_DT } from '../data/physics';
import { buildWedgeRamp, type Aabb3 } from '../data/rampGeometry';
import { generateNextStage } from './StageGenerator';
import { SurfSim } from './SurfSim';

function aabbOverlap(a: Aabb3, b: Aabb3, margin = -0.05): boolean {
  return (
    a.minX < b.maxX + margin &&
    a.maxX > b.minX - margin &&
    a.minY < b.maxY + margin &&
    a.maxY > b.minY - margin &&
    a.minZ < b.maxZ + margin &&
    a.maxZ > b.minZ - margin
  );
}

export function validateStageGeometry(stage: GeneratedStage): boolean {
  if (stage.ramps.length === 0 || stage.pads.length === 0) return false;
  const built = stage.ramps.map((r) => buildWedgeRamp(r));

  for (let i = 0; i < built.length; i += 1) {
    const r = built[i];
    if (r.slopeDeg < 48 || r.slopeDeg > 55) return false;
    if (!Number.isFinite(r.length) || r.length <= 2) return false;
    if (r.spineEnd.z >= r.spineStart.z) return false; // Must progress along -Z
    for (let j = i + 1; j < built.length; j += 1) {
      if (aabbOverlap(r.aabb, built[j].aabb)) return false;
    }
  }
  return true;
}

/**
 * Lightweight headless SurfSim autopilot check confirming the generated stage
 * is physically traversable under 120 Hz surf physics.
 */
export function verifyStageAutopilot(
  stage: GeneratedStage,
  startAnchor: StageAnchor,
): boolean {
  const exitPad = stage.pads[stage.pads.length - 1];
  const entryPad =
    stage.pads.length > 1
      ? stage.pads[0]
      : {
          id: `v-entry-${stage.stage}`,
          stage: stage.stage,
          name: 'Entry',
          center: { x: startAnchor.x, y: startAnchor.y, z: startAnchor.z },
          size: { x: 10, y: 1.5, z: 12 },
          spawnOffset: { x: 0, y: 1.5, z: 2.5 },
          spawnYaw: 0,
          speedBoost: 18,
        };

  const testCourse: CourseDef = {
    id: `validate-${stage.stage}`,
    name: 'Validate',
    killY: stage.minY - 22,
    pads: [entryPad, { ...exitPad, isFinish: true }],
    ramps: stage.ramps,
    boostRings: stage.boostRings,
  };

  const sim = new SurfSim(testCourse);
  sim.pos = {
    x: startAnchor.x,
    y: startAnchor.y + 1.5,
    z: startAnchor.z + 1.0,
  };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: 0, y: 0, z: -16 };

  // Simulate up to 10 seconds at 120 Hz steering toward exit pad
  for (let i = 0; i < 1200; i += 1) {
    const dx = exitPad.center.x - sim.pos.x;
    const steer = Math.max(-1, Math.min(1, dx * 0.22));
    sim.step(FIXED_DT, {
      steer,
      forward: 0.6,
      jumpPressed: false,
      pointerLocked: false,
      lookDeltaYaw: 0,
      lookDeltaPitch: 0,
    });
    if (sim.finished || sim.pos.z <= exitPad.center.z + exitPad.size.z * 0.4) {
      return true;
    }
    if (sim.lastEvents.killed) {
      return false;
    }
  }
  return false;
}

export function generateVerifiedNextStage(
  anchor: StageAnchor,
  stageIndex: number,
  tier: number,
  rng: SeededRng,
  isFinishStage = false,
  forcedArchetype?: StageArchetype,
): GeneratedStage {
  const maxAttempts = 4;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const candidate = generateNextStage(
      anchor,
      stageIndex,
      tier,
      rng,
      attempt === 0 ? forcedArchetype : undefined,
      isFinishStage,
    );
    if (validateStageGeometry(candidate) && verifyStageAutopilot(candidate, anchor)) {
      return candidate;
    }
  }

  // Deterministic guaranteed fallback
  return generateNextStage(anchor, stageIndex, tier, rng, 'straight-drop', isFinishStage);
}

export function calibrateMedals(stages: GeneratedStage[]): MedalTargets {
  let totalDist = 0;
  for (const s of stages) {
    const exitPad = s.pads[s.pads.length - 1];
    totalDist += Math.abs(exitPad.center.z) > 0 ? 78 : 75;
  }
  const stageCount = stages.length;
  // ~4.6s average per stage at high speed
  const author = Math.round(stageCount * 4.4 * 10) / 10;
  const gold = Math.round(stageCount * 5.2 * 10) / 10;
  const silver = Math.round(stageCount * 6.5 * 10) / 10;
  const bronze = Math.round(Math.max(gold + 10, stageCount * 8.5) * 10) / 10;
  void totalDist;
  return { author, gold, silver, bronze };
}

export interface GenerateCourseOptions {
  id: string;
  name: string;
  seed: number;
  stageCount: number;
  tier: number;
  palette: CoursePalette;
  mode: CourseMode;
}

export function generateVerifiedCourse(opts: GenerateCourseOptions): CourseDef {
  const rng = new SeededRng(opts.seed);
  const stages: GeneratedStage[] = [];
  let anchor: StageAnchor = { x: 0, y: 24, z: 0, yaw: 0 };

  const pads: CourseDef['pads'] = [];
  const ramps: CourseDef['ramps'] = [];
  const boostRings: CourseDef['boostRings'] = [];
  const gates: NonNullable<CourseDef['gates']> = [];
  let globalMinY = 0;

  for (let i = 1; i <= opts.stageCount; i += 1) {
    const isFinish = i === opts.stageCount;
    const stage = generateVerifiedNextStage(anchor, i, opts.tier, rng, isFinish);
    stages.push(stage);
    pads.push(...stage.pads);
    ramps.push(...stage.ramps);
    boostRings.push(...stage.boostRings);
    gates.push(...stage.gates);
    globalMinY = Math.min(globalMinY, stage.minY);
    anchor = stage.nextAnchor;
  }

  return {
    id: opts.id,
    name: opts.name,
    killY: globalMinY - 20,
    tier: opts.tier,
    seed: opts.seed,
    mode: opts.mode,
    palette: opts.palette,
    medals: calibrateMedals(stages),
    pads,
    ramps,
    boostRings,
    gates,
    stages,
  };
}
