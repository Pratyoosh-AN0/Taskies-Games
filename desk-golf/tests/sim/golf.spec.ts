import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { computeStars, HOLES } from '../../src/data/holes';
import { PHYSICS } from '../../src/data/physics';
import { WORLD } from '../../src/data/world';
import { GolfSim } from '../../src/sim/GolfSim';
import { solveHoleWithinPar } from '../../src/sim/ParSolver';

const DT = 1 / PHYSICS.fixedHz;
const MIN_X = -WORLD.halfWidth + PHYSICS.ballRadius;
const MAX_X = WORLD.halfWidth - PHYSICS.ballRadius;
const MIN_Z = -WORLD.halfDepth + PHYSICS.ballRadius;
const MAX_Z = WORLD.halfDepth - PHYSICS.ballRadius;

function stepUntil(sim: GolfSim, predicate: (s: GolfSim) => boolean, maxSteps = 5000): number {
  let steps = 0;
  while (!predicate(sim) && steps < maxSteps) {
    sim.step(DT);
    steps += 1;
  }
  expect(steps).toBeLessThan(maxSteps);
  return steps;
}

test('reset places the ball at the tee, stationary and not holed', () => {
  const sim = new GolfSim();
  expect(sim.x).toBeCloseTo(WORLD.tee.x, 6);
  expect(sim.z).toBeCloseTo(WORLD.tee.z, 6);
  expect(sim.vx).toBe(0);
  expect(sim.vz).toBe(0);
  expect(sim.speed).toBe(0);
  expect(sim.moving).toBe(false);
  expect(sim.holed).toBe(false);
});

test('shoot launches in the requested direction and clamps to max launch speed', () => {
  const sim = new GolfSim();
  sim.shoot(0, -1, 8);
  expect(sim.moving).toBe(true);
  expect(sim.vx).toBeCloseTo(0, 6);
  expect(sim.vz).toBeCloseTo(-8, 6);
  expect(sim.speed).toBeCloseTo(8, 6);

  const clamped = new GolfSim();
  clamped.shoot(1, 0, 100);
  expect(clamped.speed).toBeCloseTo(PHYSICS.maxLaunchSpeed, 6);

  const holed = new GolfSim();
  holed.holed = true;
  holed.shoot(0, -1, 8);
  expect(holed.speed).toBe(0);
});

test('rolling slows at the configured rate and stops below stop speed', () => {
  const sim = new GolfSim();
  sim.shoot(0, -1, 8);
  sim.step(DT);
  expect(sim.speed).toBeCloseTo(8 - PHYSICS.rollingSlowdown * DT, 6);

  stepUntil(sim, (s) => !s.moving);
  expect(sim.moving).toBe(false);
  expect(sim.speed).toBe(0);
  expect(sim.vx).toBe(0);
  expect(sim.vz).toBe(0);
});

test('wall bounce reflects and keeps 75% of speed', () => {
  const sim = new GolfSim();
  sim.x = MAX_X - 0.1;
  sim.z = 0;
  sim.y = 0.64; // grounded on Hole 1 ramp at z = 0
  sim.vx = PHYSICS.maxLaunchSpeed;
  sim.vz = 0;
  sim.moving = true;

  sim.step(DT);

  expect(sim.x).toBeLessThanOrEqual(MAX_X + 1e-6);
  expect(sim.x).toBeGreaterThan(MAX_X - 0.02);
  expect(sim.vx).toBeLessThan(0);
  const expected = PHYSICS.maxLaunchSpeed * PHYSICS.wallBounceRestitution - PHYSICS.rollingSlowdown * DT;
  expect(Math.abs(sim.vx)).toBeCloseTo(expected, 4);
});

test('the ball never passes through a wall at top speed', () => {
  const sim = new GolfSim();
  sim.shoot(Math.SQRT1_2, Math.SQRT1_2, PHYSICS.maxLaunchSpeed);

  for (let i = 0; i < 3000; i += 1) {
    sim.step(DT);
    expect(sim.x).toBeGreaterThanOrEqual(MIN_X - 1e-6);
    expect(sim.x).toBeLessThanOrEqual(MAX_X + 1e-6);
    expect(sim.z).toBeGreaterThanOrEqual(MIN_Z - 1e-6);
    expect(sim.z).toBeLessThanOrEqual(MAX_Z + 1e-6);
    if (!sim.moving) break;
  }
});

