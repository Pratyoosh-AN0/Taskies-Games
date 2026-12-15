import { expect, test } from '@playwright/test';
import { healthColor, healthFrac } from '../../src/sim/health';
import { Simulation } from '../../src/sim/Simulation';

test('healthFrac and healthColor thresholds transition green -> yellow -> red', () => {
  expect(healthFrac(100, 100)).toBe(1);
  expect(healthColor(1)).toBe('green');
  expect(healthColor(0.61)).toBe('green');
  expect(healthColor(0.6)).toBe('yellow');
  expect(healthColor(0.31)).toBe('yellow');
  expect(healthColor(0.3)).toBe('red');
  expect(healthColor(0.1)).toBe('red');

  const sim = new Simulation(1);
  const stats = sim.run.modifiers.resolveEnemyStats('robot', 1);
  const uid = sim.enemies.spawn(stats)!;
  const rec = sim.enemies.getRecord(uid)!;

  expect(healthFrac(rec.hp, rec.maxHp)).toBe(1);
  sim.enemies.damage(uid, rec.maxHp * 0.5, sim.events, 1, () => {});
  const frac50 = healthFrac(rec.hp, rec.maxHp);
  expect(frac50).toBeCloseTo(0.5, 2);
  expect(healthColor(frac50)).toBe('yellow');

  sim.enemies.damage(uid, rec.maxHp * 0.3, sim.events, 1, () => {});
  const frac20 = healthFrac(rec.hp, rec.maxHp);
  expect(frac20).toBeCloseTo(0.2, 2);
  expect(healthColor(frac20)).toBe('red');
});
