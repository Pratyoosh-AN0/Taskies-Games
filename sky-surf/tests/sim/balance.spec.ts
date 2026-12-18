import { SafeStorage } from '@shell/headless';
import { expect, test } from '@playwright/test';
import { COURSE_PALETTES, CURATED_COURSES } from '../../src/data/courses';
import { FIXED_DT } from '../../src/data/physics';
import { EndlessController } from '../../src/sim/EndlessController';
import {
  generateVerifiedCourse,
  validateStageGeometry,
  verifyStageAutopilot,
} from '../../src/sim/MapValidator';
import { SurfSim } from '../../src/sim/SurfSim';

test('50-seed balance, medal ordering, and 50-stage Endless soak pass with zero phasing or NaNs', () => {
  test.setTimeout(60_000);

  for (const c of CURATED_COURSES) {
    const m = c.medals!;
    expect(m.author).toBeLessThan(m.gold);
    expect(m.gold).toBeLessThan(m.silver);
    expect(m.silver).toBeLessThan(m.bronze);
  }

  const stageCounts = [4, 6, 8, 12] as const;
  for (let i = 0; i < 50; i += 1) {
    const seed = 200000 + i * 7919;
    const stageCount = stageCounts[i % stageCounts.length];
    const tier = (i % 3) + 1;
    const course = generateVerifiedCourse({
      id: `bal-${seed}`,
      name: `Bal ${seed}`,
      seed,
      stageCount,
      tier,
      palette: COURSE_PALETTES[i % COURSE_PALETTES.length],
      mode: 'custom',
    });

    const m = course.medals!;
    expect(m.author).toBeLessThan(m.gold);
    expect(m.gold).toBeLessThan(m.silver);
    expect(m.silver).toBeLessThan(m.bronze);

    let anchor = { x: 0, y: 24, z: 0, yaw: 0 };
    for (const st of course.stages!) {
      expect(validateStageGeometry(st)).toBe(true);
      expect(verifyStageAutopilot(st, anchor)).toBe(true);
      anchor = st.nextAnchor;
    }
  }

  // 50-stage Endless soak
  const storage = new SafeStorage();
  const endless = new EndlessController(storage, 555777);
  const initial = endless.createInitialCourse(555777);
  const sim = new SurfSim(initial, true);

  for (let targetStage = 2; targetStage <= 50; targetStage += 1) {
    sim.stage = targetStage;
    sim.pos = { x: 0, y: sim.pos.y - 75, z: sim.pos.z - 80 };
    sim.prevPos = { ...sim.pos };
    endless.onStageAdvance(targetStage, sim);
    expect(endless.getActiveStageCount()).toBeLessThanOrEqual(5);

    sim.step(FIXED_DT, {
      steer: 0,
      forward: 0.6,
      jumpPressed: false,
      pointerLocked: false,
      lookDeltaYaw: 0,
      lookDeltaPitch: 0,
    });
    expect(Number.isFinite(sim.pos.x)).toBe(true);
    expect(Number.isFinite(sim.pos.y)).toBe(true);
    expect(Number.isFinite(sim.pos.z)).toBe(true);

    endless.checkOriginRebase(sim);
    expect(Math.abs(sim.pos.z)).toBeLessThan(2100);
  }
});
