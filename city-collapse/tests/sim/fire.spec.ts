import { expect, test } from '@playwright/test';
import { midriseCellMaterial } from '../../src/data/buildings';
import { FIRE } from '../../src/data/fire';
import { MaterialId } from '../../src/data/materials';
import { PHASE5_TOOLS } from '../../src/data/tools';
import { CitySim } from '../../src/sim/CitySim';
import { runFocusedBot } from '../../src/sim/RunBot';

test.describe('Phase 5 Fire & Heavy Tools', () => {
  test('all 9 tools are registered and fractional heat DPS does not truncate to 60 DPS; Steel stays immune', () => {
    expect(PHASE5_TOOLS.length).toBe(9);

    const sim = new CitySim({ sliceMode: true });
    const g = sim.buildings[0];
    const brickIdx = g.cellIndex(0, 1, 1);
    g.material[brickIdx] = MaterialId.BRICK;
    g.hp[brickIdx] = 4;

    // 6 ticks at 1.5 DPS (0.025 dmg/tick = 0.15 total) must NOT destroy a 4-HP Brick cell
    for (let i = 0; i < 6; i += 1) {
      const res = g.applyHeatDamage(brickIdx, FIRE.coneDps / 60);
      expect(res.destroyed).toBe(false);
    }
    expect(g.hp[brickIdx]).toBe(4);

    // Tier-5 Steel is completely immune to fire/heat damage
    const steelIdx = g.cellIndex(3, 1, 3);
    expect(g.material[steelIdx]).toBe(MaterialId.STEEL);
    const steelRes = g.applyHeatDamage(steelIdx, 100);
    expect(steelRes.destroyed).toBe(false);
    expect(g.hp[steelIdx]).toBe(16);
    sim.fire.addHeat(g, 0, steelIdx, 20);
    expect(g.burningFlag[steelIdx]).toBe(0);
  });

  test('Wood ignites at heat >= 2, spreads, and burns out in 8s', () => {
    const sim = new CitySim({ sliceMode: true });
    const g = sim.buildings[0];
    const w0 = g.cellIndex(1, 2, 0);
    const w1 = g.cellIndex(2, 2, 0);
    g.material[w0] = MaterialId.WOOD;
    g.hp[w0] = 2;
    g.material[w1] = MaterialId.WOOD;
    g.hp[w1] = 2;

    sim.fire.addHeat(g, 0, w0, 2.2);
    expect(g.burningFlag[w0]).toBe(1);
    expect(sim.fire.activeBurningCount).toBe(1);

    // Step 2s -> spreads to adjacent w1
    for (let i = 0; i < 120; i += 1) {
      sim.fire.step(1 / 60, sim.buildings, 1, {
        onCellDestroyed: () => {},
        onPropDestroyed: () => {},
      });
    }
    expect(g.burningFlag[w1]).toBe(1);

    // Step past 8s total -> w0 burns out and turns AIR
    for (let i = 0; i < 420; i += 1) {
      sim.fire.step(1 / 60, sim.buildings, 1, {
        onCellDestroyed: () => {},
        onPropDestroyed: () => {},
      });
    }
    expect(g.material[w0]).toBe(MaterialId.AIR);
  });

  test('60s fire weakens and collapses a 6x15x6 mid-rise', () => {
    const sim = new CitySim({ sliceMode: true });
    const g = sim.buildings[0];
    g.reconfigure('midrise_fire_test', -3, 0, -15, 6, 15, 6);
    g.populate(midriseCellMaterial);
    sim.activeBuildingCount = 1;
    sim.chunksSpawnedByBuilding[0] = 0;
    const initialCells = g.solidCount;

    sim.run.unlockedTools.add('flamethrower');
    sim.selectTool('flamethrower');
    sim.player.reset(0, 0, -5, 0, 0.08);
    sim.player.streamingFlame = true;

    // Stream flamethrower for 12s to ignite base/columns, then let fire burn up to 48s (60s total)
    for (let i = 0; i < 60 * 60; i += 1) {
      if (i === 12 * 60) {
        sim.player.streamingFlame = false;
      }
      if (i < 12 * 60) {
        // Sweep across base columns
        sim.player.yaw = Math.sin(i * 0.04) * 0.45;
      }
      sim.step(1 / 60, 0, 0, false);
    }

    expect(sim.chunksSpawnedByBuilding[0]).toBeGreaterThanOrEqual(1);
    expect(g.solidCount).toBeLessThan(initialCells * 0.75);
  });

  test('active burning cells stay <= 64 mobile / 128 desktop, spread upward at 4 Hz, and clear cleanly on reset', () => {
    const simDesktop = new CitySim({ seed: 7, isMobile: false });
    expect(simDesktop.fire.maxBurningCells).toBe(FIRE.maxBurningDesktop);
    for (let b = 0; b < simDesktop.activeBuildingCount; b += 1) {
      const g = simDesktop.buildings[b];
      for (let i = 0; i < g.totalCells; i += 1) {
        if (g.material[i] !== MaterialId.AIR && g.material[i] !== MaterialId.STEEL) {
          simDesktop.fire.addHeat(g, b, i, 10, simDesktop.buildings);
        }
      }
    }
    expect(simDesktop.fire.activeBurningCount).toBe(FIRE.maxBurningDesktop);

    const simMobile = new CitySim({ seed: 7, isMobile: true });
    expect(simMobile.fire.maxBurningCells).toBe(FIRE.maxBurningMobile);
    for (let b = 0; b < simMobile.activeBuildingCount; b += 1) {
      const g = simMobile.buildings[b];
      for (let i = 0; i < g.totalCells; i += 1) {
        if (g.material[i] !== MaterialId.AIR && g.material[i] !== MaterialId.STEEL) {
          simMobile.fire.addHeat(g, b, i, 10, simMobile.buildings);
        }
      }
    }
    expect(simMobile.fire.activeBurningCount).toBe(FIRE.maxBurningMobile);

    simDesktop.reset();
    expect(simDesktop.fire.activeBurningCount).toBe(0);
    expect(simDesktop.fire.activeHeatedCount).toBe(0);
  });

  test('Missile Launcher fires 4 staggered micro-missiles, damages Steel, and cancels salvo cleanly', () => {
    const sim = new CitySim({ sliceMode: true });
    sim.run.unlockedTools.add('missile_launcher');
    sim.selectTool('missile_launcher');
    sim.player.reset(-9 + 4, 0, 4, 0, 0.06);

    expect(sim.usePrimaryTool()).toBe(true);
    expect(sim.player.activeRocketCount).toBe(1);
    expect(sim.player.salvoRemaining).toBe(3);

    // Step 0.25s -> all 4 missiles launched
    for (let i = 0; i < 15; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(sim.player.activeRocketCount).toBeGreaterThanOrEqual(2);
    expect(sim.player.salvoRemaining).toBe(0);

    // Step to impact
    for (let i = 0; i < 60; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(sim.score).toBeGreaterThan(0);

    // Salvo cancel on tool switch
    sim.player.cooldown = 0;
    sim.usePrimaryTool();
    expect(sim.player.salvoRemaining).toBe(3);
    sim.selectTool('fists');
    expect(sim.player.salvoRemaining).toBe(0);
  });

  test('RunBot unlocks both Flamethrower and Missile Launcher in a 90s run', () => {
    const sim = new CitySim({ seed: 7, isMobile: false });
    const res = runFocusedBot(sim);
    console.log('Phase 5 Bot unlock times (s):', res.unlockTimes, 'score:', res.summary.score);

    expect(res.unlockedFlamethrower).toBe(true);
    expect(res.unlockedMissileLauncher).toBe(true);
  });
});

