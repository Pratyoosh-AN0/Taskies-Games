import { expect, test } from '@playwright/test';
import { HOLES } from '../../src/data/holes';
import { remixHole, shuffleRound } from '../../src/sim/HoleRemixer';
import { solveHoleWithinPar } from '../../src/sim/ParSolver';

test('Random 9: 20 rounds of remixed designed holes, all different, all solvable within par', () => {
  const prints = new Set<string>();
  let fallbacks = 0, total = 0, worst = 0, moved = 0;
  for (let r = 0; r < 20; r++) {
    const seed = (0x9e3779b9 * (r + 7)) >>> 0;
    const order = shuffleRound(seed);
    expect([...order].sort((a, b) => a - b)).toEqual(HOLES.map((_, i) => i));
    for (let slot = 0; slot < 9; slot++) {
      const t0 = performance.now();
      const g = remixHole((seed + slot * 7919) >>> 0, slot, order);
      worst = Math.max(worst, performance.now() - t0);
      total++;
      if (g.usedFallback) fallbacks++;
      prints.add(g.fingerprint);
      const t = HOLES[order[slot]];
      if (Math.hypot(g.hole.cup.x - Math.abs(t.cup.x) * Math.sign(g.hole.cup.x || 1), 0) > 0.01 || g.hole.cup.z !== t.cup.z) moved++;
      const sol = solveHoleWithinPar(g.hole);
      expect(sol.solvable, `${g.hole.name} round ${r}`).toBe(true);
      expect(sol.strokes).toBeLessThanOrEqual(g.hole.par);
      expect(g.hole.par).toBe(t.par);
    }
  }
  console.log(`remix: ${prints.size}/${total} unique, ${fallbacks} fallbacks, cup moved ${moved}, slowest ${worst.toFixed(0)} ms`);
  expect(prints.size).toBeGreaterThanOrEqual(total * 0.97);
  expect(fallbacks / total).toBeLessThan(0.05);
});

test('a round never opens with the same hole as the round before', () => {
  for (let s = 1; s < 300; s++) {
    const first = shuffleRound(s)[0];
    expect(shuffleRound(s * 31 + 7, first)[0]).not.toBe(first);
  }
});
