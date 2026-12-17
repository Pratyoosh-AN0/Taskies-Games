import { expect, test } from '@playwright/test';
import { MAP_DEFINITIONS, parseMap } from '../../src/data/maps';
import { RULES } from '../../src/data/rules';
import { Simulation } from '../../src/sim/Simulation';

function presetSim(seed = 1): Simulation {
  return new Simulation(seed, { presetMap: parseMap(MAP_DEFINITIONS.kitchen) });
}

function spawnAtDist(sim: Simulation, type: 'mouse' | 'robot' | 'boss', hp: number, dist: number): number {
  const stats = {
    ...sim.run.modifiers.resolveEnemyStats(type, 1),
    hp,
    speed: 0.0001, // nearly stationary for controlled tests
  };
  const uid = sim.enemies.spawn(stats)!;
  const rec = sim.enemies.getRecord(uid)!;
  rec.dist = dist;
  sim.enemies.update(0, () => {});
  return uid;
}

test('Dart branches: Gatling 2x fire rate & Sniper damage/range', () => {
  const simA = presetSim();
  simA.coins = 1000;
  const tL2 = simA.placeTower('dart', 4, 3)!;
  simA.upgradeTower(tL2.id);

  const simGat = presetSim();
  simGat.coins = 1000;
  const tGat = simGat.placeTower('dart', 4, 3)!;
  simGat.upgradeTower(tGat.id);
  simGat.chooseBranch(tGat.id, 'A');

  const pathDistTo43 = simA.board.pathCumDist[7];
  spawnAtDist(simA, 'boss', 5000, pathDistTo43);
  spawnAtDist(simGat, 'boss', 5000, pathDistTo43);

  for (let i = 0; i < 5 * 30; i += 1) {
    simA.step(1 / 30);
    simGat.step(1 / 30);
  }

  expect(tGat.shotCount).toBeGreaterThanOrEqual(tL2.shotCount * 1.9);

  // Sniper stats & long range
  const sniperStats = simA.run.modifiers.resolveTowerStats('dart', 3, 'B');
  expect(sniperStats.range).toBeCloseTo(4.75, 5);
  expect(sniperStats.damage).toBeCloseTo(8 * 1.6 * 3, 5);
});

