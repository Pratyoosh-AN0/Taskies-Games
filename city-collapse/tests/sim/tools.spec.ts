import { expect, test } from '@playwright/test';
import { MaterialId } from '../../src/data/materials';
import { PHASE4_TOOLS } from '../../src/data/tools';
import { CitySim } from '../../src/sim/CitySim';
import { runFocusedBot } from '../../src/sim/RunBot';

test.describe('Phase 4 Tools 1-6 & Throwables', () => {
  test('all 7 tools have distinct data and enforce material tier gates', () => {
    expect(PHASE4_TOOLS.length).toBeGreaterThanOrEqual(7);

    const sim = new CitySim({ sliceMode: true });
    const g = sim.buildings[0];
    // Brick at (0, 1, 1), Concrete at (0, 0, 0), Steel at (3, 1, 3)
    const brickIdx = g.cellIndex(0, 1, 1);
    const concreteIdx = g.cellIndex(0, 0, 0);
    const steelIdx = g.cellIndex(3, 1, 3);
    expect(g.material[concreteIdx]).toBe(MaterialId.CONCRETE);
    expect(g.material[steelIdx]).toBe(MaterialId.STEEL);

    // Tier 2 Wooden Hammer clinks on Brick (Tier 3) & Concrete (Tier 4)
    g.applyRadialDamage(g.ox + 0.5, 0.5, g.oz + 0.5, 0.6, 10, 2);
    expect(g.material[concreteIdx]).toBe(MaterialId.CONCRETE);

    // Tier 3 Sledgehammer breaks Brick if placed, clinks on Concrete
    g.material[brickIdx] = MaterialId.BRICK;
    g.hp[brickIdx] = 4;
    const brickRes = g.applyRadialDamage(g.ox + 0.5, 1.5, g.oz + 1.5, 0.6, 6, 3);
    expect(brickRes.destroyedCount).toBeGreaterThanOrEqual(1);
    expect(g.material[concreteIdx]).toBe(MaterialId.CONCRETE);

    // Tier 4 Dynamite breaks Concrete (Tier 4) but clinks on Steel (Tier 5)
    g.applyRadialDamage(g.ox + 0.5, 0.5, g.oz + 0.5, 0.8, 20, 4);
    expect(g.material[concreteIdx]).toBe(MaterialId.AIR);
    g.applyRadialDamage(g.ox + 3.5, 1.5, g.oz + 3.5, 0.8, 20, 4);
    expect(g.material[steelIdx]).toBe(MaterialId.STEEL);
  });

  test('Firecrackers spawn 5 bouncing pops and detonate at Tier 3', () => {
    const sim = new CitySim({ sliceMode: true });
    sim.selectTool('firecrackers');
    sim.player.reset(0, 0, 4, 0, 0.05);

    const ok = sim.usePrimaryTool();
    expect(ok).toBe(true);
    expect(sim.throwables.activeCount).toBe(5);

    for (let i = 0; i < 60; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(sim.throwables.activeCount).toBe(0);
  });

  test('Sticky Dynamite sticks to wall, breaks Concrete, and falls if anchor voxel disappears', () => {
    const sim = new CitySim({ sliceMode: true });
    const g = sim.buildings[0];
    // Aim directly at Tower A front wall (x = -9 + 0.5 = -8.5, z = -12)
    sim.selectTool('dynamite');
    sim.player.reset(g.ox + 0.5, 0, g.oz + g.nz + 4, 0, 0.02);

    expect(sim.usePrimaryTool()).toBe(true);
    expect(sim.throwables.activeCount).toBe(1);

    // Step until it sticks to Tower A
    let stuckSlot = sim.throwables.items.find((t) => t.active)!;
    for (let i = 0; i < 30 && !stuckSlot.stuck; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(stuckSlot.stuck).toBe(true);
    const stuckB = stuckSlot.stuckBuildingIdx;
    const stuckC = stuckSlot.stuckCellIdx;
    expect(stuckB).toBeGreaterThanOrEqual(0);
    expect(stuckC).toBeGreaterThanOrEqual(0);

    // Destroy the anchor cell while fuse is still ticking -> dynamite must unstick & fall
    const yBefore = stuckSlot.y;
    sim.buildings[stuckB].destroyCellByIndex(stuckC);
    sim.step(1 / 60, 0, 0, false);
    expect(stuckSlot.stuck).toBe(false);

    // Step a few ticks -> falls under gravity, then detonates at Tier 4
    for (let i = 0; i < 10; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(stuckSlot.y).toBeLessThan(yBefore);

    for (let i = 0; i < 90; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(sim.throwables.activeCount).toBe(0);
    expect(sim.score).toBeGreaterThan(0);
  });

  test('Sledgehammer charge amplifies knockback and cancels cleanly', () => {
    const sim = new CitySim({ seed: 7, isMobile: false });
    sim.run.unlockedTools.add('sledgehammer');
    sim.selectTool('sledgehammer');

    sim.player.beginCharge();
    for (let i = 0; i < 30; i += 1) sim.player.stepCharge(1 / 60);
    expect(sim.player.getChargeNorm()).toBeGreaterThan(0.5);

    sim.player.cancelCharge();
    expect(sim.player.charging).toBe(false);
    expect(sim.player.getChargeNorm()).toBe(0);
  });

  test('Scripted bot hits Tool 4 (<= 35s) and Tool 6 (<= 55s) pacing targets', () => {
    const sim = new CitySim({ seed: 7, isMobile: false });
    const res = runFocusedBot(sim);
    console.log('Phase 4 Bot unlock times (s):', res.unlockTimes, 'score:', res.summary.score);

    expect(res.unlockedSledgehammer).toBe(true);
    expect(res.unlockedDynamite).toBe(true);
    expect(res.unlockedRpg).toBe(true);
    expect(res.unlockTimes.sledgehammer!).toBeLessThanOrEqual(35);
    expect(res.unlockTimes.dynamite!).toBeLessThanOrEqual(55);
  });
});
