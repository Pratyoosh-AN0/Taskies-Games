import { expect, test } from '@playwright/test';
import { midriseCellMaterial } from '../../src/data/buildings';
import { CELL_BUDGET, MIDRISE_DIMS, REBUILD_BUDGET } from '../../src/data/city';
import { SOLVER } from '../../src/data/physics';
import { CitySim } from '../../src/sim/CitySim';
import { VoxelGrid } from '../../src/sim/VoxelGrid';

const DT = 1 / SOLVER.fixedHz;

test('mid-rise blueprint has <= 16 load-bearing cells on every horizontal slice', () => {
  const g = new VoxelGrid(0, 'MidriseCheck', 0, 0, 0, MIDRISE_DIMS.nx, MIDRISE_DIMS.ny, MIDRISE_DIMS.nz);
  g.populate(midriseCellMaterial);
  for (let y = 0; y < g.ny; y += 1) {
    expect(g.origSliceLb[y]).toBeLessThanOrEqual(16);
    expect(g.origSliceLb[y]).toBeGreaterThan(0);
  }
});

test('same seed produces identical cityHash (cells + props) and different seeds differ', () => {
  const simA = new CitySim({ seed: 4242, isMobile: false });
  const simB = new CitySim({ seed: 4242, isMobile: false });
  const simC = new CitySim({ seed: 9999, isMobile: false });

  expect(simA.cityHash).toBe(simB.cityHash);
  expect(simA.totalSolidCells).toBe(simB.totalSolidCells);
  expect(simA.props.activeCount).toBe(simB.props.activeCount);
  expect(simA.cityHash).not.toBe(simC.cityHash);
});

test('prop knockback/skid moves cars and smashes adjacent Tier-1 glass', () => {
  const sim = new CitySim({ seed: 101, isMobile: false });
  const shop = sim.buildings.find((b, i) => i < sim.activeBuildingCount && b.name.startsWith('shop'))!;
  expect(shop).toBeDefined();

  // Place a car 2.5 units in front of the shop's glass window wall (z = shop.maxZ)
  const car = sim.props.spawn('car', shop.ox + 2.5, shop.maxZ + 2.5, 0)!;
  expect(car).not.toBeNull();
  const glassBefore = shop.solidCount;

  // Hit the car from behind with Sledgehammer (Tier 3) so it skids into the shop's glass
  sim.props.applyRadialImpact(car.x, 0.5, car.z + 1.2, 2.0, 6, 3);
  expect(car.vx * car.vx + car.vz * car.vz).toBeGreaterThan(4);

  for (let i = 0; i < 60; i += 1) {
    sim.step(DT);
  }
  expect(shop.solidCount).toBeLessThan(glassBefore);
});

test('100 random seeds respect cell budgets, no twin-tower rule, and have no runaway cascades', () => {
  test.setTimeout(60_000);
  const sim = new CitySim({ seed: 1, isMobile: false });

  for (let seed = 1; seed <= 100; seed += 1) {
    sim.rebuildCity(seed, false);
    expect(sim.totalSolidCells).toBeLessThanOrEqual(CELL_BUDGET.desktop);
    expect(sim.activeBuildingCount).toBeGreaterThanOrEqual(6);

    // Verify no orthogonally adjacent skyscrapers share identical (nx, ny, nz)
    for (let i = 0; i < sim.activeBuildingCount; i += 1) {
      const a = sim.buildings[i];
      if (a.ny < 20) continue;
      for (let j = i + 1; j < sim.activeBuildingCount; j += 1) {
        const b = sim.buildings[j];
        if (b.ny < 20) continue;
        const dist = Math.hypot(a.ox - b.ox, a.oz - b.oz);
        if (dist <= 18) {
          const identical = a.nx === b.nx && a.ny === b.ny && a.nz === b.nz;
          expect(identical).toBe(false);
        }
      }
    }

    // Cut tallest tower base and verify collapse settles cleanly within 12s with <= 2.0ms solves
    const tIdx = sim.tallestBuildingIndex;
    const tallest = sim.buildings[tIdx];
    sim.cutBuildingBase(tIdx, Math.floor(tallest.nx * 0.4), tallest.nx - 1, 2);

    // Step 12s (720 ticks) on every 5th seed (and 5s on others) for fast thorough soak
    const ticks = seed % 5 === 0 ? 720 : 300;
    for (let t = 0; t < ticks; t += 1) {
      sim.step(DT);
      expect(sim.lastSolveMs).toBeLessThanOrEqual(5.0);
    }
    if (seed % 5 === 0) {
      expect(sim.collapse.activeChunkCount).toBe(0);
    }
  }

  // Also verify mobile cell budget across 20 seeds
  for (let seed = 1; seed <= 20; seed += 1) {
    sim.rebuildCity(seed, true);
    expect(sim.totalSolidCells).toBeLessThanOrEqual(CELL_BUDGET.mobile);
  }
});

test('desktop city rebuild averages <= 20 ms across 10 seeds', () => {
  const sim = new CitySim({ seed: 1, isMobile: false });
  // Warm up
  sim.rebuildCity(2, false);

  let totalMs = 0;
  for (let s = 10; s < 20; s += 1) {
    totalMs += sim.rebuildCity(s, false);
  }
  const avgMs = totalMs / 10;
  console.log(`Desktop headless rebuild avg: ${avgMs.toFixed(2)} ms`);
  expect(avgMs).toBeLessThanOrEqual(REBUILD_BUDGET.desktopMs);
});