test('Mortar branches: Big Bertha splash 1.8 & Napalm 24 burn damage over 3s', () => {
  const simL2 = presetSim();
  simL2.coins = 1000;
  const tL2 = simL2.placeTower('mortar', 4, 3)!;
  simL2.upgradeTower(tL2.id);

  const simBertha = presetSim();
  simBertha.coins = 1000;
  const tBertha = simBertha.placeTower('mortar', 4, 3)!;
  simBertha.upgradeTower(tBertha.id);
  simBertha.chooseBranch(tBertha.id, 'A');

  // Target at (3,3) -> pathCumDist[5]; splash bystander ~1.41 tiles away at (2,1)? Better: (3,3) and (3,4) are 1.0 apart, (4,5) is 2.23 away.
  // Use (3,1) [idx 3] and (3,2) + (3,3) [idx 5 is 2.0 away]. Or move enemy manually 1.5 units away!
  const u1 = spawnAtDist(simL2, 'boss', 5000, simL2.board.pathCumDist[7]);
  const u2 = spawnAtDist(simL2, 'robot', 1000, simL2.board.pathCumDist[7]);
  const r2 = simL2.enemies.getRecord(u2)!;
  const r1 = simL2.enemies.getRecord(u1)!;
  r2.x = r1.x + 1.5;
  r2.z = r1.z;
  r2.dist = 0; // behind r1 so mortar targets r1
  r2.progress = 0;

  const b1 = spawnAtDist(simBertha, 'boss', 5000, simBertha.board.pathCumDist[7]);
  const b2 = spawnAtDist(simBertha, 'robot', 1000, simBertha.board.pathCumDist[7]);
  const br2 = simBertha.enemies.getRecord(b2)!;
  const br1 = simBertha.enemies.getRecord(b1)!;
  br2.x = br1.x + 1.5;
  br2.z = br1.z;
  br2.dist = 0;
  br2.progress = 0;

  // Step 1.2s so mortar fires & shell lands, without moving r2 via updatePose overwriting manual x
  for (let i = 0; i < 36; i += 1) {
    simL2.towers.update(1 / 30, simL2.run.modifiers, simL2.enemies, simL2.projectiles, simL2.events, 1, () => {});
    simL2.projectiles.update(1 / 30, simL2.enemies, simL2.hazards, simL2.events, simL2.run.combatRng, 1, () => {});
    simBertha.towers.update(1 / 30, simBertha.run.modifiers, simBertha.enemies, simBertha.projectiles, simBertha.events, 1, () => {});
    simBertha.projectiles.update(1 / 30, simBertha.enemies, simBertha.hazards, simBertha.events, simBertha.run.combatRng, 1, () => {});
  }

  expect(r2.hp).toBe(1000); // L2 splash radius 1.0 misses 1.5 away
  expect(br2.hp).toBeLessThan(1000); // Big Bertha 1.8 hits 1.5 away

  // Napalm patch: 8 DPS over 3s = ~24 damage
  const simNap = presetSim();
  const targetUid = spawnAtDist(simNap, 'robot', 1000, simNap.board.pathCumDist[7]);
  const targetRec = simNap.enemies.getRecord(targetUid)!;
  simNap.hazards.spawn(targetRec.x, targetRec.z, 1.0, 8, 3.0);
  simNap.hazards.update(1 / 30, simNap.enemies);
  // Move target completely out of the 1.0-radius patch; burn status must continue dealing ~24 total dmg over 3s
  targetRec.x += 5.0;
  for (let i = 0; i < 95; i += 1) {
    simNap.hazards.update(1 / 30, simNap.enemies);
    simNap.enemies.updateBurn(1 / 30, simNap.events, 1, () => {});
  }
  const burnTaken = 1000 - targetRec.hp;
  expect(burnTaken).toBeGreaterThanOrEqual(22);
  expect(burnTaken).toBeLessThanOrEqual(25);

  // Napalm continuous burn stacks multiplicative +25% with Brittle and never burns air Paper Planes
  const simBrittleBurn = presetSim();
  const burnedRobot = spawnAtDist(simBrittleBurn, 'robot', 1000, simBrittleBurn.board.pathCumDist[7]);
  simBrittleBurn.enemies.applyBrittle(burnedRobot, 5.0);
  simBrittleBurn.enemies.applyBurn(burnedRobot, 8, 3.0);
  const planeStats = { ...simBrittleBurn.run.modifiers.resolveEnemyStats('plane', 1), hp: 200, speed: 0.0001 };
  const planeUid = simBrittleBurn.enemies.spawn(planeStats)!;
  simBrittleBurn.enemies.applyBurn(planeUid, 8, 3.0);
  expect(simBrittleBurn.enemies.getRecord(planeUid)!.burnTimer).toBe(0);
  for (let i = 0; i < 95; i += 1) {
    simBrittleBurn.enemies.updateBurn(1 / 30, simBrittleBurn.events, 1, () => {});
  }
  const brittleBurnTaken = 1000 - simBrittleBurn.enemies.getRecord(burnedRobot)!.hp;
  expect(brittleBurnTaken).toBeGreaterThanOrEqual(29);
  expect(brittleBurnTaken).toBeLessThanOrEqual(31);
  expect(simBrittleBurn.enemies.getRecord(planeUid)!.hp).toBe(200);
});

