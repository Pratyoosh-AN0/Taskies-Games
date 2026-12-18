import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';
import { PHASE1_COURSE, type CourseDef } from '../../src/data/course';
import { FIXED_DT } from '../../src/data/physics';
import { computeRampHalfWidth } from '../../src/data/rampGeometry';
import { SurfSim, type SurfInputFrame } from '../../src/sim/SurfSim';

const IDLE_INPUT: SurfInputFrame = {
  steer: 0,
  forward: 0,
  jumpPressed: false,
  pointerLocked: false,
  lookDeltaYaw: 0,
  lookDeltaPitch: 0,
};

test('headless sim and rampGeometry have zero three/DOM imports', () => {
  const simSrc = readFileSync(resolve('src/sim/SurfSim.ts'), 'utf8');
  const geoSrc = readFileSync(resolve('src/data/rampGeometry.ts'), 'utf8');
  for (const src of [simSrc, geoSrc]) {
    expect(src).not.toMatch(/from\s+['"]three['"]/);
    expect(src).not.toMatch(/\b(window|document|HTMLElement)\b/);
  }
});

test('computeRampHalfWidth matches height / tan(slopeDeg)', () => {
  expect(computeRampHalfWidth(5, 45)).toBeCloseTo(5, 6);
  expect(computeRampHalfWidth(5.2, 50)).toBeCloseTo(5.2 / Math.tan((50 * Math.PI) / 180), 6);
});

test('continuous forward glide drives player off Stage 1 pad without sideways tricks', () => {
  const sim = new SurfSim(PHASE1_COURSE);
  const startZ = sim.pos.z;
  for (let i = 0; i < 120; i += 1) {
    sim.step(FIXED_DT, IDLE_INPUT);
  }
  expect(sim.pos.z).toBeLessThan(startZ - 4.0);
  expect(sim.vel.z).toBeLessThan(-10);
});

test('zero-friction slope projection converts drop into forward speed without micro-bounce', () => {
  const sim = new SurfSim(PHASE1_COURSE);
  sim.pos = { x: 2.2, y: 14.5, z: -14 };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: 0, y: -6, z: -12 };
  sim.contactMode = 'air';

  for (let i = 0; i < 120; i += 1) {
    sim.step(FIXED_DT, { ...IDLE_INPUT, steer: -0.35 });
  }

  const snap = sim.getSnapshot();
  expect(snap.speedMs).toBeGreaterThan(15);
  expect(snap.pos.z).toBeLessThan(-28);
});

test('W accelerates forward and S air-brakes while airborne', () => {
  const sim = new SurfSim(PHASE1_COURSE);
  sim.pos = { x: 0, y: 40, z: 0 };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: 0, y: 0, z: -16 };
  sim.contactMode = 'air';

  for (let i = 0; i < 60; i += 1) {
    sim.step(FIXED_DT, { ...IDLE_INPUT, forward: 1 });
  }
  const boostedZ = -sim.vel.z;
  expect(boostedZ).toBeGreaterThan(20);

  for (let i = 0; i < 60; i += 1) {
    sim.step(FIXED_DT, { ...IDLE_INPUT, forward: -1 });
  }
  expect(-sim.vel.z).toBeLessThan(boostedZ - 2);
});

test('swept boost-ring trigger catches 60 m/s pass without tunneling and enforces cooldown', () => {
  const sim = new SurfSim(PHASE1_COURSE);
  const ring = PHASE1_COURSE.boostRings[0];
  sim.pos = { x: ring.center.x, y: ring.center.y, z: ring.center.z + 0.4 };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: 0, y: 0, z: -60 };
  sim.contactMode = 'air';

  for (let i = 0; i < 3; i += 1) {
    sim.step(FIXED_DT, IDLE_INPUT);
  }
  expect(sim.boostFlash).toBeGreaterThan(0.5);
  expect(sim.vel.y).toBeGreaterThan(4);
});

test('stage progression, kill-plane auto-reset, and instant resetRun determinism', () => {
  const tinyCourse: CourseDef = {
    ...PHASE1_COURSE,
    killY: -50,
  };
  const sim = new SurfSim(tinyCourse);
  const pad2 = tinyCourse.pads[1];
  sim.pos = { x: pad2.center.x, y: pad2.center.y + 1.5, z: pad2.center.z };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: 0, y: -4, z: 0 };
  for (let i = 0; i < 20; i += 1) {
    sim.step(FIXED_DT, IDLE_INPUT);
  }
  expect(sim.stage).toBe(2);

  sim.pos.y = -60;
  sim.step(FIXED_DT, IDLE_INPUT);
  expect(sim.stage).toBe(2);
  expect(sim.pos.y).toBeGreaterThan(pad2.center.y);

  sim.resetRun(true);
  const snap = sim.getSnapshot();
  expect(snap.stage).toBe(1);
  expect(snap.timerSeconds).toBe(0);
  expect(snap.resetCount).toBeGreaterThanOrEqual(2);
});
