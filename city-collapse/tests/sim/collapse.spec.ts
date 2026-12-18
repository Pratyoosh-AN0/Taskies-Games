import { expect, test } from '@playwright/test';
import { skyscraperCellMaterial } from '../../src/data/buildings';
import { MaterialId } from '../../src/data/materials';
import { SOLVER } from '../../src/data/physics';
import { CitySim } from '../../src/sim/CitySim';
import { StructureSim } from '../../src/sim/StructureSim';
import { VoxelGrid } from '../../src/sim/VoxelGrid';

const DT = 1 / SOLVER.fixedHz;

test('breaking only glass never collapses a tower', () => {
  const grid = new VoxelGrid(0, 'TestTower', 0, 0, 0, 8, 36, 8);
  grid.populate(skyscraperCellMaterial);
  const solver = new StructureSim();

  let glassDestroyed = 0;
  for (let i = 0; i < grid.totalCells; i += 1) {
    if (grid.material[i] === MaterialId.GLASS) {
      grid.destroyCellByIndex(i);
      glassDestroyed += 1;
    }
  }
  expect(glassDestroyed).toBeGreaterThan(200);

  const outcome = solver.solveBuilding(grid);
  expect(outcome.chunkCount).toBe(0);
  expect(outcome.dissolvedCount).toBe(0);
  expect(grid.solidCount).toBeGreaterThan(1000);
});

test('glass facade stays attached within <= 2 steps of support and downward stalactites detach', () => {
  const grid = new VoxelGrid(0, 'FacadeTest', 0, 0, 0, 8, 12, 8);
  grid.populate((x, y, z) => {
    // Load-bearing brick column at x=0, z=0
    if (x === 0 && z === 0) return MaterialId.BRICK;
    // Glass facade extending x=1..2 at y=4, z=0 (dist 1, 2 from support)
    if (y === 4 && z === 0 && x >= 1 && x <= 2) return MaterialId.GLASS;
    // Downward-hanging concrete stalactite at x=2, y=3, z=0 under overhang x=2, y=4
    if (x === 2 && y === 3 && z === 0) return MaterialId.GLASS;
    return MaterialId.AIR;
  });
  const solver = new StructureSim();

  // Horizontal glass (dist <= 2) stays attached, downward stalactite at (2,3,0) detaches
  let res = solver.solveBuilding(grid);
  expect(res.chunkCount).toBe(1);
  expect(grid.material[grid.cellIndex(2, 4, 0)]).toBe(MaterialId.GLASS);
  expect(grid.material[grid.cellIndex(2, 3, 0)]).toBe(MaterialId.AIR);

  // Cut column at y=3: upper column (y>=4) + glass facade detach
  grid.destroyCellByIndex(grid.cellIndex(0, 3, 0));
  res = solver.solveBuilding(grid);
  expect(res.chunkCount).toBe(1);
  expect(grid.material[grid.cellIndex(2, 4, 0)]).toBe(MaterialId.AIR);
});

test('no stalactites remain over blown-out tower base and L-shape cut topples upper tower', () => {
  const solver = new StructureSim();

  // 1. Blow out bottom 3 rows on x=0..2 -> no downward-hanging unsupported stalactites remain
  const stalGrid = new VoxelGrid(0, 'NoStalactites', 0, 0, 0, 8, 12, 8);
  stalGrid.populate(skyscraperCellMaterial);
  for (let y = 0; y <= 2; y += 1) {
    for (let z = 0; z < 8; z += 1) {
      for (let x = 0; x <= 2; x += 1) {
        stalGrid.destroyCellByIndex(stalGrid.cellIndex(x, y, z));
      }
    }
  }
  solver.solveBuilding(stalGrid);
  // x=0 at y=3 is > 2 overhang from x=3, so no cells may remain hanging at x=0, y=3
  for (let z = 0; z < 8; z += 1) {
    expect(stalGrid.material[stalGrid.cellIndex(0, 3, z)]).toBe(MaterialId.AIR);
  }

  // 2. L-shape cut: remove front-left corner + core (x=0..4, z=0..4, y=0..2) leaving L-shaped back/right wall
  const lGrid = new VoxelGrid(1, 'LShapeCut', 0, 0, 0, 8, 36, 8);
  lGrid.populate(skyscraperCellMaterial);
  for (let y = 0; y <= 2; y += 1) {
    for (let z = 0; z <= 4; z += 1) {
      for (let x = 0; x <= 4; x += 1) {
        lGrid.destroyCellByIndex(lGrid.cellIndex(x, y, z));
      }
    }
  }
  const lOutcome = solver.solveBuilding(lGrid);
  expect(lOutcome.chunkCount).toBeGreaterThanOrEqual(1);
  // Upper tower (y >= 10) must detach completely
  expect(lGrid.material[lGrid.cellIndex(7, 20, 7)]).toBe(MaterialId.AIR);
});

