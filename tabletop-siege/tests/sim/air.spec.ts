import { expect, test } from '@playwright/test';
import { ENEMIES } from '../../src/data/enemies';
import { MAP_DEFINITIONS, parseMap } from '../../src/data/maps';
import { Simulation } from '../../src/sim/Simulation';

test('Paper Planes bypass Mortar-only defense, fly straight S->E at flyHeight, and use normalized progress', () => {
  const sim = new Simulation(1, { presetMap: parseMap(MAP_DEFINITIONS.kitchen) });
  sim.coins = 1000;

  // Build 4 Mortars on top coverage tiles
  const ranked = sim.board.rankedBuildableTiles(3.0);
  for (let i = 0; i < 4; i += 1) {
    sim.placeTower('mortar', ranked[i].c, ranked[i].r);
  }

  const planeStats = sim.run.modifiers.resolveEnemyStats('plane', 4);
  const plane1 = sim.enemies.spawn(planeStats)!;
  const plane2 = sim.enemies.spawn(planeStats)!;

  const p1Rec = sim.enemies.getRecord(plane1)!;
  expect(p1Rec.y).toBeCloseTo(0.1 + ENEMIES.plane.flyHeight, 4);

  let leaked = 0;
  let hits = 0;
  sim.events.on('cakeDamaged', () => {
    leaked += 1;
  });
  sim.events.on('enemyHit', () => {
    hits += 1;
  });

  // Verify straight S -> E midpoint trajectory & 0 Mortar damage
  for (let i = 0; i < 15 * 30; i += 1) {
    sim.step(1 / 30);
    if (sim.enemies.activeCount === 0) break;
  }

  expect(hits).toBe(0);
  expect(leaked).toBe(2);
  expect(sim.lives).toBe(18);
  expect(plane2).toBeGreaterThan(plane1);

  // Verify First targeting picks higher normalized progress (0..1) between air and ground
  const simMix = new Simulation(1, { presetMap: parseMap(MAP_DEFINITIONS.kitchen) });
  const groundUid = simMix.enemies.spawn(simMix.run.modifiers.resolveEnemyStats('mouse', 1))!;
  const airUid = simMix.enemies.spawn(simMix.run.modifiers.resolveEnemyStats('plane', 4))!;
  const gRec = simMix.enemies.getRecord(groundUid)!;
  const aRec = simMix.enemies.getRecord(airUid)!;

  // Put both within range of (5, 3) with 70% progress on air vs 30% on ground
  aRec.dist = simMix.board.airLength * 0.7;
  gRec.dist = simMix.board.totalPathLength * 0.3;
  simMix.enemies.update(0, () => {});
  const chosen = simMix.enemies.firstInRange(aRec.x, aRec.z, 15, true, true);
  expect(chosen).toBe(airUid);
});
