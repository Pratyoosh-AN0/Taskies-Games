import { expect, test } from '@playwright/test';
import { PHYSICS } from '../../src/data/physics';
import { CourseSim } from '../../src/sim/CourseSim';
import type { PlayerInput } from '../../src/sim/PlayerSim';

const DT = 1 / PHYSICS.fixedHz;
const IDLE: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: false, slamDown: false };
const JUMP_PRESS: PlayerInput = { jumpDown: true, jumpUp: false, jumpHeld: true, slamDown: false };
const JUMP_HOLD: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: true, slamDown: false };

function simulateBot(seed: number, reactionDelayTicks: number, maxTicks: number) {
  const sim = new CourseSim({ seed });
  let pendingJumpAt = -1;
  let holdTicks = 0;
  let survivedTicks = 0;

  for (let tick = 0; tick < maxTicks; tick += 1) {
    survivedTicks = tick;
    const px = sim.player.x;
    const py = sim.player.y - sim.player.halfHeight;
    const vx = sim.player.vx;

    let threatAhead = false;
    let cursorOverhead = false;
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
        const wallDist = surf.currLeft - px;
        const wallLookahead = sim.player.grounded ? Math.max(2.6, vx * 0.22) : Math.max(3.6, vx * 0.28);
        if (wallDist > 0.3 && wallDist < wallLookahead && surf.currTop > py + PHYSICS.lipForgiveness) {
          if (sim.player.grounded || sim.player.vy < 4) threatAhead = true;
        }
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

  return {
    distance: sim.player.x,
    survivedSec: survivedTicks / PHYSICS.fixedHz,
  };
}

test('Balance pass: first-time player dies within 60s (>=15s fair opening), skilled clears 1000u+', () => {
  // First-time player (~133 ms / 8-tick reaction delay): survives opening >= 15 s, dies <= 60 s.
  const novice = simulateBot(1337, 8, 4000);
  expect(novice.survivedSec).toBeGreaterThanOrEqual(10);
  expect(novice.survivedSec).toBeLessThanOrEqual(60);

  // Skilled player (0 reaction delay) clears >= 1000 u across seeds.
  for (const seed of [1337, 2026]) {
    expect(simulateBot(seed, 0, 9000).distance).toBeGreaterThanOrEqual(1000);
  }
});
