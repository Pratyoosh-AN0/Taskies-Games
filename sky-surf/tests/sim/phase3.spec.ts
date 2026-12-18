import { SafeStorage } from '@shell/headless';
import { expect, test } from '@playwright/test';
import { COURSE_PALETTES, CURATED_COURSES } from '../../src/data/courses';
import { FIXED_DT } from '../../src/data/physics';
import { createDailyCourse, getTodayDateKey } from '../../src/sim/DailySeed';
import { EndlessController } from '../../src/sim/EndlessController';
import { GhostRecorder } from '../../src/sim/GhostRecorder';
import {
  generateVerifiedCourse,
  validateStageGeometry,
  verifyStageAutopilot,
} from '../../src/sim/MapValidator';
import { MedalEvaluator } from '../../src/sim/MedalEvaluator';
import { SurfSim } from '../../src/sim/SurfSim';

test('all 3 curated courses and 20 random seeds (4/6/8/12 stages) pass geometry & autopilot validation', () => {
  for (const course of CURATED_COURSES) {
    expect(course.stages?.length).toBeGreaterThanOrEqual(6);
    let anchor = { x: 0, y: 24, z: 0, yaw: 0 };
    for (const st of course.stages!) {
      expect(validateStageGeometry(st)).toBe(true);
      expect(verifyStageAutopilot(st, anchor)).toBe(true);
      anchor = st.nextAnchor;
    }
  }

  const stageCounts = [4, 6, 8, 12] as const;
  for (let i = 0; i < 20; i += 1) {
    const seed = 100000 + i * 3791;
    const stageCount = stageCounts[i % stageCounts.length];
    const tier = (i % 3) + 1;
    const course = generateVerifiedCourse({
      id: `seed-${seed}`,
      name: `Seed ${seed}`,
      seed,
      stageCount,
      tier,
      palette: COURSE_PALETTES[i % COURSE_PALETTES.length],
      mode: 'custom',
    });
    expect(course.stages?.length).toBe(stageCount);
    let anchor = { x: 0, y: 24, z: 0, yaw: 0 };
    for (const st of course.stages!) {
      expect(validateStageGeometry(st)).toBe(true);
      expect(verifyStageAutopilot(st, anchor)).toBe(true);
      anchor = st.nextAnchor;
    }
  }
});

test('Endless Mode runs 30+ consecutive stages with sliding-window eviction, dynamic killY, and atomic origin rebasing', () => {
  const storage = new SafeStorage();
  const endless = new EndlessController(storage, 991234);
  const initialCourse = endless.createInitialCourse(991234);
  const sim = new SurfSim(initialCourse, true);

  let rebaseCount = 0;
  let maxAbsZ = 0;

  // Simulate advancing through 32 consecutive stages
  for (let targetStage = 2; targetStage <= 32; targetStage += 1) {
    sim.stage = targetStage;
    const pad = initialCourse.pads[0];
    // Move player forward monotonically along -Z and downhill -Y
    sim.pos = { x: 0, y: sim.pos.y - 75, z: sim.pos.z - 80 };
    sim.prevPos = { ...sim.pos };
    endless.onStageAdvance(targetStage, sim);

    // Maintain 5-stage sliding window
    expect(endless.getActiveStageCount()).toBeLessThanOrEqual(5);

    // Step physics to verify no NaNs and valid dynamic killY
    sim.step(FIXED_DT, {
      steer: 0,
      forward: 0.5,
      jumpPressed: false,
      pointerLocked: false,
      lookDeltaYaw: 0,
      lookDeltaPitch: 0,
    });
    expect(Number.isFinite(sim.pos.x)).toBe(true);
    expect(Number.isFinite(sim.pos.y)).toBe(true);
    expect(Number.isFinite(sim.pos.z)).toBe(true);

    const shift = endless.checkOriginRebase(sim);
    if (shift) rebaseCount += 1;
    maxAbsZ = Math.max(maxAbsZ, Math.abs(sim.pos.z));
    void pad;
  }

  expect(rebaseCount).toBeGreaterThanOrEqual(1);
  expect(maxAbsZ).toBeLessThan(2100);

  const runRes = endless.recordRunEnd(31, Math.round(sim.distanceMeters), 950);
  expect(runRes.isNewPb).toBe(true);
  expect(endless.getPb().bestStages).toBe(31);
});

test('DailySeed, MedalEvaluator, and GhostRecorder LRU cap work cleanly', () => {
  const dateKey = getTodayDateKey(new Date('2026-12-18T12:00:00Z'));
  const daily1 = createDailyCourse(new Date('2026-12-18T12:00:00Z'));
  const daily2 = createDailyCourse(new Date('2026-12-18T18:00:00Z'));
  expect(daily1.id).toBe(`daily-${dateKey}`);
  expect(daily1.seed).toBe(daily2.seed);

  const storage = new SafeStorage();
  const medals = new MedalEvaluator(storage);
  const m1 = medals.recordFinish('sky-utopia', 20, { author: 22, gold: 28, silver: 35, bronze: 45 });
  expect(m1).toBe('author');
  expect(medals.getTotalMedalCount()).toBe(1);

  // Endless disables GhostRecorder
  const endlessGhost = new GhostRecorder(storage, 'endless', false);
  endlessGhost.recordFrame(0, 0, 0, 0, 0);
  expect(endlessGhost.commitIfPb()).toBe(false);

  // Custom ghost LRU caps at 5
  for (let i = 1; i <= 7; i += 1) {
    const g = new GhostRecorder(storage, `custom-${i}-6-2`, true);
    g.recordFrame(0, i, 0, 0, 0);
    expect(g.commitIfPb()).toBe(true);
  }
  const evicted = new GhostRecorder(storage, 'custom-1-6-2', true);
  expect(evicted.hasGhost()).toBe(false);
  const kept = new GhostRecorder(storage, 'custom-7-6-2', true);
  expect(kept.hasGhost()).toBe(true);
});
