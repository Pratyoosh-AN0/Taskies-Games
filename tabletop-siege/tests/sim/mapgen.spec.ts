import { expect, test } from '@playwright/test';
import { countPathTurns, generateMap, hasPathBlobOrSelfTouch } from '../../src/data/mapGenerator';
import { mapSignature, parseMap } from '../../src/data/maps';
import { createSeededRandom, hashSeed } from '../../src/sim/rng';
import { Simulation } from '../../src/sim/Simulation';

test('seeds 1..500 satisfy generator constraints and fallback rate <= 5%', () => {
  let fallbacks = 0;
  let totalPathLen = 0;
  let minPathLen = Infinity;
  let maxPathLen = 0;

  for (let seed = 1; seed <= 500; seed += 1) {
    const rng = createSeededRandom(hashSeed(seed, 'map'));
    const res = generateMap(rng);
    if (res.fallback) fallbacks += 1;

    const { map } = res;
    totalPathLen += map.path.length;
    minPathLen = Math.min(minPathLen, map.path.length);
    maxPathLen = Math.max(maxPathLen, map.path.length);

    expect(map.cols).toBe(12);
    expect(map.rows).toBe(8);
    expect(map.spawn.c).toBe(0);
    expect(map.spawn.r).toBeGreaterThanOrEqual(1);
    expect(map.spawn.r).toBeLessThanOrEqual(6);
    expect(map.end.c).toBe(11);
    expect(map.end.r).toBeGreaterThanOrEqual(1);
    expect(map.end.r).toBeLessThanOrEqual(6);

    expect(map.path.length).toBeGreaterThanOrEqual(28);
    expect(map.path.length).toBeLessThanOrEqual(36);
    expect(countPathTurns(map.path)).toBeGreaterThanOrEqual(5);
    expect(hasPathBlobOrSelfTouch(map.path)).toBe(false);

    let scenery = 0;
    for (let r = 0; r < map.rows; r += 1) {
      for (let c = 0; c < map.cols; c += 1) {
        if (map.tiles[r][c] === 'scenery') scenery += 1;
      }
    }
    expect(scenery).toBeGreaterThanOrEqual(4);
    expect(scenery).toBeLessThanOrEqual(6);

    // Must re-validate cleanly via parseMap
    const reparsed = parseMap({ id: map.id, name: map.name, rows: map.rawRows });
    expect(mapSignature(reparsed)).toBe(mapSignature(map));
  }

  const fallbackRate = fallbacks / 500;
  const avgPathLen = totalPathLen / 500;
  console.log(
    `Map generator across 500 seeds: avgLen=${avgPathLen.toFixed(2)} (min=${minPathLen}, max=${maxPathLen}), fallbacks=${fallbacks}/500 (${(fallbackRate * 100).toFixed(2)}%)`,
  );
  expect(fallbackRate).toBeLessThanOrEqual(0.05);
});

test('generation is deterministic per seed, distinct across seeds 1 & 2, and locked mid-run', () => {
  const sim1 = new Simulation(1);
  const sim1Again = new Simulation(1);
  const sim2 = new Simulation(2);

  expect(sim1.board.signature).toBe(sim1Again.board.signature);
  expect(sim1.board.signature).not.toBe(sim2.board.signature);

  const initialSig = sim1.board.signature;
  const ranked = sim1.board.rankedBuildableTiles(2.5);
  sim1.placeTower('dart', ranked[0].c, ranked[0].r);
  sim1.placeTower('dart', ranked[1].c, ranked[1].r);
  sim1.placeTower('dart', ranked[2].c, ranked[2].r);

  for (let w = 0; w < 3; w += 1) {
    sim1.callWave();
    for (let i = 0; i < 60 * 30; i += 1) {
      sim1.step(1 / 30);
      if (sim1.waves.canCall) break;
    }
  }

  expect(sim1.waves.currentWaveNumber).toBeGreaterThanOrEqual(3);
  expect(sim1.board.signature).toBe(initialSig);
});
