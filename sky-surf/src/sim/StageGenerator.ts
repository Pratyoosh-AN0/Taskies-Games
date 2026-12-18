import type { SeededRng } from '@shell/headless';
import type {
  BoostRingDef,
  GeneratedStage,
  StageAnchor,
  StageArchetype,
  StageGateDef,
  StagePadDef,
} from '../data/course';
import type { RampDef } from '../data/rampGeometry';

export const STAGE_ARCHETYPES: StageArchetype[] = [
  'straight-drop',
  's-curve-switch',
  'split-air-transfer',
  'spiral-bank',
  'double-boost-canyon',
  'apex-kicker-climb',
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

export function generateNextStage(
  anchor: StageAnchor,
  stageIndex: number,
  tier: number,
  rng: SeededRng,
  forcedArchetype?: StageArchetype,
  isFinishStage = false,
): GeneratedStage {
  const clampedTier = clamp(Math.round(tier), 1, 3);
  const baseSlope = clampedTier === 1 ? 50 : clampedTier === 2 ? 52 : 53.5;
  const archetype =
    forcedArchetype ??
    (stageIndex === 1 ? 'straight-drop' : rng.pick(STAGE_ARCHETYPES));

  const pads: StagePadDef[] = [];
  const ramps: (RampDef & { stage: number })[] = [];
  const boostRings: BoostRingDef[] = [];
  const gates: StageGateDef[] = [];

  // Entry pad for stage 1 (later stages land onto the previous stage's exit pad)
  if (stageIndex === 1) {
    pads.push({
      id: `s${stageIndex}-pad-start`,
      stage: stageIndex,
      name: `Stage ${stageIndex}`,
      center: { x: anchor.x, y: anchor.y, z: anchor.z },
      size: { x: 10, y: 1.5, z: 12 },
      spawnOffset: { x: 0, y: 1.5, z: 2.5 },
      spawnYaw: 0,
      speedBoost: 16,
    });
  }

  const startZ = anchor.z - 8;
  const dirSign = rng.next() < 0.5 ? 1 : -1;
  let endX = anchor.x;
  let endY = anchor.y;
  let endZ = startZ;

  if (archetype === 'straight-drop') {
    const len = rng.range(46, 56);
    const drop = rng.range(7.5, 9.5);
    const driftX = rng.range(-3, 3);
    endX = anchor.x + driftX;
    endY = anchor.y - drop;
    endZ = startZ - len;

    ramps.push({
      id: `s${stageIndex}-r1`,
      stage: stageIndex,
      start: { x: anchor.x, y: anchor.y - 0.5, z: startZ },
      end: { x: endX, y: endY, z: endZ },
      height: 5.2,
      slopeDeg: clamp(baseSlope - 0.5, 48, 55),
    });

    boostRings.push({
      id: `s${stageIndex}-b1`,
      stage: stageIndex,
      center: { x: endX, y: endY + 0.6, z: endZ - 5 },
      forward: { x: 0, y: 0.16, z: -1 },
      radius: 3.8,
      halfThickness: 1.0,
      forwardBoost: 15,
      upBoost: 5.8,
    });

    endZ -= 16;
    endY -= 1.8;
  } else if (archetype === 's-curve-switch') {
    const len1 = 34;
    const len2 = 34;
    const midX = anchor.x + dirSign * rng.range(4.0, 6.0);
    const midY = anchor.y - 5.5;
    const midZ = startZ - len1;

    ramps.push({
      id: `s${stageIndex}-r1`,
      stage: stageIndex,
      start: { x: anchor.x + dirSign * 2.0, y: anchor.y - 0.5, z: startZ },
      end: { x: midX, y: midY, z: midZ },
      height: 4.9,
      slopeDeg: clamp(baseSlope, 48, 55),
    });

    boostRings.push({
      id: `s${stageIndex}-b1`,
      stage: stageIndex,
      center: { x: anchor.x, y: midY + 1.4, z: midZ - 3.5 },
      forward: { x: -dirSign * 0.2, y: 0.18, z: -1 },
      radius: 3.8,
      halfThickness: 1.0,
      forwardBoost: 16,
      upBoost: 6.0,
    });

    endX = anchor.x - dirSign * 2.0;
    endY = midY - 4.2;
    endZ = midZ - 7 - len2;

    ramps.push({
      id: `s${stageIndex}-r2`,
      stage: stageIndex,
      start: { x: anchor.x - dirSign * 4.5, y: midY + 1.0, z: midZ - 7 },
      end: { x: endX, y: endY, z: endZ },
      height: 4.9,
      slopeDeg: clamp(baseSlope + 0.5, 48, 55),
    });

    endZ -= 13;
    endY -= 1.5;
  } else if (archetype === 'split-air-transfer') {
    const len1 = 38;
    const midY = anchor.y - 6.0;
    const midZ = startZ - len1;

    ramps.push({
      id: `s${stageIndex}-r1`,
      stage: stageIndex,
      start: { x: anchor.x, y: anchor.y - 0.5, z: startZ },
      end: { x: anchor.x + dirSign * 2.5, y: midY, z: midZ },
      height: 5.0,
      slopeDeg: clamp(baseSlope + 0.5, 48, 55),
      side: 'both',
    });

    boostRings.push({
      id: `s${stageIndex}-b1`,
      stage: stageIndex,
      center: { x: anchor.x + dirSign * 1.5, y: midY + 1.2, z: midZ - 4.5 },
      forward: { x: 0, y: 0.22, z: -1 },
      radius: 3.9,
      halfThickness: 1.0,
      forwardBoost: 16,
      upBoost: 6.4,
    });

    endX = anchor.x;
    endY = midY - 3.0;
    endZ = midZ - 9 - 32;

    ramps.push({
      id: `s${stageIndex}-r2`,
      stage: stageIndex,
      start: { x: anchor.x - dirSign * 2.5, y: midY + 0.8, z: midZ - 9 },
      end: { x: endX, y: endY, z: endZ },
      height: 4.8,
      slopeDeg: clamp(baseSlope, 48, 55),
    });

    endZ -= 13;
    endY -= 1.6;
  } else if (archetype === 'spiral-bank') {
    const segLen = 28;
    const x1 = anchor.x + dirSign * 5.0;
    const y1 = anchor.y - 4.2;
    const z1 = startZ - segLen;

    const x2 = anchor.x + dirSign * 7.5;
    const y2 = y1 - 4.0;
    const z2 = z1 - 3 - segLen;

    ramps.push({
      id: `s${stageIndex}-r1`,
      stage: stageIndex,
      start: { x: anchor.x + dirSign * 1.5, y: anchor.y - 0.5, z: startZ },
      end: { x: x1, y: y1, z: z1 },
      height: 4.9,
      slopeDeg: clamp(baseSlope, 48, 55),
    });

    ramps.push({
      id: `s${stageIndex}-r2`,
      stage: stageIndex,
      start: { x: x1, y: y1 + 0.4, z: z1 - 3 },
      end: { x: x2, y: y2, z: z2 },
      height: 4.9,
      slopeDeg: clamp(baseSlope + 1.0, 48, 55),
    });

    boostRings.push({
      id: `s${stageIndex}-b1`,
      stage: stageIndex,
      center: { x: x2 - dirSign * 2.0, y: y2 + 1.0, z: z2 - 5 },
      forward: { x: -dirSign * 0.25, y: 0.18, z: -1 },
      radius: 3.9,
      halfThickness: 1.0,
      forwardBoost: 16,
      upBoost: 6.0,
    });

    endX = x2 - dirSign * 3.5;
    endY = y2 - 1.5;
    endZ = z2 - 16;
  } else if (archetype === 'double-boost-canyon') {
    const len1 = 36;
    const midY = anchor.y - 6.5;
    const midZ = startZ - len1;

    ramps.push({
      id: `s${stageIndex}-r1`,
      stage: stageIndex,
      start: { x: anchor.x, y: anchor.y - 0.5, z: startZ },
      end: { x: anchor.x, y: midY, z: midZ },
      height: 5.0,
      slopeDeg: clamp(baseSlope + 0.5, 48, 55),
    });

    boostRings.push({
      id: `s${stageIndex}-b1`,
      stage: stageIndex,
      center: { x: anchor.x, y: midY + 1.0, z: midZ - 5 },
      forward: { x: 0, y: 0.18, z: -1 },
      radius: 3.9,
      halfThickness: 1.0,
      forwardBoost: 16,
      upBoost: 5.8,
    });

    const len2 = 34;
    const z2Start = midZ - 11;
    endX = anchor.x + dirSign * 2.5;
    endY = midY - 4.5;
    endZ = z2Start - len2;

    ramps.push({
      id: `s${stageIndex}-r2`,
      stage: stageIndex,
      start: { x: anchor.x, y: midY + 0.6, z: z2Start },
      end: { x: endX, y: endY, z: endZ },
      height: 5.0,
      slopeDeg: clamp(baseSlope + 1.0, 48, 55),
    });

    boostRings.push({
      id: `s${stageIndex}-b2`,
      stage: stageIndex,
      center: { x: endX, y: endY + 0.9, z: endZ - 5 },
      forward: { x: 0, y: 0.2, z: -1 },
      radius: 3.9,
      halfThickness: 1.0,
      forwardBoost: 16,
      upBoost: 6.2,
    });

    endZ -= 15;
    endY -= 1.2;
  } else {
    // apex-kicker-climb
    const len1 = 38;
    const lowY = anchor.y - 7.5;
    const lowZ = startZ - len1;

    ramps.push({
      id: `s${stageIndex}-r1`,
      stage: stageIndex,
      start: { x: anchor.x, y: anchor.y - 0.5, z: startZ },
      end: { x: anchor.x, y: lowY, z: lowZ },
      height: 5.0,
      slopeDeg: clamp(baseSlope + 1.0, 48, 55),
    });

    boostRings.push({
      id: `s${stageIndex}-b1`,
      stage: stageIndex,
      center: { x: anchor.x, y: lowY + 0.8, z: lowZ - 4.5 },
      forward: { x: 0, y: 0.16, z: -1 },
      radius: 3.9,
      halfThickness: 1.0,
      forwardBoost: 17,
      upBoost: 5.5,
    });

    const kickLen = 20;
    const kickZStart = lowZ - 9;
    endX = anchor.x;
    endY = lowY + 4.8;
    endZ = kickZStart - kickLen;

    ramps.push({
      id: `s${stageIndex}-r2`,
      stage: stageIndex,
      start: { x: anchor.x, y: lowY - 0.4, z: kickZStart },
      end: { x: endX, y: endY, z: endZ },
      height: 4.6,
      slopeDeg: 51,
    });

    endZ -= 15;
    endY += 0.2;
  }

  const nextStageNum = stageIndex + 1;
  const padSize = isFinishStage ? { x: 16, y: 2.0, z: 18 } : { x: 12, y: 1.5, z: 14 };
  pads.push({
    id: isFinishStage ? 'pad-finish' : `s${nextStageNum}-pad-start`,
    stage: nextStageNum,
    name: isFinishStage ? 'Finish' : `Stage ${nextStageNum}`,
    center: { x: endX, y: endY, z: endZ },
    size: padSize,
    spawnOffset: { x: 0, y: padSize.y * 0.5 + 0.75, z: 2.5 },
    spawnYaw: 0,
    speedBoost: isFinishStage ? undefined : 18,
    isFinish: isFinishStage,
  });

  gates.push({
    id: `gate-${nextStageNum}`,
    stage: nextStageNum,
    center: { x: endX, y: endY + padSize.y * 0.5 + 3.0, z: endZ + padSize.z * 0.35 },
    width: padSize.x,
    height: 6.0,
  });

  let minY = endY - 2;
  for (const r of ramps) {
    minY = Math.min(minY, r.start.y - r.height, r.end.y - r.height);
  }

  return {
    stage: stageIndex,
    archetype,
    pads,
    ramps,
    boostRings,
    gates,
    minY,
    nextAnchor: { x: endX, y: endY, z: endZ, yaw: 0 },
  };
}
