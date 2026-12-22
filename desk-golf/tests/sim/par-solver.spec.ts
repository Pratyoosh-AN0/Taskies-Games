import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { SafeStorage } from '@shell/headless';
import { HOLES } from '../../src/data/holes';
import { PHYSICS } from '../../src/data/physics';
import { ProgressStore, STORAGE_KEYS } from '../../src/data/progress';
import { getUtcDateKey, pickDailyHoleIndex } from '../../src/sim/DailySeed';
import { GhostRecorder, sampleGhost } from '../../src/sim/GhostRecorder';
import { solveHoleWithinPar } from '../../src/sim/ParSolver';

test('all src/sim and src/data modules have zero three, DOM, Math.random, or Date.now imports', () => {
  const dirs = [path.resolve('src/data'), path.resolve('src/sim')];
  for (const dir of dirs) {
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.ts')) continue;
      const src = fs.readFileSync(path.join(dir, file), 'utf8');
      expect(src).not.toMatch(/from\s+['"]three['"]/);
      expect(src).not.toMatch(/\bdocument\b|\bwindow\b|HTMLElement/);
      expect(src).not.toMatch(/Math\.random|Date\.now/);
    }
  }
});

test('ParSolver proves all 9 holes are sinkable within par in < 5s', () => {
  const t0 = performance.now();
  const rows: string[] = [];
  for (const hole of HOLES) {
    const res = solveHoleWithinPar(hole);
    rows.push(`H${hole.id} (${hole.name}): strokes=${res.strokes}/${hole.par}, solvable=${res.solvable}`);
    expect(res.solvable).toBe(true);
    expect(res.strokes).toBeLessThanOrEqual(hole.par);
  }
  const elapsedMs = performance.now() - t0;
  console.log(`ParSolver (${HOLES.length} holes) in ${elapsedMs.toFixed(1)} ms:\n${rows.join('\n')}`);
  expect(elapsedMs).toBeLessThan(5000);
});

test('DailySeed is deterministic per UTC date key and GhostRecorder records only while moving', () => {
  const key = getUtcDateKey(Date.UTC(2026, 11, 20));
  expect(key).toBe('20261220');
  const idxA = pickDailyHoleIndex(key, HOLES.length);
  const idxB = pickDailyHoleIndex(key, HOLES.length);
  expect(idxA).toBe(idxB);
  expect(idxA).toBeGreaterThanOrEqual(0);
  expect(idxA).toBeLessThan(HOLES.length);

  const rec = new GhostRecorder();
  rec.recordStep(1 / 60, 1, 2, false);
  expect(rec.getFrames()).toEqual([]);

  for (let i = 0; i < 60; i++) {
    rec.recordStep(1 / 60, i * 0.1, -i * 0.05, true);
  }
  const frames = rec.getFrames();
  expect(frames.length).toBeGreaterThan(0);
  expect(frames.length).toBeLessThanOrEqual(PHYSICS.maxGhostPoints * 2);
  const sampled = sampleGhost(frames, 0.25);
  expect(sampled).not.toBeNull();
});

test('ProgressStore isolates modes, prunes daily-pb to 7 days, and rejects corrupted data', () => {
  const storage = new SafeStorage(null);
  storage.setJson(STORAGE_KEYS.survivalPb, -5);
  storage.setJson(STORAGE_KEYS.campaign, { bad: 'shape' });
  const store = new ProgressStore(storage);
  expect(store.getSurvivalPb()).toBe(0);
  expect(store.getHoleRecord(1)).toBeNull();

  store.recordCourseHole(1, 2, 2);
  store.recordCourseHole(1, 1, 3);
  expect(store.getHoleRecord(1)).toEqual({ bestStrokes: 1, bestStars: 3 });

  for (let d = 10; d <= 19; d++) {
    store.recordDailyResult(`202612${d}`, 3, 2, 3);
  }
  const rawDaily = storage.getJson<Record<string, unknown>>(STORAGE_KEYS.dailyPb, {});
  expect(Object.keys(rawDaily).length).toBeLessThanOrEqual(7);
  expect(rawDaily['20261210']).toBeUndefined();
  expect(rawDaily['20261219']).toBeDefined();
});
