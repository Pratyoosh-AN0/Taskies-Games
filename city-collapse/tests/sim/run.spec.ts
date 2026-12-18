import { expect, test } from '@playwright/test';
import { RUN, dailySeedFromDate } from '../../src/data/run';
import { CitySim } from '../../src/sim/CitySim';
import { runFocusedBot, runWandererBot } from '../../src/sim/RunBot';
import { RunSim } from '../../src/sim/RunSim';

test.describe('Phase 3 Run Loop & Bot Progression', () => {
  test('RunSim combo coalesces within 0.15s, holds 1.5-2.5s, resets >2.5s, and keeps meter unmultiplied', () => {
    const run = new RunSim();
    run.reset(1000, false);

    // First hit sets 1.0x
    run.recordDestruction(100, 5);
    expect(run.comboMult).toBe(1.0);
    expect(run.meterScore).toBe(100);
    expect(run.score).toBe(100);

    // Immediate hit inside 0.15s coalesce window must NOT spike combo
    run.recordDestruction(50, 2);
    expect(run.comboMult).toBe(1.0);
    expect(run.meterScore).toBe(150);

    // Advance 0.2s -> next hit increments combo to 1.1x
    run.step(0.2);
    run.recordDestruction(100, 4);
    expect(run.comboMult).toBe(1.1);
    expect(run.meterScore).toBe(250);
    expect(run.score).toBe(150 + 110);

    // Advance 1.8s (between 1.5s and 2.5s) -> holds 1.1x and refreshes idle
    run.step(1.8);
    run.recordDestruction(100, 2);
    expect(run.comboMult).toBe(1.1);

    // Advance > 2.5s -> resets to 1.0x
    run.step(2.6);
    expect(run.comboMult).toBe(1.0);
  });

  test('Time extensions cap at 180s, deduplicate per building, and award Surgical + Domino', () => {
    const run = new RunSim();
    run.reset(5000, false);
    run.registerBuilding(3, 800, 24);
    run.timeLeftSec = 175;

    // Topple building 3 twice -> +10s awarded only once, capped at 180s
    run.recordDestruction(20, 4, 3, 6, 0, 790);
    run.recordChunkCollapse(3, 450);
    expect(run.timeLeftSec).toBe(RUN.maxTimeSec);
    expect(run.buildingsToppled).toBe(1);
    expect(run.surgicalCount).toBe(1);

    run.timeLeftSec = 100;
    run.recordChunkCollapse(3, 450);
    expect(run.timeLeftSec).toBe(100);
    expect(run.buildingsToppled).toBe(1);

    // Domino generation >= 1 awards 3x score
    const before = run.score;
    run.recordDestruction(100, 10, 4, 0, 1, 300);
    expect(run.score - before).toBe(300);
    expect(run.dominoCount).toBe(1);
  });

  test('Stars and nextStarPctRemaining align with 35/65/90% demolition thresholds', () => {
    const run = new RunSim();
    run.reset(1000, false);
    run.destroyedCityCells = 340; // 34%
    expect(run.getStars()).toBe(0);
    expect(run.getNextStarPctRemaining()).toBe(1);

    run.destroyedCityCells = 650; // 65%
    expect(run.getStars()).toBe(2);
    expect(run.getNextStarPctRemaining()).toBe(25);

    run.destroyedCityCells = 910; // 91%
    expect(run.getStars()).toBe(3);
    expect(run.getNextStarPctRemaining()).toBe(0);
  });

  test('Daily seed is deterministic per UTC date key', () => {
    expect(dailySeedFromDate('2026-12-18')).toBe(dailySeedFromDate('2026-12-18'));
    expect(dailySeedFromDate('2026-12-18')).not.toBe(dailySeedFromDate('2026-12-19'));
  });

  test('Focused 90s bot unlocks Sledgehammer and RPG and outscores Wanderer bot', () => {
    const simW = new CitySim({ seed: 7, isMobile: false });
    const wanderer = runWandererBot(simW, 7);

    const simF = new CitySim({ seed: 7, isMobile: false });
    const focused = runFocusedBot(simF);
    console.log(
      `Focused bot: score=${focused.summary.score}, meter=${focused.summary.meterScore}, demo=${focused.summary.demolitionPct}% | Wanderer: score=${wanderer.summary.score}`,
    );

    expect(focused.unlockedSledgehammer).toBe(true);
    expect(focused.unlockedRpg).toBe(true);
    expect(focused.summary.score).toBeGreaterThan(wanderer.summary.score * 2);
    expect(focused.summary.meterScore).toBeGreaterThanOrEqual(1600);
  });
});