test('Frost branches: Deep Freeze stun & 50% boss slow (G1 max priority), Brittle +25% & timer isolation', () => {
  const sim = presetSim(7);
  sim.coins = 1000;
  const frostDF = sim.placeTower('frost', 4, 3)!;
  sim.upgradeTower(frostDF.id);
  sim.chooseBranch(frostDF.id, 'A');

  // Spawn multiple mice so 20% stun procs cleanly
  const mice: number[] = [];
  for (let k = 0; k < 10; k += 1) {
    mice.push(spawnAtDist(sim, 'mouse', 500, sim.board.pathCumDist[7]));
  }
  let sawStun = false;
  for (let i = 0; i < 6 * 30; i += 1) {
    sim.step(1 / 30);
    for (const uid of mice) {
      const r = sim.enemies.getRecord(uid);
      if (r && r.stunTimer > 0) sawStun = true;
    }
  }
  expect(sawStun).toBe(true);

  // Boss 50% slow must NOT be downgraded by regular 35% Frost slow (G1)
  const simG1 = presetSim(42);
  const bossUid = spawnAtDist(simG1, 'boss', 5000, simG1.board.pathCumDist[7]);
  const bossRec = simG1.enemies.getRecord(bossUid)!;
  simG1.enemies.applySlow(bossUid, 0.5, 1.0);
  simG1.enemies.applySlow(bossUid, 0.35, 1.5);
  expect(bossRec.slowStrength).toBe(0.5);
  expect(bossRec.slowTimer).toBe(1.0);

  // Brittle +25% damage from all sources (including Napalm) and regular slow doesn't clear brittleTimer
  simG1.enemies.applyBrittle(bossUid, 1.5);
  simG1.enemies.applySlow(bossUid, 0.35, 1.5);
  expect(bossRec.brittleTimer).toBe(1.5);

  const hpBefore = bossRec.hp;
  const dealt = simG1.enemies.damage(bossUid, 100, simG1.events, 1, () => {});
  expect(dealt).toBe(125);
  expect(hpBefore - bossRec.hp).toBe(125);
});

test('Tesla branches: 3 vs 6 chain targets (0.7x falloff) and Overload 4th-shot stun + 70% sell', () => {
  const sim3 = presetSim();
  sim3.coins = 1000;
  sim3.placeTower('tesla', 4, 3);

  const sim6 = presetSim();
  sim6.coins = 1000;
  const t6 = sim6.placeTower('tesla', 4, 3)!;
  sim6.upgradeTower(t6.id);
  sim6.chooseBranch(t6.id, 'A');

  const baseDist = sim3.board.pathCumDist[6];
  const u3: number[] = [];
  const u6: number[] = [];
  for (let i = 0; i < 6; i += 1) {
    // Space 0.6 units apart along path within jumpRadius 1.6
    u3.push(spawnAtDist(sim3, 'robot', 1000, baseDist + i * 0.5));
    u6.push(spawnAtDist(sim6, 'robot', 1000, baseDist + i * 0.5));
  }

  sim3.step(1 / 30);
  sim6.step(1 / 30);

  const hits3 = u3.filter((uid) => (sim3.enemies.getRecord(uid)?.hp ?? 1000) < 1000).length;
  const hits6 = u6.filter((uid) => (sim6.enemies.getRecord(uid)?.hp ?? 1000) < 1000).length;
  expect(hits3).toBe(3);
  expect(hits6).toBe(6);

  // Check 0.7x falloff on Tesla L1 (14 -> 9.8 -> 6.86)
  const dmgSorted = u3
    .map((uid) => 1000 - sim3.enemies.getRecord(uid)!.hp)
    .filter((d) => d > 0)
    .sort((a, b) => b - a);
  expect(dmgSorted[0]).toBeCloseTo(14, 2);
  expect(dmgSorted[1]).toBeCloseTo(9.8, 2);
  expect(dmgSorted[2]).toBeCloseTo(6.86, 2);

  // Overload: every 4th shot stuns (0.3s on boss)
  const simOv = presetSim();
  simOv.coins = 1000;
  const tOv = simOv.placeTower('tesla', 4, 3)!;
  simOv.upgradeTower(tOv.id);
  simOv.chooseBranch(tOv.id, 'B');
  const bossUid = spawnAtDist(simOv, 'boss', 5000, simOv.board.pathCumDist[7]);
  const bossRec = simOv.enemies.getRecord(bossUid)!;

  for (let i = 0; i < 100; i += 1) {
    simOv.step(1 / 30);
    if (tOv.shotCount === 4) break;
  }
  expect(tOv.shotCount).toBe(4);
  expect(bossRec.stunTimer).toBeGreaterThan(0.2);
  expect(bossRec.stunTimer).toBeLessThanOrEqual(0.31);

  // 70% sell refund after upgrades (150 + 120 + 225 = 495 -> floor(0.7 * 495) = 346)
  const expectedRefund = Math.floor(tOv.spent * RULES.sellRefund);
  const coinsBefore = simOv.coins;
  const refund = simOv.sellTower(tOv.id);
  expect(refund).toBe(expectedRefund);
  expect(simOv.coins).toBe(coinsBefore + expectedRefund);
  expect(simOv.towers.count).toBe(0);
});

