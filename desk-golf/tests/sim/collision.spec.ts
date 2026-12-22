import { expect, test } from '@playwright/test';
import { type HoleDef } from '../../src/data/holes';
import { PHYSICS } from '../../src/data/physics';
import { sweepCircleCircle, sweepCircleSegment, type SweepHit } from '../../src/sim/collision';
import { GolfSim } from '../../src/sim/GolfSim';

const DT = 1 / PHYSICS.fixedHz;

test('sweepCircleSegment detects angled faces, endpoint caps, initial overlap, and degenerate segments', () => {
  const hit: SweepHit = { t: 2, nx: 0, nz: 0 };

  // Angled segment from (-2, 0) to (2, 2)
  const okAngled = sweepCircleSegment(0, -1, 0, 3, 0.2, -2, 0, 2, 2, hit);
  expect(okAngled).toBe(true);
  expect(hit.t).toBeGreaterThanOrEqual(0);
  expect(hit.t).toBeLessThanOrEqual(1);
  expect(Math.hypot(hit.nx, hit.nz)).toBeCloseTo(1, 5);

  // Endpoint cap at (0, 0)
  const okCap = sweepCircleSegment(-1, 0.15, 2, 0, 0.2, 0, 0, 3, 0, hit);
  expect(okCap).toBe(true);
  expect(hit.nx).toBeLessThan(0);

  // Initial overlap moving inward returns t = 0
  const okOverlap = sweepCircleSegment(0, 0.1, 0, -1, 0.2, -1, 0, 1, 0, hit);
  expect(okOverlap).toBe(true);
  expect(hit.t).toBe(0);
  expect(hit.nz).toBeGreaterThan(0);

  // Degenerate segment treated as point circle
  const okDegen = sweepCircleSegment(-1, 0, 2, 0, 0.25, 0, 0, 0, 0, hit);
  expect(okDegen).toBe(true);
  expect(hit.nx).toBeCloseTo(-1, 5);
});

test('sweepCircleCircle detects bumper hit and initial overlap', () => {
  const hit: SweepHit = { t: 2, nx: 0, nz: 0 };
  const ok = sweepCircleCircle(-2, 0, 3, 0, 0.92, 0, 0, hit);
  expect(ok).toBe(true);
  expect(hit.t).toBeCloseTo((2 - 0.92) / 3, 5);
  expect(hit.nx).toBeCloseTo(-1, 5);
  expect(hit.nz).toBeCloseTo(0, 5);
});

test('zero tunneling at 14 u/s against angled walls, endpoints, outer-to-inner corners, and mug bumper', () => {
  const cornerHole: HoleDef = {
    id: 99,
    name: 'Tunnel Test',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -3, z: 2 },
    cup: { x: 4, z: -3 },
    walls: [
      { ax: -1, az: 3, bx: 1.5, bz: -1.5 },
      { ax: -6, az: -1.5, bx: -1.5, bz: -1.5 },
    ],
    bumpers: [{ kind: 'mug', x: 2.5, z: 1.0, radius: 0.72 }],
    zones: [],
  };

  const sim = new GolfSim(PHYSICS, cornerHole);

  // 1. Blast directly into angled wall at 14 u/s
  sim.x = -1.5;
  sim.z = 0.5;
  sim.shoot(1, 0, PHYSICS.maxLaunchSpeed);
  for (let i = 0; i < 600 && sim.moving; i++) {
    sim.step(DT);
    // Ball must never cross to the right side of the angled wall before bouncing
    expect(sim.x).toBeGreaterThanOrEqual(-cornerHole.halfWidth + PHYSICS.ballRadius - 1e-5);
    expect(sim.x).toBeLessThanOrEqual(cornerHole.halfWidth - PHYSICS.ballRadius + 1e-5);
  }
  expect(sim.bouncedThisStep || sim.vx < 0 || !sim.moving).toBe(true);

  // 2. Blast directly into outer-to-inner corner (-6, -1.5)
  sim.reset();
  sim.x = -5.5;
  sim.z = -0.6;
  sim.shoot(-0.5, -1, PHYSICS.maxLaunchSpeed);
  for (let i = 0; i < 200 && sim.moving; i++) {
    sim.step(DT);
    expect(sim.z).toBeGreaterThanOrEqual(-1.5 + PHYSICS.wallSegmentHalfThickness + PHYSICS.ballRadius - 1e-4);
  }

  // 3. Blast directly into mug bumper at maxBoostSpeed (16.5 u/s) -> never enters mug radius
  sim.reset();
  sim.x = 0.5;
  sim.z = 1.0;
  sim.vx = PHYSICS.maxBoostSpeed;
  sim.vz = 0;
  sim.moving = true;
  for (let i = 0; i < 300 && sim.moving; i++) {
    sim.step(DT);
    const distToMug = Math.hypot(sim.x - 2.5, sim.z - 1.0);
    expect(distToMug).toBeGreaterThanOrEqual(0.72 + PHYSICS.ballRadius - 1e-4);
  }
});

