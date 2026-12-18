import { expect, test } from '@playwright/test';
import { CHECKPOINT_CHUNK, CHUNKS, type ChunkDef } from '../../src/data/chunks';
import { OBSTACLES } from '../../src/data/obstacles';
import { PHYSICS } from '../../src/data/physics';
import { ChunkGenerator } from '../../src/sim/ChunkGenerator';
import {
  computeDoubleJumpAirtime,
  computeMaxSafeReach,
  validateChunk,
  validateChunkCatalog,
} from '../../src/sim/ChunkValidator';
import { CourseSim } from '../../src/sim/CourseSim';
import type { PlayerInput } from '../../src/sim/PlayerSim';

const DT = 1 / PHYSICS.fixedHz;
const IDLE: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: false, slamDown: false };
const JUMP_PRESS: PlayerInput = { jumpDown: true, jumpUp: false, jumpHeld: true, slamDown: false };
const SLAM_PRESS: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: false, slamDown: true };

test('ChunkValidator uses exact ~1.034 s double-jump airtime (~6.20 u max gap) and passes catalog', () => {
  const airtime = computeDoubleJumpAirtime(0);
  expect(airtime).not.toBeNull();
  expect(airtime!).toBeCloseTo(1.034, 2);

  const maxGap = computeMaxSafeReach(0, PHYSICS.runSpeedMin);
  expect(maxGap).not.toBeNull();
  expect(maxGap!).toBeCloseTo(6.204, 2);

  const result = validateChunkCatalog(CHUNKS, CHECKPOINT_CHUNK);
  expect(result.errors).toEqual([]);
  expect(result.valid).toBe(true);
});

test('ChunkValidator rejects impossible gaps, narrow pads, and fast horizontal movers', () => {
  const badGap: ChunkDef = {
    id: 'bad-gap',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [
      { x: 0, y: 0, w: 3, h: 3, kind: 'solid' },
      { x: 10, y: 0, w: 6, h: 3, kind: 'solid' }, // 7.0 u gap > ~6.20 u
    ],
    movingPlatforms: [],
    obstacles: [],
  };
  expect(validateChunk(badGap).some((e) => e.includes('exceeds 75% reach'))).toBe(true);

  const narrowPad: ChunkDef = {
    id: 'narrow-pad',
    width: 14,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [
      { x: 0, y: 0, w: 3, h: 3, kind: 'solid' },
      { x: 5, y: 0, w: 1.5, h: 3, kind: 'solid' }, // < 2.2 u
      { x: 8, y: 0, w: 6, h: 3, kind: 'solid' },
    ],
    movingPlatforms: [],
    obstacles: [],
  };
  expect(validateChunk(narrowPad).some((e) => e.includes('minLandingPadWidth'))).toBe(true);

  const fastMover: ChunkDef = {
    id: 'fast-mover',
    width: 16,
    difficulty: 3,
    entryY: 0,
    exitY: 0,
    platforms: [
      { x: 0, y: 0, w: 4, h: 3, kind: 'solid' },
      { x: 12, y: 0, w: 4, h: 3, kind: 'solid' },
    ],
    movingPlatforms: [
      { x: 7, y: 0, w: 3, h: 0.4, axis: 'x', amplitude: 2, periodSec: 2, phase: 0 }, // 2*pi > 3.0
    ],
    obstacles: [],
  };
  expect(validateChunk(fastMover).some((e) => e.includes('peak horizontal speed'))).toBe(true);
});

test('ChunkGenerator enforces safe breathers after hard chunks and ~320 u checkpoints', () => {
  const gen = new ChunkGenerator(777);
  let prevDifficulty = 1;
  let checkpoints = 0;

  for (let i = 0; i < 80; i += 1) {
    const placement = gen.nextChunk();
    if (prevDifficulty >= 4 && !placement.def.hasCheckpoint) {
      expect(placement.def.difficulty).toBeLessThanOrEqual(2);
    }
    if (placement.def.hasCheckpoint) checkpoints += 1;
    prevDifficulty = placement.def.difficulty;
  }

  expect(checkpoints).toBeGreaterThanOrEqual(3);
});