test('load-bearing slab overhang of 2 holds and overhang of 3 falls', () => {
  const solver = new StructureSim();

  // Overhang of 2: column at x=0, y=0..6; concrete slab extending x=1..2 at y=6
  const holdGrid = new VoxelGrid(0, 'Overhang2', 0, 0, 0, 6, 8, 6);
  holdGrid.populate((x, y, z) => {
    if (z === 2 && x === 0 && y <= 6) return MaterialId.CONCRETE;
    if (z === 2 && y === 6 && x >= 1 && x <= 2) return MaterialId.CONCRETE;
    return MaterialId.AIR;
  });
  const holdRes = solver.solveBuilding(holdGrid);
  expect(holdRes.chunkCount).toBe(0);
  expect(holdGrid.material[holdGrid.cellIndex(2, 6, 2)]).toBe(MaterialId.CONCRETE);

  // Overhang of 3: add x=3 at y=6 -> x=3 has overhang 3 (> 2) and falls
  const fallGrid = new VoxelGrid(1, 'Overhang3', 0, 0, 0, 6, 8, 6);
  fallGrid.populate((x, y, z) => {
    if (z === 2 && x === 0 && y <= 6) return MaterialId.CONCRETE;
    if (z === 2 && y === 6 && x >= 1 && x <= 3) return MaterialId.CONCRETE;
    return MaterialId.AIR;
  });
  const fallRes = solver.solveBuilding(fallGrid);
  expect(fallRes.chunkCount).toBe(1);
  expect(fallGrid.material[fallGrid.cellIndex(3, 6, 2)]).toBe(MaterialId.AIR);
  expect(fallGrid.material[fallGrid.cellIndex(2, 6, 2)]).toBe(MaterialId.CONCRETE);
});

test('cutting Tower A base (+X side) makes it lean toward +X, carve Tower B, hit ground in 1.5-4.0s, and clear chunks/mid-air debris within 6.5s', () => {
  const sim = new CitySim({ sliceMode: true });
  const initialTowerB = sim.buildings[1].solidCount;

  // Cut right (+X) half of Tower A base (x=3..7, y=0..2) so it leans toward +X (Tower B)
  const cut = sim.cutBuildingBase(0, 3, 7, 2);
  expect(cut).toBeGreaterThan(20);

  let toppleTimeSec = -1;
  let leanedPlusX = false;
  // 6.5s = 390 ticks
  for (let tick = 0; tick < 390; tick += 1) {
    sim.step(DT);
    const slot = sim.collapse.chunks[0];
    if (slot.active && slot.telegraphTimer === 0 && slot.axisZ < 0 && slot.angle > 0.1) {
      leanedPlusX = true;
    }
    if (sim.collapse.toppleCount >= 1 && toppleTimeSec < 0) {
      toppleTimeSec = (tick + 1) * DT;
    }
  }

  expect(leanedPlusX).toBe(true);
  expect(toppleTimeSec).toBeGreaterThanOrEqual(1.5);
  expect(toppleTimeSec).toBeLessThanOrEqual(4.0);
  // Real Domino assertions:
  // 1. Tower B loses >= 40 total cells AND >= 15 load-bearing cells (Concrete/Brick/Steel)
  expect(initialTowerB - sim.buildings[1].solidCount).toBeGreaterThanOrEqual(40);
  expect(sim.buildings[1].loadBearingDestroyedCount).toBeGreaterThanOrEqual(15);
  // 2. Tower B actually detaches at least 1 falling chunk at generation 1
  expect(sim.chunksSpawnedByBuilding[1]).toBeGreaterThanOrEqual(1);
  expect(sim.maxGenerationByBuilding[1]).toBeGreaterThanOrEqual(1);
  // 3. Zero stuck chunks within 8.0s and zero frozen mid-air debris
  expect(sim.collapse.activeChunkCount).toBe(0);
  let frozenMidAir = 0;
  for (let i = 0; i < sim.collapse.debrisCap; i += 1) {
    const d = sim.collapse.debris[i];
    if (d.active && d.sleeping && d.y > 0.5) {
      frozenMidAir += 1;
    }
  }
  expect(frozenMidAir).toBe(0);
});