test('a slow ball within the capture radius sinks smoothly and settles holed with zero post-hole vibration', () => {
  const sim = new GolfSim();
  sim.x = WORLD.cup.x;
  sim.y = sim.cupY;
  sim.z = WORLD.cup.z + 0.3;
  sim.vx = 0;
  sim.vz = -4;
  sim.moving = true;

  sim.step(DT);
  expect(sim.sinking).toBe(true);
  expect(sim.moving).toBe(false);

  stepUntil(sim, (s) => s.holed);
  expect(sim.holed).toBe(true);
  expect(sim.x).toBeCloseTo(WORLD.cup.x, 6);
  expect(sim.z).toBeCloseTo(WORLD.cup.z, 6);
  expect(sim.y).toBeCloseTo(sim.cupY - PHYSICS.sinkDepth, 6);

  // 120-tick post-hole regression check: zero position/velocity variance
  for (let i = 0; i < 120; i++) {
    sim.step(DT);
    expect(sim.x).toBe(WORLD.cup.x);
    expect(sim.z).toBe(WORLD.cup.z);
    expect(sim.y).toBeCloseTo(sim.cupY - PHYSICS.sinkDepth, 6);
    expect(sim.prevX).toBe(sim.x);
    expect(sim.prevY).toBe(sim.y);
    expect(sim.prevZ).toBe(sim.z);
    expect(sim.vx).toBe(0);
    expect(sim.vy).toBe(0);
    expect(sim.vz).toBe(0);
  }
});

test('3D ramp slope gravity accelerates downhill and drop-off ledges arc under airGravity', () => {
  const sim = new GolfSim(PHYSICS, HOLES[0]);
  sim.x = 0;
  sim.y = 1.6;
  sim.z = 1.6;
  sim.shoot(0, -1, 1.0);
  const startSpeed = sim.speed;
  for (let i = 0; i < 30; i++) sim.step(DT);
  expect(sim.speed).toBeGreaterThan(startSpeed);
  expect(sim.y).toBeLessThan(1.6);

  // Drop-off ledge: Hole 3 upper terrace (y=1.6, z in [1.5, 4.5]) dropping off north edge (z=1.5) to y=0.0
  const simDrop = new GolfSim(PHYSICS, HOLES[2]);
  simDrop.x = -3.8;
  simDrop.y = 1.6;
  simDrop.z = 1.55;
  simDrop.vx = 0;
  simDrop.vz = -4;
  simDrop.moving = true;
  simDrop.step(DT);
  expect(simDrop.y).toBeGreaterThan(0.0);
  for (let i = 0; i < 60; i++) simDrop.step(DT);
  expect(simDrop.y).toBeCloseTo(0.0, 1);
});

test('a fast ball lips out instead of holing', () => {
  const sim = new GolfSim();
  sim.x = WORLD.cup.x;
  sim.z = WORLD.cup.z + 0.4;
  sim.vx = 0;
  sim.vz = -8;
  sim.moving = true;

  sim.step(DT);

  expect(sim.holed).toBe(false);
  expect(sim.moving).toBe(true);
});

test('a stopped ball can be shot again', () => {
  const sim = new GolfSim();
  sim.shoot(1, 0, 6);
  stepUntil(sim, (s) => !s.moving);
  expect(sim.moving).toBe(false);

  sim.shoot(0, 1, 5);
  expect(sim.moving).toBe(true);
  expect(sim.vz).toBeCloseTo(5, 6);
});

