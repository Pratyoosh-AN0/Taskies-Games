import { expect, test } from '@playwright/test';
import { SafeStorage } from '@shell/headless';
import { CHECKPOINT_CHUNK, CHUNKS, type ChunkDef } from '../../src/data/chunks';
import { PHYSICS } from '../../src/data/physics';
import { validateChunk, validateChunkCatalog } from '../../src/sim/ChunkValidator';
import { CourseSim } from '../../src/sim/CourseSim';
import { dailySeedForDate } from '../../src/sim/DailySeed';
import { GhostRecorder } from '../../src/sim/GhostRecorder';
import type { PlayerInput } from '../../src/sim/PlayerSim';

const DT = 1 / PHYSICS.fixedHz;
const IDLE: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: false, slamDown: false };
const JUMP_PRESS: PlayerInput = { jumpDown: true, jumpUp: false, jumpHeld: true, slamDown: false };
const JUMP_HOLD: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: true, slamDown: false };

test('Phase 3 catalog passes validator and rejects swinging-cursor blocking ground run', () => {
  const result = validateChunkCatalog(CHUNKS, CHECKPOINT_CHUNK);
  expect(result.errors).toEqual([]);
  expect(result.valid).toBe(true);

  const badRoller: ChunkDef = {
    id: 'bad-roller',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [{ x: 0, y: 0, w: 16, h: 3, kind: 'solid' }],
    movingPlatforms: [],
    obstacles: [],
    rollingProps: [{ platformIndex: 0, minX: -1, maxX: 17, startX: 4, dir: 1 }],
  };
  expect(validateChunk(badRoller).some((e) => e.includes('outside host'))).toBe(true);
});