test('Tesla targeting maximizes chain damage across clusters & endpoints, falling back to First on ties', () => {
  const sim = presetSim();
  sim.coins = 1000;
  const tower = sim.placeTower('tesla', 4, 3)!;

  // Spawn all 4 enemies first, then position them manually so spawnAtDist() doesn't reset soloRec pose
  const soloFront = spawnAtDist(sim, 'robot', 500, sim.board.pathCumDist[8]);
  const c1 = spawnAtDist(sim, 'robot', 500, sim.board.pathCumDist[5]);
  const c2 = spawnAtDist(sim, 'robot', 500, sim.board.pathCumDist[5]);
  const c3 = spawnAtDist(sim, 'robot', 500, sim.board.pathCumDist[5]);
  const soloRec = sim.enemies.getRecord(soloFront)!;
  const r1 = sim.enemies.getRecord(c1)!;
  const r2 = sim.enemies.getRecord(c2)!;
  const r3 = sim.enemies.getRecord(c3)!;
  soloRec.x = tower.x + 1.8;
  soloRec.z = tower.z;
  soloRec.progress = 0.9;
  r1.x = tower.x - 1.5;
  r1.z = tower.z;
  r1.progress = 0.4;
  r2.x = tower.x - 1.5;
  r2.z = tower.z + 0.6;
  r2.progress = 0.42;
  r3.x = tower.x - 1.5;
  r3.z = tower.z - 0.6;
  r3.progress = 0.38;

  // Prevent sim.enemies.update from snapping manual test positions back to path
  sim.towers.update(1 / 30, sim.run.modifiers, sim.enemies, sim.projectiles, sim.events, 1, () => {});
  expect(soloRec.hp).toBe(500);
  expect(r1.hp).toBeLessThan(500);
  expect(r2.hp).toBeLessThan(500);
  expect(r3.hp).toBeLessThan(500);

  // Endpoint vs middle: line of 3 spaced 1.5 apart (middle only chains 2; endpoint chains all 3)
  const simLine = presetSim();
  simLine.coins = 1000;
  const tLine = simLine.placeTower('tesla', 4, 3)!;
  const eLeft = spawnAtDist(simLine, 'robot', 500, simLine.board.pathCumDist[5]);
  const eMid = spawnAtDist(simLine, 'robot', 500, simLine.board.pathCumDist[5]);
  const eRight = spawnAtDist(simLine, 'robot', 500, simLine.board.pathCumDist[5]);
  const rl = simLine.enemies.getRecord(eLeft)!;
  const rm = simLine.enemies.getRecord(eMid)!;
  const rr = simLine.enemies.getRecord(eRight)!;
  rl.x = tLine.x - 1.5;
  rl.z = tLine.z;
  rl.progress = 0.3;
  rm.x = tLine.x;
  rm.z = tLine.z;
  rm.progress = 0.95; // Highest progress is middle, but starting there only hits 2 targets!
  rr.x = tLine.x + 1.5;
  rr.z = tLine.z;
  rr.progress = 0.6;

  simLine.towers.update(
    1 / 30,
    simLine.run.modifiers,
    simLine.enemies,
    simLine.projectiles,
    simLine.events,
    1,
    () => {},
  );
  // All 3 take damage because Tesla chose an endpoint instead of middle
  expect(rl.hp).toBeLessThan(500);
  expect(rm.hp).toBeLessThan(500);
  expect(rr.hp).toBeLessThan(500);
  // Symmetric tie between left & right endpoints preserves First (rr has higher progress -> gets 100% hit)
  expect(500 - rr.hp).toBeCloseTo(14, 2);
});
