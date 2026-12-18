import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import {
  FIXED_DT,
  ORB_DEFLECT_MULT,
  ORB_MAX_SPEED,
  ORB_PERFECT_MULT,
  ORB_START_SPEED,
  PARRY_ACTIVE_SEC,
  PARRY_WHIFF_LOCKOUT_SEC,
} from '../../src/data/arena.ts';
import { ArenaSim, type PlayerInputState } from '../../src/sim/ArenaSim.ts';

function neutralInput(): PlayerInputState {
  return {
    moveX: 0,
    moveZ: 0,
    targetX: null,
    targetZ: null,
    aimX: 0,
    aimZ: -1,
    parryPressed: false,
    dashPressed: false,
  };
}

test.describe('ArenaSim headless 120 Hz suite', () => {
  test('src/sim and src/data have zero three/DOM/Math.random imports', () => {
    const dirs = ['src/sim', 'src/data'];
    for (const dir of dirs) {
      const fullDir = path.resolve(process.cwd(), dir);
      const files = fs.readdirSync(fullDir);
      for (const file of files) {
        if (!file.endsWith('.ts')) continue;
        const content = fs.readFileSync(path.join(fullDir, file), 'utf8');
        expect(content).not.toMatch(/from\s+['"]three['"]/);
        expect(content).not.toMatch(/\b(window|document|HTMLElement)\b/);
        expect(content).not.toMatch(/\bMath\.random\b/);
      }
    }
  });

  test('deterministic seed replay produces identical state', () => {
    const simA = new ArenaSim({ seed: 4242, aiOnly: true });
    const simB = new ArenaSim({ seed: 4242, aiOnly: true });
    const input = neutralInput();

    for (let i = 0; i < 360; i++) {
      simA.step(FIXED_DT, input);
      simB.step(FIXED_DT, input);
    }

    expect(simA.orbX).toBeCloseTo(simB.orbX, 8);
    expect(simA.orbZ).toBeCloseTo(simB.orbZ, 8);
    expect(simA.orbSpeed).toBeCloseTo(simB.orbSpeed, 8);
    expect(simA.cursors[0].x).toBeCloseTo(simB.cursors[0].x, 8);
    expect(simA.cursors[0].z).toBeCloseTo(simB.cursors[0].z, 8);
  });

  test('parry timing window, whiff lockout, and instant reset on hit', () => {
    const sim = new ArenaSim({ seed: 100 });
    const input = neutralInput();

    // Advance past 1.5s countdown
    for (let i = 0; i < Math.ceil(1.6 / FIXED_DT); i++) {
      sim.step(FIXED_DT, input);
    }
    expect(sim.phase).toBe('active');

    // Move orb far away and press parry -> should whiff after 0.22s
    sim.orbTargetId = 1;
    sim.orbX = 10;
    sim.orbZ = 10;
    sim.step(FIXED_DT, { ...input, parryPressed: true });
    expect(sim.cursors[0].parryActiveTimer).toBeCloseTo(PARRY_ACTIVE_SEC, 3);

    let sawWhiff = false;
    for (let i = 0; i < Math.ceil(0.3 / FIXED_DT); i++) {
      sim.step(FIXED_DT, input);
      if (sim.events.some((e) => e.type === 'whiff' && e.cursorId === 0)) {
        sawWhiff = true;
      }
    }
    expect(sawWhiff).toBe(true);
    expect(sim.cursors[0].parryLockoutTimer).toBeGreaterThan(PARRY_WHIFF_LOCKOUT_SEC - 0.15);

    // Pressing parry during lockout is ignored
    sim.step(FIXED_DT, { ...input, parryPressed: true });
    expect(sim.cursors[0].parryActiveTimer).toBe(0);

    // Wait out lockout, then test instant 0s reset on parry hit
    for (let i = 0; i < Math.ceil(1.1 / FIXED_DT); i++) {
      sim.step(FIXED_DT, input);
    }
    expect(sim.cursors[0].parryLockoutTimer).toBe(0);

    const p = sim.cursors[0];
    p.alive = true;
    sim.phase = 'active';
    sim.orbRelaunchTimer = 0;
    sim.orbTargetId = 0;
    sim.orbSpeed = ORB_START_SPEED;
    sim.orbX = p.x + 0.5;
    sim.orbZ = p.z;
    sim.orbVx = -ORB_START_SPEED;
    sim.orbVz = 0;

    sim.step(FIXED_DT, { ...input, parryPressed: true });
    expect(sim.events.some((e) => e.type === 'parry' && e.cursorId === 0)).toBe(true);
    expect(sim.events.some((e) => e.type === 'perfectParry')).toBe(true);
    expect(sim.cursors[0].parryActiveTimer).toBe(0);
    expect(sim.cursors[0].parryLockoutTimer).toBe(0);
    expect(sim.orbSpeed).toBeCloseTo(
      ORB_START_SPEED * ORB_DEFLECT_MULT * ORB_PERFECT_MULT,
      3,
    );
  });

  test('48 u/s swept anti-tunneling catches orb without phasing', () => {
    const sim = new ArenaSim({ seed: 202 });
    const input = neutralInput();
    for (let i = 0; i < Math.ceil(1.6 / FIXED_DT); i++) {
      sim.step(FIXED_DT, input);
    }

    const p = sim.cursors[0];
    p.x = 0;
    p.z = 0;
    p.parryActiveTimer = 0.1;
    p.parryLockoutTimer = 0;
    p.parryHitThisWindow = false;

    sim.orbTargetId = 0;
    sim.orbSpeed = ORB_MAX_SPEED;
    sim.orbX = 0;
    sim.orbZ = 0.3;
    sim.orbVx = 0;
    sim.orbVz = -ORB_MAX_SPEED;

    sim.step(FIXED_DT, input);
    const parried = sim.events.some((e) => e.type === 'parry' && e.cursorId === 0);
    expect(parried).toBe(true);
    expect(sim.orbTargetId).not.toBe(0);
  });

  test('Clash Standoff triggers and increments when two cursors parry close back-to-back', () => {
    const sim = new ArenaSim({ seed: 303 });
    const input = neutralInput();
    for (let i = 0; i < Math.ceil(1.6 / FIXED_DT); i++) {
      sim.step(FIXED_DT, input);
    }

    const p0 = sim.cursors[0];
    const p1 = sim.cursors[1];
    p0.x = -1.5;
    p0.z = 0;
    p1.x = 1.5;
    p1.z = 0;

    // Player parries first
    sim.orbTargetId = 0;
    sim.orbX = -0.8;
    sim.orbZ = 0;
    sim.orbVx = -12;
    sim.orbVz = 0;
    sim.step(FIXED_DT, { ...input, aimX: 1, aimZ: 0, parryPressed: true });
    expect(sim.events.some((e) => e.type === 'parry' && e.cursorId === 0)).toBe(true);

    // Rival 1 parries immediately within < 0.35s and < 5.0u distance
    sim.orbTargetId = 1;
    p1.parryActiveTimer = 0.15;
    p1.parryLockoutTimer = 0;
    p1.parryHitThisWindow = false;
    sim.orbX = 0.9;
    sim.orbZ = 0;
    sim.orbVx = 24;
    sim.orbVz = 0;

    sim.step(FIXED_DT, input);
    expect(sim.events.some((e) => e.type === 'clashTick')).toBe(true);
    expect(sim.clashCount).toBeGreaterThanOrEqual(2);
  });

  test('Blink Dash moves ~4.5 u and enforces 5.0 s cooldown', () => {
    const sim = new ArenaSim({ seed: 404 });
    const input = neutralInput();
    for (let i = 0; i < Math.ceil(1.6 / FIXED_DT); i++) {
      sim.step(FIXED_DT, input);
    }

    const p = sim.cursors[0];
    p.x = 0;
    p.z = 0;
    sim.step(FIXED_DT, { ...input, moveX: 1, moveZ: 0, dashPressed: true });

    expect(p.x).toBeGreaterThan(4.0);
    expect(p.dashCooldownTimer).toBeCloseTo(5.0, 2);
    expect(sim.events.some((e) => e.type === 'dash' && e.cursorId === 0)).toBe(true);

    // Dash again immediately should be ignored
    const prevX = p.x;
    sim.step(FIXED_DT, { ...input, moveX: -1, moveZ: 0, dashPressed: true });
    expect(Math.abs(p.x - prevX)).toBeLessThan(0.5);
  });

  test('30 automated AI-vs-AI matches finish decisively with zero stalemates or NaNs', () => {
    const input = neutralInput();
    let totalSeconds = 0;
    let maxClashes = 0;

    for (let m = 0; m < 30; m++) {
      const sim = new ArenaSim({ seed: 1001 + m, aiOnly: true });
      const maxSteps = 120 * 90; // 90s max per match
      for (let s = 0; s < maxSteps; s++) {
        sim.step(FIXED_DT, input);
        if (Number.isNaN(sim.orbX) || Number.isNaN(sim.orbZ)) {
          throw new Error(`NaN orb position in match ${m} at step ${s}`);
        }
        if (sim.phase === 'ended') break;
      }

      expect(sim.phase).toBe('ended');
      expect(sim.aliveCount).toBe(1);
      expect(sim.winnerId).toBeGreaterThanOrEqual(0);
      totalSeconds += sim.simTime;
      if (sim.bestClashCombo > maxClashes) maxClashes = sim.bestClashCombo;
    }

    const avgSeconds = (totalSeconds / 30).toFixed(2);
    console.log(`[30 AI Matches] 30/30 decisive | Avg duration: ${avgSeconds}s | Peak clash: ×${maxClashes}`);
  });
});