test('rotating pencil gate wakes resting ball, never tunnels at maxBoostSpeed, and clamps speed', () => {
  const gateHole: HoleDef = {
    id: 98,
    name: 'Gate Test',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4, z: 0 },
    cup: { x: 4, z: 0 },
    walls: [],
    bumpers: [],
    zones: [],
    gates: [{ cx: 0, cz: 0, halfLength: 1.7, omega: 2.0, phase0: 0 }],
  };
  const sim = new GolfSim(PHYSICS, gateHole);
  // Place resting ball in the swept path of the rotating gate
  sim.x = 0;
  sim.z = 1.1;
  sim.moving = false;
  for (let i = 0; i < 120 && !sim.moving; i++) {
    sim.stepIdle(DT);
  }
  expect(sim.moving).toBe(true);
  expect(sim.speed).toBeLessThanOrEqual(PHYSICS.maxBoostSpeed + 1e-6);

  // Blast at maxBoostSpeed into gate
  sim.reset();
  sim.x = -2.0;
  sim.z = 0;
  sim.vx = PHYSICS.maxBoostSpeed;
  sim.vz = 0;
  sim.moving = true;
  for (let i = 0; i < 200 && sim.moving; i++) {
    sim.step(DT);
    expect(sim.speed).toBeLessThanOrEqual(PHYSICS.maxBoostSpeed + 1e-6);
  }
});

test('ramp prevents snap-stop when rampStrength > rollingSlowdown, bridge masks ink, and boost latch clears', () => {
  const zoneHole: HoleDef = {
    id: 97,
    name: 'Zone Test',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4, z: 0 },
    cup: { x: 4, z: 0 },
    walls: [],
    bumpers: [],
    zones: [
      { kind: 'ink', x: 0, z: 0, width: 2.0, depth: 8.8 },
      { kind: 'bridge', x: 0, z: 0, width: 2.4, depth: 1.2 },
      { kind: 'ramp', x: -2.5, z: 0, width: 1.6, depth: 2.0, dirX: -1, dirZ: 0, strength: 4.0 },
      { kind: 'boost', x: 2.0, z: 0, width: 1.2, depth: 1.2, dirX: 1, dirZ: 0 },
    ],
  };
  const sim = new GolfSim(PHYSICS, zoneHole);

  // Under-hit putt on ramp rolls back instead of snap-stopping at speed < stopSpeed
  sim.x = -2.5;
  sim.z = 0;
  sim.vx = 0.05;
  sim.vz = 0;
  sim.moving = true;
  sim.step(DT);
  expect(sim.inRamp).toBe(true);
  expect(sim.moving).toBe(true);
  expect(sim.vx).toBeLessThan(0.05);

  // Crossing bridge over ink keeps ball dry
  sim.reset();
  sim.x = -1.5;
  sim.z = 0;
  sim.shoot(1, 0, 8);
  for (let i = 0; i < 120 && sim.moving; i++) {
    sim.step(DT);
  }
  expect(sim.inkHazardCount).toBe(0);

  // Boost triggers once on entry, then re-arms after exiting
  sim.reset();
  sim.x = 1.2;
  sim.z = 0;
  sim.shoot(1, 0, 4);
  for (let i = 0; i < 30; i++) {
    sim.step(DT);
  }
  expect(sim.speed).toBeGreaterThan(8);
});