test('headless sim & data modules have zero three or DOM imports', () => {
  const files = [
    path.resolve('src/data/holes.ts'),
    path.resolve('src/data/physics.ts'),
    path.resolve('src/sim/collision.ts'),
    path.resolve('src/sim/terrain.ts'),
    path.resolve('src/sim/GolfSim.ts'),
  ];
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    expect(src).not.toMatch(/from\s+['"]three['"]/);
    expect(src).not.toMatch(/\bdocument\b|\bwindow\b|HTMLElement/);
  }
});

test('sticky-note zone applies 4x rolling slowdown and ink hazard resets to last shot + increments inkHazardCount', () => {
  const hole3 = HOLES[2];
  const sim = new GolfSim(PHYSICS, hole3);

  // Inside sticky zone (-1.8, -2.3) grounded at y = 0
  sim.x = -1.8;
  sim.y = 0;
  sim.z = -2.3;
  sim.vx = 0;
  sim.vz = -8;
  sim.moving = true;
  sim.step(DT);
  expect(sim.inSticky).toBe(true);
  expect(sim.speed).toBeCloseTo(8 - PHYSICS.rollingSlowdown * PHYSICS.stickySlowdownMultiplier * DT, 5);

  // Shoot into ink zone (2.3, 2.2) -> resets to lastShotX, lastShotZ and increments inkHazardCount
  sim.setHole(hole3);
  const startX = sim.x;
  const startZ = sim.z;
  sim.shoot(2.3 - startX, 2.2 - startZ, 10);
  stepUntil(sim, (s) => !s.moving);
  expect(sim.inkHazardCount).toBe(1);
  expect(sim.x).toBeCloseTo(startX, 5);
  expect(sim.z).toBeCloseTo(startZ, 5);
});

test('computeStars awards 3 under par, 2 at par, 1 at +1, 0 otherwise', () => {
  expect(computeStars(1, 2)).toBe(3);
  expect(computeStars(2, 2)).toBe(2);
  expect(computeStars(3, 2)).toBe(1);
  expect(computeStars(4, 2)).toBe(0);
  expect(computeStars(0, 2)).toBe(0);
});

test('Holes 1, 2, and 3 are deterministically sinkable within par', () => {
  for (const hole of [HOLES[0], HOLES[1], HOLES[2]]) {
    const sol = solveHoleWithinPar(hole);
    expect(sol.solvable).toBe(true);
    expect(sol.strokes).toBeLessThanOrEqual(hole.par);

    const sim = new GolfSim(PHYSICS, hole);
    for (const shot of sol.shots) {
      for (let w = 0; w < Math.round(shot.waitSec / DT); w++) sim.stepIdle(DT);
      sim.shoot(shot.dirX, shot.dirZ, shot.speed);
      stepUntil(sim, (s) => !s.moving && !s.sinking);
    }
    expect(sim.holed).toBe(true);
  }
});

test('3D vertical hitboxes: airborne ball flies over ink without triggering hazard', () => {
  const hole9 = HOLES[8];
  const sim = new GolfSim(PHYSICS, hole9);
  sim.x = -1.2;
  sim.y = 0.7;
  sim.z = 2.4;
  sim.vx = 6.0;
  sim.vy = 4.0;
  sim.vz = 0;
  sim.moving = true;
  sim.grounded = false;

  for (let i = 0; i < 45; i++) sim.step(DT);
  expect(sim.inkHazardCount).toBe(0);
  expect(sim.x).toBeGreaterThan(0.5);
});

test('3D vertical hitboxes: ball flies over low wall/gate and bounces off bumper top face', () => {
  const hole9 = HOLES[8];
  const sim = new GolfSim(PHYSICS, hole9);
  // Fly right over the spinning gate (maxY: 0.45) at y = 0.8
  sim.x = 1.6;
  sim.y = 0.8;
  sim.z = -2.0;
  sim.vx = 6.0;
  sim.vy = 2.5;
  sim.vz = 0;
  sim.moving = true;
  sim.grounded = false;
  for (let i = 0; i < 15; i++) sim.step(DT);
  expect(sim.bouncedThisStep).toBe(false);
  expect(sim.x).toBeGreaterThan(2.2);

  // Descending onto mug bumper top (x: 3.2, z: 2.2, maxY: 0.78) bounces upward cleanly
  const simB = new GolfSim(PHYSICS, hole9);
  simB.x = 3.2;
  simB.y = 0.82;
  simB.z = 2.2;
  simB.vx = 0;
  simB.vy = -4.0;
  simB.vz = 0;
  simB.moving = true;
  simB.grounded = false;
  for (let i = 0; i < 6; i++) simB.step(DT);
  expect(simB.y).toBeGreaterThanOrEqual(0.77);
  expect(simB.vy).toBeGreaterThan(0);
});

test('Hole 9 launch ramp arcs ball over the glossy ink moat with 3D aim preview', () => {
  const hole9 = HOLES[8];
  const sim = new GolfSim(PHYSICS, hole9);
  sim.x = -1.55;
  sim.y = 0.0;
  sim.z = 2.4;
  sim.shoot(1, 0, 6.5);
  let sawAirborne = false;
  let maxY = 0;
  for (let i = 0; i < 80; i++) {
    sim.step(DT);
    if (!sim.grounded && sim.vy > 0) sawAirborne = true;
    if (sim.y > maxY) maxY = sim.y;
  }
  expect(sawAirborne).toBe(true);
  expect(maxY).toBeGreaterThan(0.5);
  expect(sim.inkHazardCount).toBe(0);

  // Verify 3D parabolic aim preview dots elevate above ground
  sim.reset();
  sim.x = -1.55;
  sim.y = 0;
  sim.z = 2.4;
  const dots = sim.predictAimPath(1, 0, 7.0, 18);
  expect(dots.some((d) => d.y > 0.35)).toBe(true);
});
