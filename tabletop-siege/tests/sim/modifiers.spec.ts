import { expect, test } from '@playwright/test';
import { ENEMIES } from '../../src/data/enemies';
import { RULES } from '../../src/data/rules';
import { TOWERS } from '../../src/data/towers';
import { ACTS, WAVES } from '../../src/data/waves';
import { RunModifiers } from '../../src/sim/RunModifiers';

test('RunModifiers resolves stats without mutating frozen src/data exports', () => {
  const mods = new RunModifiers();

  expect(Object.isFrozen(TOWERS)).toBe(true);
  expect(Object.isFrozen(TOWERS.dart)).toBe(true);
  expect(Object.isFrozen(ENEMIES)).toBe(true);
  expect(Object.isFrozen(RULES)).toBe(true);
  expect(Object.isFrozen(WAVES)).toBe(true);

  expect(() => {
    (TOWERS.dart as { damage: number }).damage = 999;
  }).toThrow();

  mods.add({
    id: 'relic-dart-2x',
    scope: 'tower',
    filter: 'dart',
    stat: 'damage',
    op: 'mul',
    value: 2,
  });

  const dartL1 = mods.resolveTowerStats('dart', 1);
  expect(dartL1.damage).toBe(16);
  expect(TOWERS.dart.damage).toBe(8);

  const mortarL1 = mods.resolveTowerStats('mortar', 1);
  expect(mortarL1.damage).toBe(TOWERS.mortar.damage);

  mods.add({
    id: 'enemy-hp-plus',
    scope: 'enemy',
    filter: 'mouse',
    stat: 'hp',
    op: 'mul',
    value: 1.5,
  });
  const mouseW1 = mods.resolveEnemyStats('mouse', 1);
  expect(mouseW1.hp).toBe(Math.round(Math.round(ENEMIES.mouse.hp * ACTS[0].hpMult) * 1.5));
  expect(ENEMIES.mouse.hp).toBe(30);

  mods.add({
    id: 'econ-coins',
    scope: 'economy',
    stat: 'startCoins',
    op: 'add',
    value: 50,
  });
  mods.add({
    id: 'econ-clear-base',
    scope: 'economy',
    stat: 'waveClearBonusBase',
    op: 'add',
    value: 10,
  });
  mods.add({
    id: 'econ-clear-per-wave',
    scope: 'economy',
    stat: 'waveClearBonusPerWave',
    op: 'mul',
    value: 2,
  });
  const econ = mods.resolveEconomy();
  expect(econ.startCoins).toBe(RULES.startCoins + 50);
  expect(econ.waveClearBonusBase).toBe(RULES.waveClearBonusBase + 10);
  expect(econ.waveClearBonusPerWave).toBe(RULES.waveClearBonusPerWave * 2);
  expect(RULES.startCoins).toBe(200);

  // Act bountyMult scaling (Wave 8 = Act 2, Wave 12 = Act 3)
  const robotW8 = mods.resolveEnemyStats('robot', 8);
  const robotW12 = mods.resolveEnemyStats('robot', 12);
  expect(robotW8.bounty).toBe(Math.round(ENEMIES.robot.bounty * ACTS[1].bountyMult));
  expect(robotW12.bounty).toBe(Math.round(ENEMIES.robot.bounty * ACTS[2].bountyMult));
  expect(ENEMIES.robot.bounty).toBe(18);
});
