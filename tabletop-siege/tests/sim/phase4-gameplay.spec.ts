import { expect, test } from '@playwright/test';
import { ENEMIES } from '../../src/data/enemies';
import { MAP_DEFINITIONS, parseMap } from '../../src/data/maps';
import { clampDifficulty, difficultyLabel, MERGE_RULES } from '../../src/data/rules';
import { TOWERS } from '../../src/data/towers';
import { waveDefinitionFor, wavePreview } from '../../src/data/waves';
import { Simulation } from '../../src/sim/Simulation';
import {
  loadSave,
  recordEndlessBestWave,
  resetMemoryFallbackForTests,
  setDifficultySetting,
  type StorageLike,
} from '../../src/systems/Storage';

function presetSim(seed = 1, difficulty = 1.0): Simulation {
  return new Simulation(seed, { presetMap: parseMap(MAP_DEFINITIONS.kitchen), difficulty });
}

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

test('Difficulty slider scales enemy HP & speed via RunModifiers without mutating src/data', () => {
  expect(clampDifficulty(0.5)).toBe(0.75);
  expect(clampDifficulty(1.8)).toBe(1.5);
  expect(clampDifficulty(1.23)).toBe(1.25);
  expect(difficultyLabel(0.75)).toBe('Relaxed');
  expect(difficultyLabel(1.0)).toBe('Normal');
  expect(difficultyLabel(1.25)).toBe('Hard');
  expect(difficultyLabel(1.5)).toBe('Nightmare');

  const simEasy = presetSim(1, 0.75);
  const simNorm = presetSim(1, 1.0);
  const simHard = presetSim(1, 1.5);

  const easyMouse = simEasy.run.modifiers.resolveEnemyStats('mouse', 1);
  const normMouse = simNorm.run.modifiers.resolveEnemyStats('mouse', 1);
  const hardMouse = simHard.run.modifiers.resolveEnemyStats('mouse', 1);

  expect(normMouse.hp).toBe(ENEMIES.mouse.hp);
  expect(easyMouse.hp).toBe(Math.round(ENEMIES.mouse.hp * 0.75));
  expect(hardMouse.hp).toBe(Math.round(ENEMIES.mouse.hp * 1.5));
  expect(hardMouse.speed).toBeCloseTo(ENEMIES.mouse.speed * 1.1, 5);

  // Frozen src/data untouched
  expect(ENEMIES.mouse.hp).toBe(30);
  expect(Object.isFrozen(ENEMIES)).toBe(true);
});

test('Tower merging consolidates Lv1->Lv2, grants merge stars up to max 2, preserves stars on branch upgrade, and avoids sell exploits', () => {
  const sim = presetSim(1);
  sim.coins = 2000;
  const tiles = sim.board.rankedBuildableTiles(2.5);

  const d1 = sim.placeTower('dart', tiles[0].c, tiles[0].r)!;
  const d2 = sim.placeTower('dart', tiles[1].c, tiles[1].r)!;
  const m1 = sim.placeTower('mortar', tiles[2].c, tiles[2].r)!;

  expect(sim.towers.canMerge(d1.id, m1.id)).toBe(false);
  expect(sim.towers.canMerge(d1.id, d2.id)).toBe(true);

  let mergedEvt = false;
  const off = sim.events.on('towerMerge', () => {
    mergedEvt = true;
  });

  // Lv1 + Lv1 -> Lv2 (no star yet), frees tiles[1]
  expect(sim.mergeTowers(d1.id, d2.id)).toBe(true);
  expect(mergedEvt).toBe(true);
  expect(d1.level).toBe(2);
  expect(d1.mergeRank).toBe(0);
  expect(sim.towers.isOccupied(tiles[1].c, tiles[1].r)).toBe(false);
  expect(d1.spent).toBe(TOWERS.dart.cost * 2);

  // Place & upgrade another Dart to Lv2, then merge -> Lv2 ★ (mergeRank 1)
  const d3 = sim.placeTower('dart', tiles[1].c, tiles[1].r)!;
  expect(sim.upgradeTower(d3.id)).toBe(true);
  expect(sim.mergeTowers(d1.id, d3.id)).toBe(true);
  expect(d1.level).toBe(2);
  expect(d1.mergeRank).toBe(1);

  const star1Stats = sim.run.modifiers.resolveTowerStats('dart', d1.level, d1.branch, d1.mergeRank);
  const lv2Stats = sim.run.modifiers.resolveTowerStats('dart', 2, undefined, 0);
  expect(star1Stats.damage).toBeCloseTo(lv2Stats.damage * MERGE_RULES.damageMultPerRank, 5);
  expect(star1Stats.rate).toBeCloseTo(lv2Stats.rate * MERGE_RULES.rateMultPerRank, 5);
  expect(star1Stats.range).toBeCloseTo(lv2Stats.range + MERGE_RULES.rangeAddPerRank, 5);

  // Guardrail 1: upgrading Lv 2 ★ to Lv 3 Branch A preserves mergeRank = 1
  expect(sim.chooseBranch(d1.id, 'A')).toBe(true);
  expect(d1.level).toBe(3);
  expect(d1.branch).toBe('A');
  expect(d1.mergeRank).toBe(1);

  // Merge two Lv 3 ★ -> Lv 3 ★★ (mergeRank 2)
  const d4 = sim.placeTower('dart', tiles[3].c, tiles[3].r)!;
  const d5 = sim.placeTower('dart', tiles[4].c, tiles[4].r)!;
  sim.upgradeTower(d4.id);
  sim.upgradeTower(d5.id);
  sim.mergeTowers(d4.id, d5.id);
  sim.chooseBranch(d4.id, 'A');
  expect(sim.mergeTowers(d1.id, d4.id)).toBe(true);
  expect(d1.mergeRank).toBe(2);

  // Cannot exceed maxMergeRank 2
  const d6 = sim.placeTower('dart', tiles[5].c, tiles[5].r)!;
  sim.upgradeTower(d6.id);
  sim.chooseBranch(d6.id, 'A');
  expect(sim.towers.canMerge(d1.id, d6.id)).toBe(false);

  // Sell refund never exceeds 70% of actual spent coins
  expect(sim.sellRefund(d1.id)).toBe(Math.floor(d1.spent * 0.7));
  off();
});

