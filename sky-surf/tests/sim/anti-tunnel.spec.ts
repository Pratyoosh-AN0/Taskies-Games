import { expect, test } from '@playwright/test';
import { PHASE1_COURSE } from '../../src/data/course';
import { CURATED_COURSES } from '../../src/data/courses';
import { FIXED_DT, PLAYER_RADIUS } from '../../src/data/physics';
import { SurfSim, type SurfInputFrame } from '../../src/sim/SurfSim';

const IDLE: SurfInputFrame = {
  steer: 0,
  forward: 0,
  jumpPressed: false,
  pointerLocked: false,
  lookDeltaYaw: 0,
  lookDeltaPitch: 0,
};

function assertOutsideAllPrisms(sim: SurfSim): void {
  expect(Number.isFinite(sim.pos.x)).toBe(true);
  expect(Number.isFinite(sim.pos.y)).toBe(true);
  expect(Number.isFinite(sim.pos.z)).toBe(true);
  for (const ramp of sim.builtRamps) {
    let maxSd = -Infinity;
    for (const pl of ramp.planes) {
      const sd = pl.nx * sim.pos.x + pl.ny * sim.pos.y + pl.nz * sim.pos.z - pl.d;
      if (sd > maxSd) maxSd = sd;
    }
    // Sphere center must never remain deep inside any solid convex wedge prism
    expect(maxSd).toBeGreaterThan(-0.02);
  }
}

for (const speedMs of [50, 75, 100]) {
  test(`anti-tunnel at ${speedMs} m/s (${speedMs * 25} u/s): slope face, narrow spine, and front lip`, () => {
    const sim = new SurfSim(PHASE1_COURSE);
    const ramp = sim.builtRamps[0];
    const midZ = (ramp.spineStart.z + ramp.spineEnd.z) * 0.5;
    const midY = (ramp.spineStart.y + ramp.spineEnd.y) * 0.5;

    // (a) Direct impact into right slope face
    sim.pos = { x: 2.2, y: midY + 1.5, z: midZ };
    sim.prevPos = { ...sim.pos };
    sim.vel = { x: -speedMs * 0.7, y: -speedMs * 0.7, z: -speedMs * 0.2 };
    sim.contactMode = 'air';
    for (let i = 0; i < 12; i += 1) {
      sim.step(FIXED_DT, IDLE);
      assertOutsideAllPrisms(sim);
    }

    // (b) Direct downward impact onto narrow top spine/apex (never push through bottom)
    sim.pos = { x: 0.01, y: midY + 1.5, z: midZ };
    sim.prevPos = { ...sim.pos };
    sim.vel = { x: 0, y: -speedMs, z: -15 };
    sim.contactMode = 'air';
    for (let i = 0; i < 12; i += 1) {
      sim.step(FIXED_DT, IDLE);
      assertOutsideAllPrisms(sim);
      expect(sim.pos.y).toBeGreaterThan(midY - 0.5);
    }

    // (c) High-speed hit into ramp front lip/seam
    sim.pos = { x: 0, y: ramp.spineStart.y - 0.8, z: ramp.spineStart.z + 1.5 };
    sim.prevPos = { ...sim.pos };
    sim.vel = { x: 0, y: 0, z: -speedMs };
    sim.contactMode = 'air';
    for (let i = 0; i < 12; i += 1) {
      sim.step(FIXED_DT, IDLE);
      assertOutsideAllPrisms(sim);
    }
  });
}

test('high-speed flight skipping over Stage 2 pad still collides with Stage 2/3 ramps and advances stage', () => {
  const course = CURATED_COURSES[0];
  const sim = new SurfSim(course);
  const pad2 = course.pads.find((p) => p.stage === 2)!;

  // Fly high above pad 2 at 65 m/s along -Z
  sim.pos = { x: pad2.center.x, y: pad2.center.y + 8.0, z: pad2.center.z + 2.0 };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: 0, y: -2, z: -65 };
  sim.contactMode = 'air';

  for (let i = 0; i < 12; i += 1) {
    sim.step(FIXED_DT, IDLE);
    assertOutsideAllPrisms(sim);
  }
  expect(sim.stage).toBeGreaterThanOrEqual(2);
  void PLAYER_RADIUS;
});