test('CourseSim swept Slam never tunnels through thin platforms or crumbling tiles', () => {
  const thinChunk: ChunkDef = {
    id: 'thin-test',
    width: 20,
    difficulty: 1,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [{ x: 0, y: 0, w: 20, h: 0.2, kind: 'crumble' }],
    movingPlatforms: [],
    obstacles: [],
  };

  const sim = new CourseSim({
    seed: 1,
    catalog: [thinChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });

  sim.player.snapPosition(3, 4);
  sim.player.grounded = false;
  sim.step(DT, SLAM_PRESS);
  expect(sim.player.slamming).toBe(true);

  let landed = false;
  for (let i = 0; i < 60; i += 1) {
    const res = sim.step(DT, IDLE);
    expect(res.died).toBe(false);
    if (sim.player.grounded) {
      landed = true;
      break;
    }
  }
  expect(landed).toBe(true);
  expect(sim.player.y).toBeCloseTo(sim.player.halfHeight, 5);
  expect(sim.player.justSlammed).toBe(true);

  // Crumble telegraph -> drop.
  for (let i = 0; i < Math.ceil(OBSTACLES.crumble.telegraphSec * PHYSICS.fixedHz) + 5; i += 1) {
    sim.step(DT, IDLE);
  }
  expect(sim.player.grounded).toBe(false);
});

test('CourseSim moving platform carry preserves smooth prevX/prevY, clamps ceilings, and handles spring/boost', () => {
  const moverChunk: ChunkDef = {
    id: 'mover-test',
    width: 20,
    difficulty: 1,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [
      { x: 0, y: 0, w: 4, h: 3, kind: 'solid' },
      { x: 10, y: 0, w: 10, h: 3, kind: 'solid' },
      { x: 11, y: 2.2, w: 6, h: 0.4, kind: 'solid', optional: true },
    ],
    movingPlatforms: [
      { x: 5, y: 0, w: 4, h: 0.4, axis: 'x', amplitude: 1, periodSec: 3, phase: 0 },
    ],
    obstacles: [
      { kind: 'springboard', x: 12, platformIndex: 1 },
      { kind: 'boost', x: 16, platformIndex: 1 },
    ],
  };

  const sim = new CourseSim({
    seed: 2,
    catalog: [moverChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });

  // Place player on moving platform.
  sim.player.snapPosition(6, sim.player.halfHeight);
  sim.player.grounded = true;
  sim.step(DT, IDLE);
  const beforeCarryX = sim.player.x;
  sim.step(DT, IDLE);
  // prevX equals pre-step X (smooth interpolation with no jump).
  expect(sim.player.prevX).toBeCloseTo(beforeCarryX, 6);

  // Underside ceiling bonk under optional platform at y=2.2, bottom=1.8.
  sim.player.snapPosition(13, 1.3);
  sim.player.grounded = false;
  sim.player.vy = 10;
  sim.step(DT, IDLE);
  expect(sim.player.y).toBeLessThanOrEqual(1.8 - sim.player.halfHeight + 1e-4);
  expect(sim.player.vy).toBeLessThanOrEqual(0);

  // Swept springboard with Slam super-bounce resets airJumpsLeft = 1.
  sim.player.snapPosition(12, 0.9);
  sim.player.grounded = false;
  sim.player.airJumpsLeft = 0;
  sim.player.vy = PHYSICS.slamVelocity;
  sim.player.slamming = true;
  sim.step(DT, IDLE);
  expect(sim.player.vy).toBeGreaterThanOrEqual(OBSTACLES.springboard.slamSuperVy - 1);
  expect(sim.player.airJumpsLeft).toBe(1);
  expect(sim.player.slamming).toBe(false);

  // Boost pad feeds decaying boostVx.
  sim.player.snapPosition(16, sim.player.halfHeight);
  sim.player.grounded = true;
  sim.player.vy = 0;
  sim.step(DT, IDLE);
  expect(sim.player.boostVx).toBeGreaterThan(5);
});

test('CourseSim lip forgiveness steps up <=0.14u and wall hit kills >0.14u', () => {
  const wallChunk: ChunkDef = {
    id: 'wall-test',
    width: 20,
    difficulty: 1,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [
      { x: 0, y: 0, w: 6, h: 3, kind: 'solid' },
      { x: 6, y: 0.12, w: 4, h: 3, kind: 'solid' },
      { x: 10, y: 1.5, w: 10, h: 3, kind: 'solid' },
    ],
    movingPlatforms: [],
    obstacles: [],
  };

  const sim = new CourseSim({
    seed: 3,
    catalog: [wallChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });

  // Cross x=6 with 0.12 u lip <= 0.14 u -> steps up.
  sim.player.snapPosition(5.55, sim.player.halfHeight);
  const step1 = sim.step(DT, IDLE);
  expect(step1.died).toBe(false);
  expect(sim.player.y).toBeCloseTo(0.12 + sim.player.halfHeight, 4);

  // Cross x=10 with 1.38 u wall -> dies before checkpoint.
  sim.player.snapPosition(9.55, 0.12 + sim.player.halfHeight);
  const step2 = sim.step(DT, IDLE);
  expect(step2.died).toBe(true);
  expect(step2.deathReason).toBe('wall');
});

test('Checkpoint Second-Wind deterministically rebuilds window 250+ u later and second death ends run', () => {
  let respawnHookCount = 0;
  const sim = new CourseSim({
    seed: 9001,
    onCheckpointRespawn: () => {
      respawnHookCount += 1;
    },
  });

  // Advance until first checkpoint is claimed.
  let guard = 0;
  while (!sim.getHasSecondWindCharge() && guard < 2000) {
    const cp = sim.activeChunks.find((c) => c.hasCheckpoint && !c.checkpointClaimed);
    if (cp) {
      sim.player.snapPosition(cp.checkpointFlagX + 0.1, cp.checkpointFlagY + sim.player.halfHeight);
    } else {
      const last = sim.activeChunks[sim.activeChunks.length - 1];
      sim.player.snapPosition(last.startX + 2, (last.def?.entryY ?? 0) + sim.player.halfHeight);
    }
    sim.step(DT, IDLE);
    guard += 1;
  }
  expect(sim.getHasSecondWindCharge()).toBe(true);
  const cpSnap = sim.getCheckpointSnapshot()!;
  expect(cpSnap).not.toBeNull();

  // Advance 260+ units past the checkpoint so earlier chunks are recycled.
  const targetX = cpSnap.flagX + 260;
  while (sim.player.x < targetX) {
    const last = sim.activeChunks[sim.activeChunks.length - 1];
    sim.player.snapPosition(last.startX + 2, (last.def?.entryY ?? 0) + sim.player.halfHeight);
    sim.step(DT, IDLE);
  }
  expect(sim.activeChunks[0].startX).toBeGreaterThan(cpSnap.chunkStartX + 100);

  // Trigger first death -> Second-Wind respawn!
  sim.player.y = PHYSICS.pitFallY - 1;
  const firstDeath = sim.step(DT, IDLE);
  expect(firstDeath.died).toBe(false);
  expect(firstDeath.secondWindTriggered).toBe(true);
  expect(respawnHookCount).toBe(1);
  expect(sim.getHasSecondWindCharge()).toBe(false);
  expect(sim.player.x).toBeCloseTo(cpSnap.flagX, 4);
  expect(sim.player.prevX).toBeCloseTo(sim.player.x, 6);
  expect(sim.player.vy).toBe(0);
  expect(sim.player.boostVx).toBe(0);

  // Second death before next checkpoint -> run over!
  sim.player.y = PHYSICS.pitFallY - 1;
  const secondDeath = sim.step(DT, IDLE);
  expect(secondDeath.died).toBe(true);
  expect(secondDeath.deathReason).toBe('pit');
});

test('Multi-thousand-unit headless soak across 5 seeds runs cleanly with flat pool usage', () => {
  const seeds = [101, 2026, 4242, 9999, 314159];
  for (const seed of seeds) {
    const sim = new CourseSim({ seed });
    for (let step = 0; step < 3000; step += 1) {
      const last = sim.activeChunks[sim.activeChunks.length - 1];
      sim.player.snapPosition(last.startX + 1, (last.def?.entryY ?? 0) + sim.player.halfHeight);
      sim.step(DT, step % 90 === 0 ? JUMP_PRESS : IDLE);
      if (!Number.isFinite(sim.player.x) || !Number.isFinite(sim.player.y)) {
        throw new Error(`Non-finite player position on seed ${seed} step ${step}`);
      }
      if (sim.chunkPool.activeCount > sim.chunkPool.capacity) {
        throw new Error(`Pool overflow on seed ${seed} step ${step}`);
      }
    }
    expect(sim.player.x).toBeGreaterThan(2000);
    expect(sim.chunkPool.activeCount).toBeLessThanOrEqual(sim.chunkPool.capacity);
  }
});