test('3 Bosses: Jack-in-the-box spring hop, Blimp air immunity + double-threshold escorts, Titan spawns', () => {
  // Wave 5: boss (hop event & 1.5x burst)
  const simHop = presetSim(1);
  const hopEvents: string[] = [];
  simHop.events.on('bossAbility', (e) => hopEvents.push(`${e.bossId}:${e.kind}`));
  simHop.enemies.spawn(simHop.run.modifiers.resolveEnemyStats('boss', 5));
  for (let i = 0; i < 6 * 30; i += 1) {
    simHop.step(1 / 30);
  }
  expect(hopEvents).toContain('boss:hop');

  // Wave 10: Clockwork Zeppelin flies air (Mortar ignores it) & single Sniper hit crossing both thresholds triggers both escort waves (4 planes)
  const simBlimp = presetSim(2);
  simBlimp.coins = 5000;
  const mTile = simBlimp.board.rankedBuildableTiles(3.0)[0];
  simBlimp.placeTower('mortar', mTile.c, mTile.r);

  const blimpUid = simBlimp.enemies.spawn(
    simBlimp.run.modifiers.resolveEnemyStats('boss_blimp', 10),
  )!;
  const blimpRec = simBlimp.enemies.getRecord(blimpUid)!;
  expect(blimpRec.movement).toBe('air');
  expect(simBlimp.bossInfo().bossId).toBe('boss_blimp');
  expect(simBlimp.bossInfo().bossName).toBe('Clockwork Zeppelin');

  const hpBeforeMortar = blimpRec.hp;
  for (let i = 0; i < 90; i += 1) {
    simBlimp.step(1 / 30);
  }
  expect(blimpRec.hp).toBe(hpBeforeMortar); // Mortar never hits Clockwork Zeppelin

  // Single massive hit drops Blimp below 33% -> both 66% and 33% thresholds trigger -> 4 planes total
  simBlimp.enemies.damage(blimpUid, blimpRec.maxHp * 0.72, simBlimp.events, 10, () => {});
  simBlimp.enemies.processBossAbilities(simBlimp.run.modifiers, 10, simBlimp.events);
  expect(simBlimp.enemies.pools.plane.filter((r) => r.active).length).toBe(4);

  // Wave 15: Clockwork Tin Titan crossing both thresholds spawns both 70% and 35% waves (8 mice + 12 marbles)
  const simTitan = presetSim(3);
  const titanUid = simTitan.enemies.spawn(
    simTitan.run.modifiers.resolveEnemyStats('boss_golem', 15),
  )!;
  const titanRec = simTitan.enemies.getRecord(titanUid)!;
  simTitan.enemies.damage(titanUid, titanRec.maxHp * 0.72, simTitan.events, 15, () => {});
  simTitan.enemies.processBossAbilities(simTitan.run.modifiers, 15, simTitan.events);
  expect(simTitan.enemies.pools.mouse.filter((r) => r.active).length).toBe(8);
  expect(simTitan.enemies.pools.marble.filter((r) => r.active).length).toBe(12);
});

test('Endless mode continues from Wave 15 win, generates rotating bosses at W20/W25, and persists endlessBestWave', () => {
  const w16 = wavePreview(16)!;
  const w20 = wavePreview(20)!;
  const w25 = wavePreview(25)!;
  const w30 = wavePreview(30)!;
  expect(w16.wave).toBe(16);
  expect(w16.spike).toBe('surge');
  expect(w20.isBoss).toBe(true);
  expect(w25.isBoss).toBe(true);
  expect(w30.isBoss).toBe(true);
  expect(waveDefinitionFor(20)!.groups[0].enemy).toBe('boss');
  expect(waveDefinitionFor(25)!.groups[0].enemy).toBe('boss_blimp');
  expect(waveDefinitionFor(30)!.groups[0].enemy).toBe('boss_golem');

  const sim = presetSim(1);
  sim.state = 'won';
  expect(sim.continueEndless()).toBe(true);
  expect(sim.state).toBe('build');
  expect(sim.waves.endlessMode).toBe(true);
  expect(sim.waves.currentWaveNumber).toBe(16);

  // Storage endlessBestWave & difficulty persistence
  resetMemoryFallbackForTests();
  const mem = createMemoryStorage();
  setDifficultySetting(1.35, mem);
  const res1 = recordEndlessBestWave(18, mem);
  expect(res1.bestWave).toBe(18);
  expect(res1.isNewBest).toBe(true);
  const resLower = recordEndlessBestWave(16, mem);
  expect(resLower.bestWave).toBe(18);
  expect(resLower.isNewBest).toBe(false);
  expect(loadSave(mem).settings.difficulty).toBe(1.35);
});
