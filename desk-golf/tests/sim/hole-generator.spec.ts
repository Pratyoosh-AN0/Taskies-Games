import { expect, test } from '@playwright/test';
import { generateProceduralHole } from '../../src/sim/HoleGenerator';
import { solveHoleWithinPar } from '../../src/sim/ParSolver';

test('HoleGenerator produces 50 diverse, solvable, low-fallback Hole-1 layouts', () => {
  const archetypes = new Set<string>();
  const fingerprints = new Set<string>();
  let fallbackCount = 0;
  let totalMs = 0;
  let maxMs = 0;

  for (let i = 0; i < 50; i++) {
    const seed = (0x12345678 + Math.imul(i + 1, 2654435761)) >>> 0;
    const t0 = performance.now();
    const gen = generateProceduralHole(seed, 1);
    const dt = performance.now() - t0;
    totalMs += dt;
    if (dt > maxMs) maxMs = dt;

    archetypes.add(gen.archetype);
    fingerprints.add(gen.fingerprint);
    if (gen.usedFallback) fallbackCount += 1;

    // 100% 3D solvability check
    const sol = solveHoleWithinPar(gen.hole);
    expect(sol.solvable).toBe(true);
    expect(sol.strokes).toBeLessThanOrEqual(gen.hole.par);

    // Zero tee/cup clipping into ink/bumpers
    for (const pt of [gen.hole.tee, gen.hole.cup]) {
      expect(Math.abs(pt.x)).toBeLessThan(gen.hole.halfWidth - 0.25);
      expect(Math.abs(pt.z)).toBeLessThan(gen.hole.halfDepth - 0.25);
    }
  }

  const fallbackRate = fallbackCount / 50;
  const avgMs = totalMs / 50;
  console.log(
    `HoleGenerator 50-seed stats: archetypes=${archetypes.size}/6 (${[...archetypes].join(', ')}), uniqueFingerprints=${fingerprints.size}/50, fallback=${fallbackCount}/50 (${(fallbackRate * 100).toFixed(1)}%), avgMs=${avgMs.toFixed(2)}, maxMs=${maxMs.toFixed(2)}`,
  );

  expect(archetypes.size).toBeGreaterThanOrEqual(5);
  expect(fallbackRate).toBeLessThan(0.1);
  expect(fingerprints.size).toBeGreaterThanOrEqual(45);
});