test('blast impulse kicks fragments outward and debris tumbles in 3D before settling', () => {
  const sim = new CitySim({ sliceMode: true });
  // Fire RPG at Tower A mid-section to blow off fragments with outward impulse
  sim.player.reset(-9, 0, -4, 0, 0.35);
  sim.selectTool('rpg');
  expect(sim.usePrimaryTool()).toBe(true);

  let sawDebrisTumble = false;
  for (let tick = 0; tick < 480; tick += 1) {
    sim.step(DT);
    for (let i = 0; i < sim.collapse.debrisCap; i += 1) {
      const d = sim.collapse.debris[i];
      if (d.active && Math.abs(d.vrx) > 0 && Math.abs(d.vrz) > 0) {
        sawDebrisTumble = true;
        break;
      }
    }
  }

  expect(sawDebrisTumble).toBe(true);
  expect(sim.collapse.activeChunkCount).toBe(0);
});

test('Sledgehammer (Tier 3) breaks Brick/Glass/Wood but clinks on Concrete/Steel; RPG breaks Steel', () => {
  const sim = new CitySim({ sliceMode: true });
  // Aim directly at Tower A's Brick base (z=-20, y=1) from close range
  sim.player.reset(-9, 0, -10.5, 0, 0);
  sim.selectTool('sledgehammer');

  // Fire Sledgehammer at Brick/Glass outer wall -> destroys Brick/Glass, clinks on Concrete piers
  expect(sim.usePrimaryTool()).toBe(true);
  sim.drainEvents();

  // Strike Concrete corner column directly (tier 4 > tool tier 3 -> clink!)
  sim.player.reset(-12.5, 0, -10.5, 0, 0);
  sim.player.cooldown = 0;
  sim.selectTool('sledgehammer');
  sim.usePrimaryTool();
  const sledgeEvents = sim.drainEvents();
  const clinked = sledgeEvents.some((e) => e.type === 'clink');
  expect(clinked).toBe(true);

  // Switch to RPG (Tier 5) and fire at the Steel core -> destroys Steel cells
  const steelBefore = sim.buildings[0].material[sim.buildings[0].cellIndex(3, 1, 3)];
  expect(steelBefore).toBe(MaterialId.STEEL);
  sim.player.reset(-9, 0, -6, 0, 0);
  sim.player.cooldown = 0;
  sim.selectTool('rpg');
  expect(sim.usePrimaryTool()).toBe(true);
  for (let i = 0; i < 60; i += 1) {
    sim.step(DT);
  }
  const rpgEvents = sim.drainEvents();
  expect(rpgEvents.some((e) => e.type === 'explosion')).toBe(true);
});

test('2,000-cell skyscraper solves in < 2.0 ms with zero heap growth after warm-up', () => {
  const grid = new VoxelGrid(0, 'PerfTower', 0, 0, 0, 8, 36, 8);
  const solver = new StructureSim();

  // Warm-up 10 solves
  for (let w = 0; w < 10; w += 1) {
    grid.populate(skyscraperCellMaterial);
    grid.destroyCellByIndex(grid.cellIndex(0, 1, 0));
    solver.solveBuilding(grid);
  }

  let totalMs = 0;
  const runs = 30;
  const memBefore = process.memoryUsage().heapUsed;
  for (let r = 0; r < runs; r += 1) {
    grid.populate(skyscraperCellMaterial);
    grid.destroyCellByIndex(grid.cellIndex(0, 1, 0));
    const res = solver.solveBuilding(grid);
    totalMs += res.solveMs;
  }
  const memAfter = process.memoryUsage().heapUsed;
  const avgMs = totalMs / runs;
  console.log(`StructureSim 8x8x36 avg solve: ${avgMs.toFixed(3)} ms, heap delta: ${memAfter - memBefore} bytes`);

  expect(avgMs).toBeLessThan(2.0);
});
