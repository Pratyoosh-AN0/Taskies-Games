import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { SafeStorage } from '@shell/headless';
import { ProgressStore, STORAGE_KEYS } from '../../src/data/progress';
import { DEFAULT_SKIN_ID, SKINS, isSkinUnlocked } from '../../src/data/skins';
import { STAGES } from '../../src/data/stages';
import { getHintResult, solveStage } from '../../src/sim/BfsSolver';
import { DAILY_FLOORS, generateDailyGauntlet, hashDailySeed } from '../../src/sim/DailySeed';
import { formatSeedTag, generateEndlessStage, generateRandomDropStage, getTierSpec } from '../../src/sim/EndlessGenerator';

test.describe('EndlessGenerator, DailySeed, Hint & ProgressStore (node-sim)', () => {
  test('Phase 4 & 5 headless modules have zero three or DOM imports', () => {
    const files = [
      path.resolve('src/data/skins.ts'),
      path.resolve('src/data/progress.ts'),
      path.resolve('src/sim/EndlessGenerator.ts'),
      path.resolve('src/sim/DailySeed.ts'),
    ];
    for (const file of files) {
      const src = fs.readFileSync(file, 'utf8');
      expect(src).not.toMatch(/from\s+['"]three['"]/);
      expect(src).not.toMatch(/\bdocument\b|\bwindow\b|HTMLElement/);
      if (file.endsWith('EndlessGenerator.ts')) {
        expect(src).not.toMatch(/Math\.random|Date\.now/);
      }
    }
  });

  test('EndlessGenerator is deterministic for identical seed and floor', () => {
    const a = generateEndlessStage(424242, 4);
    const b = generateEndlessStage(424242, 4);
    expect(a.par).toBe(b.par);
    expect(a.stage.layers).toEqual(b.stage.layers);
    expect(a.stage.bridgeGroups).toEqual(b.stage.bridgeGroups);
    expect(a.stage.switches).toEqual(b.stage.switches);
  });

  test('EndlessGenerator produces 100% BFS-solvable stages across 20 seeds & all Floors 1-10 in <10ms avg', () => {
    const timings: number[] = [];

    for (let s = 1; s <= 20; s++) {
      const seed = s * 9713 + 17;
      for (let floor = 1; floor <= 10; floor++) {
        const t0 = performance.now();
        const res = generateEndlessStage(seed, floor);
        const dt = performance.now() - t0;
        timings.push(dt);

        const spec = getTierSpec(floor);
        expect(res.stage.layers.length).toBe(spec.layerCount);

        const sol = solveStage(res.stage);
        expect(sol.solvable).toBe(true);
        expect(res.par).toBe(sol.totalMoves);
        expect(res.stage.bridgeGroups?.length ?? 0).toBeLessThanOrEqual(2);
      }
    }

    timings.sort((a, b) => a - b);
    const avgMs = timings.reduce((a, b) => a + b, 0) / timings.length;
    const p95Ms = timings[Math.floor(timings.length * 0.95)];
    const maxMs = timings[timings.length - 1];
    console.log(
      `EndlessGenerator (${timings.length} floors across 1-10): avg=${avgMs.toFixed(2)} ms, p95=${p95Ms.toFixed(2)} ms, max=${maxMs.toFixed(2)} ms`,
    );
    expect(avgMs).toBeLessThan(10);
  });

  test('DailySeed is deterministic, salted separately from Endless, and all 3 floors are BFS-solvable', () => {
    const g1 = generateDailyGauntlet('20261219');
    const g2 = generateDailyGauntlet('20261219');
    expect(g1.seed).toBe(g2.seed);
    expect(g1.seed).not.toBe(20261219);
    expect(hashDailySeed('20261219')).toBe(g1.seed);
    expect(g1.stages.length).toBe(DAILY_FLOORS.length);
    expect(g1.stages).toEqual(g2.stages);

    for (const s of g1.stages) {
      const sol = solveStage(s);
      expect(sol.solvable).toBe(true);
      expect(s.par).toBe(sol.totalMoves);
    }
  });

  test('getHintResult distinguishes SOLVABLE, SOFTLOCKED, and NODE_CAP cleanly', () => {
    // Solvable Stage 1
    const s1 = STAGES[0];
    const h1 = getHintResult(s1, 0, { x: s1.layers[0].spawn.x, z: s1.layers[0].spawn.z, orientation: 'UPRIGHT' }, 0);
    expect(h1.status).toBe('SOLVABLE');

    // Stage 10 Layer 2 with bridgeMask=0 -> SOFTLOCKED
    const s10 = STAGES[9];
    const hSoft = getHintResult(
      s10,
      1,
      { x: s10.layers[1].spawn.x, z: s10.layers[1].spawn.z, orientation: 'UPRIGHT' },
      0,
    );
    expect(hSoft).toEqual({ status: 'SOFTLOCKED' });

    // Solvable Stage 12 with tiny maxNodes=2 -> NODE_CAP (never mislabeled SOFTLOCKED)
    const s12 = STAGES[11];
    const hCap = getHintResult(
      s12,
      0,
      { x: s12.layers[0].spawn.x, z: s12.layers[0].spawn.z, orientation: 'UPRIGHT' },
      0,
      2,
    );
    expect(hCap).toEqual({ status: 'NODE_CAP' });
  });

  test('ProgressStore is monotonic, keeps Campaign/Endless/Daily isolated, prunes daily-pb to 7 days, and rejects locked skins', () => {
    const storage = new SafeStorage(null);
    const store = new ProgressStore(storage);

    expect(store.getTotalStars()).toBe(0);
    expect(store.getSelectedSkin()).toBe(DEFAULT_SKIN_ID);
    expect(store.setSelectedSkin('obsidian-damascus')).toBe(false);
    expect(store.getSelectedSkin()).toBe(DEFAULT_SKIN_ID);

    store.recordCampaignClear(1, 7, 3);
    store.recordCampaignClear(1, 15, 1);
    expect(store.getStageProgress(1)).toEqual({
      cleared: true,
      bestMoves: 7,
      stars: 3,
    });

    // Endless & Daily isolation
    expect(store.recordEndlessFloor(5)).toBe(5);
    expect(store.recordEndlessFloor(3)).toBe(5);
    expect(store.recordDailyClear('20261219', 40)).toBe(40);
    expect(store.recordDailyClear('20261219', 55)).toBe(40);
    expect(store.recordDailyClear('20261219', 34)).toBe(34);
    expect(store.getDailyBest('20261219')).toBe(34);
    expect(store.getTotalStars()).toBe(3);

    // Bounded daily-pb (max 7 entries)
    for (let d = 10; d <= 18; d++) {
      store.recordDailyClear(`202612${d}`, 30 + d);
    }
    const rawDaily = storage.getJson<Record<string, number>>(STORAGE_KEYS.dailyPb, {});
    expect(Object.keys(rawDaily).length).toBeLessThanOrEqual(7);
    expect(rawDaily['20261210']).toBeUndefined();
    expect(rawDaily['20261218']).toBe(48);

    // Unlock Brushed Titanium at 9★
    store.recordCampaignClear(2, 9, 3);
    store.recordCampaignClear(3, 28, 3);
    expect(store.getTotalStars()).toBe(9);
    expect(isSkinUnlocked('brushed-titanium', 9)).toBe(true);
    expect(store.setSelectedSkin('brushed-titanium')).toBe(true);
    expect(store.getSelectedSkin()).toBe('brushed-titanium');

    // Tampered storage with locked/invalid skin falls back to oxidized-copper
    const tamperedStorage = new SafeStorage(null);
    tamperedStorage.setJson(STORAGE_KEYS.skin, 'obsidian-damascus');
    const tamperedStore = new ProgressStore(tamperedStorage);
    expect(tamperedStore.getSelectedSkin()).toBe(DEFAULT_SKIN_ID);

    expect(SKINS.map((s) => s.requiredStars)).toEqual([0, 9, 18, 27]);
  });

  test('generateRandomDropStage is deterministic, formats #XXXX seed tags, and is 100% BFS-solvable across 20 seeds', () => {
    expect(formatSeedTag(0x0a3f)).toBe('#0A3F');
    const r1 = generateRandomDropStage(0xdeadbeef);
    const r2 = generateRandomDropStage(0xdeadbeef);
    expect(r1.par).toBe(r2.par);
    expect(r1.stage.layers).toEqual(r2.stage.layers);
    expect(r1.stage.name).toContain('#BEEF');

    for (let i = 1; i <= 20; i++) {
      const seed = (i * 2654435761) >>> 0;
      const res = generateRandomDropStage(seed);
      expect(res.stage.layers.length).toBeGreaterThanOrEqual(1);
      expect(res.stage.layers.length).toBeLessThanOrEqual(3);
      expect(res.stage.bridgeGroups?.length ?? 0).toBeLessThanOrEqual(2);
      const sol = solveStage(res.stage);
      expect(sol.solvable).toBe(true);
      expect(res.par).toBe(sol.totalMoves);
    }
  });
});
