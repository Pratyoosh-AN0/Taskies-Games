import { expect, test } from '@playwright/test';
import { PHYSICS } from '../../src/data/physics';
import { WORLD } from '../../src/data/world';
import { GolfSim } from '../../src/sim/GolfSim';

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
  sim.vx = PHYSICS.maxLaunchSpeed;
  sim.vz = 0;
  sim.moving = true;

  sim.step(DT);

  expect(sim.x).toBeCloseTo(MAX_X, 6);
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

test('a slow ball within the capture radius is holed and snapped to the cup', () => {
  const sim = new GolfSim();
  sim.x = WORLD.cup.x;
  sim.z = WORLD.cup.z + 0.3;
  sim.vx = 0;
  sim.vz = -4;
  sim.moving = true;

  sim.step(DT);

  expect(sim.holed).toBe(true);
  expect(sim.x).toBeCloseTo(WORLD.cup.x, 6);
  expect(sim.z).toBeCloseTo(WORLD.cup.z, 6);
  expect(sim.moving).toBe(false);
});

test('a fast ball lips out instead of holing', () => {
  const sim = new GolfSim();
  sim.x = WORLD.cup.x;
  sim.z = WORLD.cup.z + 0.4;
  sim.vx = 0;
  sim.vz = -8;
  sim.moving = true;

  sim.step(DT);

  // This step brings the ball inside the capture radius while still fast.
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
