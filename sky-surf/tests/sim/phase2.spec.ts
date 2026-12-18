import { SafeStorage } from '@shell/headless';
import { expect, test } from '@playwright/test';
import { PHASE1_COURSE } from '../../src/data/course';
import { FIXED_DT } from '../../src/data/physics';
import { GhostRecorder } from '../../src/sim/GhostRecorder';
import { SplitTracker } from '../../src/sim/SplitTracker';
import { SurfSim, type SurfInputFrame } from '../../src/sim/SurfSim';

const IDLE: SurfInputFrame = {
  steer: 0,
  forward: 0,
  jumpPressed: false,
  pointerLocked: false,
  lookDeltaYaw: 0,
  lookDeltaPitch: 0,
};

test('jump works on StagePad, triggers ramp-lip hop, honors 120ms coyote/buffer, and prevents double-jump', () => {
  const sim = new SurfSim(PHASE1_COURSE);
  // 1. Flat pad jump
  sim.step(FIXED_DT, { ...IDLE, jumpPressed: true });
  expect(sim.lastEvents.jumped).toBe(true);
  expect(sim.vel.y).toBeGreaterThan(8);

  // 2. Mid-air double jump prevented after coyote expires
  for (let i = 0; i < 20; i += 1) {
    sim.step(FIXED_DT, IDLE);
  }
  const vyBefore = sim.vel.y;
  sim.step(FIXED_DT, { ...IDLE, jumpPressed: true });
  expect(sim.lastEvents.jumped).toBe(false);
  expect(sim.vel.y).toBeLessThan(vyBefore);

  // 3. Ramp-lip hop while surfing
  sim.pos = { x: 2.2, y: 14.6, z: -14 };
  sim.prevPos = { ...sim.pos };
  sim.vel = { x: -3, y: -6, z: -12 };
  for (let i = 0; i < 30; i += 1) {
    sim.step(FIXED_DT, { ...IDLE, steer: -0.3 });
    if (sim.contactMode === 'surf') break;
  }
  expect(sim.contactMode).toBe('surf');
  sim.step(FIXED_DT, { ...IDLE, jumpPressed: true });
  expect(sim.lastEvents.jumped).toBe(true);
  expect(sim.vel.y).toBeGreaterThan(5);

  // 4. Jump buffer (~100ms before landing on pad) fires on touchdown
  sim.resetRun(false);
  sim.pos.y += 1.2;
  sim.vel = { x: 0, y: -12, z: -14 };
  sim.contactMode = 'air';
  // Expire coyote first
  for (let i = 0; i < 16; i += 1) {
    sim.pos.y = 28;
    sim.step(FIXED_DT, IDLE);
  }
  sim.pos.y = PHASE1_COURSE.pads[0].center.y + 1.5;
  sim.vel.y = -12;
  sim.step(FIXED_DT, { ...IDLE, jumpPressed: true });
  let fired = false;
  for (let i = 0; i < 12; i += 1) {
    sim.step(FIXED_DT, IDLE);
    if (sim.lastEvents.jumped) fired = true;
  }
  expect(fired).toBe(true);
});

test('GhostRecorder quantizes flat integer array, caps at 180s, and interpolates shortest-angle yaw', () => {
  const storage = new SafeStorage();
  const rec = new GhostRecorder(storage, 'test-course');
  rec.recordFrame(0, 1, 2, 3, Math.PI - 0.1);
  rec.recordFrame(0.05, 2, 4, 6, -Math.PI + 0.1);
  // Over 180s cap
  for (let t = 0.1; t <= 185; t += 0.05) {
    rec.recordFrame(t, t, 0, 0, 0);
  }
  expect(rec.getRecordingFrameCount()).toBeLessThanOrEqual(3600);
  expect(rec.commitIfPb()).toBe(true);

  const rec2 = new GhostRecorder(storage, 'test-course');
  expect(rec2.getPbFrameCount()).toBe(rec.getPbFrameCount());
  const mid = rec2.sampleAt(0.025)!;
  expect(mid.x).toBeCloseTo(1.5, 1);
  expect(Math.abs(mid.yaw)).toBeGreaterThan(2.9);
});

test('SplitTracker computes ahead/behind deltas and gates PB saving on practiceMode', () => {
  const storage = new SafeStorage();
  const tracker = new SplitTracker(storage, 'test-splits');

  tracker.recordStageSplit(1, 5.0, false);
  const firstFinish = tracker.finishRun(15.0, 800, false);
  expect(firstFinish.isNewPb).toBe(true);
  expect(firstFinish.pbTime).toBe(15.0);

  // Practice run faster than PB must NOT overwrite PB
  tracker.resetRun();
  tracker.recordStageSplit(1, 3.0, true);
  const pracFinish = tracker.finishRun(10.0, 900, true);
  expect(pracFinish.isNewPb).toBe(false);
  expect(tracker.getPbTime()).toBe(15.0);

  // Full run faster than PB updates PB and gives negative (ahead) split delta
  tracker.resetRun();
  const s1 = tracker.recordStageSplit(1, 4.5, false);
  expect(s1.delta).toBeCloseTo(-0.5, 3);
  const secondFinish = tracker.finishRun(13.5, 950, false);
  expect(secondFinish.isNewPb).toBe(true);
  expect(secondFinish.delta).toBeCloseTo(-1.5, 3);
});