test('Seesaw torque tilts under player weight and tip-launches on jump', () => {
  const seesawChunk: ChunkDef = {
    id: 'seesaw-unit',
    width: 18,
    difficulty: 2,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [
      { x: 0, y: 0, w: 4, h: 3, kind: 'solid' },
      { x: 13, y: 0, w: 5, h: 3, kind: 'solid' },
    ],
    movingPlatforms: [],
    obstacles: [],
    seesaws: [{ x: 8.5, y: 0.2, w: 6 }],
  };

  const sim = new CourseSim({
    seed: 10,
    catalog: [seesawChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });

  // Stand on right half of seesaw (x > pivotX = 8.5) -> right end tips down (negative angle).
  sim.player.snapPosition(10.0, 0.2 + sim.player.halfHeight);
  sim.player.grounded = true;
  for (let i = 0; i < 10; i += 1) {
    sim.step(DT, IDLE);
  }
  const sw = sim.activeChunks[0].seesaws[0];
  expect(sw.angle).toBeLessThan(-0.02);

  // Stand on left half with upward angular velocity -> tip launch adds vy on jump.
  sw.angle = -0.1;
  sw.angularVel = -0.5; // left end rising (negative angularVel * negative lever > 0)
  sim.player.snapPosition(7.0, 0.2 + (7.0 - 8.5) * Math.tan(sw.angle) + sim.player.halfHeight);
  sim.player.grounded = true;
  sim.step(DT, JUMP_PRESS);
  expect(sim.player.vy).toBeGreaterThan(PHYSICS.jumpVelocity);
});

test('Rolling prop bounces non-lethally and preserves airJumpsLeft = 1', () => {
  const propChunk: ChunkDef = {
    id: 'prop-unit',
    width: 16,
    difficulty: 2,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [{ x: 0, y: 0, w: 16, h: 3, kind: 'solid' }],
    movingPlatforms: [],
    obstacles: [],
    rollingProps: [{ platformIndex: 0, minX: 4, maxX: 12, startX: 8, dir: -1 }],
  };

  const sim = new CourseSim({
    seed: 11,
    catalog: [propChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });

  const rp = sim.activeChunks[0].rollingProps[0];
  sim.player.snapPosition(rp.x - 0.1, sim.player.halfHeight);
  sim.player.airJumpsLeft = 0;
  const res = sim.step(DT, IDLE);
  expect(res.died).toBe(false);
  expect(sim.player.vy).toBeGreaterThan(5);
  expect(sim.player.airJumpsLeft).toBe(1);
});

test('0.8x hazard hitbox, Near-Miss 1x->5x deduplication, and Overdrive hazard smash', () => {
  const hzChunk: ChunkDef = {
    id: 'hz-unit',
    width: 20,
    difficulty: 3,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [{ x: 0, y: 0, w: 20, h: 3, kind: 'solid' }],
    movingPlatforms: [],
    obstacles: [],
    hazards: [{ kind: 'error-popup', x: 8, y: 0 }],
    checkmarks: [
      { x: 2, y: 0.7 },
      { x: 3, y: 0.7 },
      { x: 4, y: 0.7 },
    ],
  };

  // Near-miss grazing above 0.8x hitbox increments flowMultiplier once.
  const sim = new CourseSim({
    seed: 12,
    catalog: [hzChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });
  // Hazard visual top = 1.1, shrunk top = 0.55 + 0.44 = 0.99.
  // Place player bottom at 1.05 (inside nearMissMargin 0.55, outside 0.8x hitbox).
  sim.player.snapPosition(7.3, 1.05 + sim.player.halfHeight);
  sim.player.grounded = false;
  let nearMisses = 0;
  for (let i = 0; i < 15; i += 1) {
    sim.player.y = 1.05 + sim.player.halfHeight;
    sim.player.vy = 0;
    const res = sim.step(DT, IDLE);
    expect(res.died).toBe(false);
    if (res.nearMissTriggered) nearMisses += 1;
  }
  expect(nearMisses).toBe(1);
  expect(sim.getFlowMultiplier()).toBe(2);

  // Overdrive auto-activates at 100% and smashes error-popup instead of dying.
  const simOd = new CourseSim({
    seed: 13,
    catalog: [hzChunk],
    checkpointChunk: CHECKPOINT_CHUNK,
    validateCatalog: false,
  });
  // Collect 3 checkmarks (24) + grant extra charge via near-misses -> trigger Overdrive via 13 marks.
  for (let i = 0; i < 13; i += 1) {
    simOd.activeChunks[0].checkmarks[0].collected = false;
    simOd.player.snapPosition(2, 0.7);
    simOd.step(DT, IDLE);
  }
  expect(simOd.isOverdriveActive()).toBe(true);
  simOd.player.snapPosition(7.8, simOd.player.halfHeight);
  const smashRes = simOd.step(DT, IDLE);
  expect(smashRes.died).toBe(false);
  expect(smashRes.smashedHazard).toBe(true);
});

test('DailySeed is deterministic per UTC date and GhostRecorder replays only matching seed', () => {
  const a = dailySeedForDate(new Date('2026-12-17T01:00:00Z'));
  const b = dailySeedForDate(new Date('2026-12-17T23:59:59Z'));
  const c = dailySeedForDate(new Date('2026-12-18T00:00:00Z'));
  expect(a.seed).toBe(b.seed);
  expect(a.dateKey).toBe('2026-12-17');
  expect(c.seed).not.toBe(a.seed);

  const storage = new SafeStorage(null);
  const ghost = new GhostRecorder(storage);
  ghost.startRun(555);
  for (let t = 0; t <= 20; t += 1) {
    ghost.recordTick(t, t * 0.2, 0.4 + (t % 8) * 0.1);
  }
  expect(ghost.finishRun(40)).toBe(true);

  ghost.startRun(555);
  expect(ghost.hasPlayback()).toBe(true);
  const sample = ghost.samplePlayback(4, 0.5);
  expect(sample.visible).toBe(true);

  ghost.startRun(999);
  expect(ghost.hasPlayback()).toBe(false);
});

test('Bot soak across seeds: new-player bot >= 300 u, skilled bot >= 1000 u', () => {
  function runBot(seed: number, reactionDelayTicks: number, maxTicks: number): number {
    const sim = new CourseSim({ seed });
    let pendingJumpAt = -1;
    let holdTicks = 0;

    for (let tick = 0; tick < maxTicks; tick += 1) {
      const px = sim.player.x;
      const py = sim.player.y - sim.player.halfHeight;

      // Look ahead for gaps, step-up walls, rolling props, or ground hazards.
      let threatAhead = false;
      let cursorOverhead = false;
      const vx = sim.player.vx;
      for (let c = 0; c < sim.activeChunks.length; c += 1) {
        const chunk = sim.activeChunks[c];
        for (let h = 0; h < chunk.hazardCount; h += 1) {
          const hz = chunk.hazards[h];
          if (!hz.active) continue;
          if (hz.kind === 'swinging-cursor') {
            if (hz.centerX - px > -0.3 && hz.centerX - px < Math.max(2.5, vx * 0.2)) {
              cursorOverhead = true;
            }
            continue;
          }
          const dx = hz.centerX - px;
          if (dx > 0.1 && dx < Math.max(2.8, vx * 0.22) && py < hz.centerY + hz.halfH + 0.4) {
            threatAhead = true;
          }
        }
        for (let swIdx = 0; swIdx < chunk.seesawCount; swIdx += 1) {
          const sw = chunk.seesaws[swIdx];
          if (!sw.active) continue;
          const swRight = sw.pivotX + sw.w / 2;
          if (px >= sw.pivotX - sw.w / 2 && px <= swRight && swRight - px < Math.max(1.6, vx * 0.14)) {
            threatAhead = true;
          }
        }
        for (let r = 0; r < chunk.rollingPropCount; r += 1) {
          const rp = chunk.rollingProps[r];
          if (!rp.active) continue;
          const dx = rp.x - px;
          if (dx > 0.4 && dx < Math.max(2.4, vx * 0.2) && py < rp.y + rp.radius + 0.2) {
            threatAhead = true;
          }
        }
        for (let s = 0; s < chunk.surfaceCount; s += 1) {
          const surf = chunk.surfaces[s];
          if (!surf.active || surf.optional || surf.crumbleState === 'falling') continue;
          // Step-up wall ahead?
          const wallDist = surf.currLeft - px;
          const wallLookahead = sim.player.grounded ? Math.max(2.6, vx * 0.22) : Math.max(3.6, vx * 0.28);
          if (wallDist > 0.3 && wallDist < wallLookahead && surf.currTop > py + PHYSICS.lipForgiveness) {
            if (sim.player.grounded || sim.player.vy < 4) {
              threatAhead = true;
            }
          }
          // Standing on a crumbling tile or approaching a gap edge?
          if (px >= surf.currLeft && px <= surf.currLeft + surf.w && Math.abs(py - surf.currTop) < 0.2) {
            if (surf.kind === 'crumble') threatAhead = true;
            const distToEdge = surf.currLeft + surf.w - px;
            const edgeDist = reactionDelayTicks === 0 ? Math.max(2.1, vx * 0.18) : Math.max(1.8, vx * 0.16);
            if (distToEdge < edgeDist) {
              const continued = sim.activeChunks.some((oc) =>
                oc.surfaces.some(
                  (other) =>
                    other.active &&
                    !other.optional &&
                    other.currLeft <= surf.currLeft + surf.w + 0.2 &&
                    other.currLeft + other.w > surf.currLeft + surf.w + 0.2 &&
                    other.currTop <= surf.currTop + PHYSICS.lipForgiveness,
                ),
              );
              if (!continued) threatAhead = true;
            }
          }
        }
      }

      // If airborne and falling with no floor beneath, spend air jump.
      const supportY = sim.getSupportYUnderPlayer();
      if (!sim.player.grounded && sim.player.vy < -1.5 && supportY === null && sim.player.airJumpsLeft > 0) {
        threatAhead = true;
      }

      if (
        threatAhead &&
        !(cursorOverhead && sim.player.grounded) &&
        pendingJumpAt < 0 &&
        (sim.player.grounded || (sim.player.airJumpsLeft > 0 && sim.player.vy < 2.0))
      ) {
        pendingJumpAt = tick + reactionDelayTicks;
      }

      let input: PlayerInput = IDLE;
      if (pendingJumpAt === tick) {
        input = JUMP_PRESS;
        pendingJumpAt = -1;
        holdTicks = reactionDelayTicks > 0 ? 12 : 18;
      } else if (holdTicks > 0) {
        input = JUMP_HOLD;
        holdTicks -= 1;
      }

      const res = sim.step(DT, input);
      if (res.died) break;
    }
    return sim.player.x;
  }

  // Skilled bot (0 reaction delay) reaches >= 1000 u across seeds.
  for (const seed of [1337, 2026]) {
    expect(runBot(seed, 0, 9000)).toBeGreaterThanOrEqual(1000);
  }

  // New-player bot (with 4-tick / 67 ms reaction delay) reaches >= 300 u on gentle early curve.
  expect(runBot(1337, 4, 4000)).toBeGreaterThanOrEqual(300);
});
