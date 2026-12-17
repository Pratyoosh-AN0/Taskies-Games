import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import type { BranchKey, TowerId } from '../../src/data/towers';
import { runBot, type BotPolicy, type BotRunResult } from '../../src/sim/BotPlayer';
import { Simulation } from '../../src/sim/Simulation';

test('mixed bot beats Wave 5 boss and clears Wave 15 on >= 2/3 seeds while no mono tower clears Wave 15', () => {
  const seeds = [1, 2, 3];
  const mixedResults: BotRunResult[] = [];
  const monoResults: BotRunResult[] = [];

  for (const seed of seeds) {
    const sim = new Simulation(seed);
    const res = runBot(sim, 'mixed', { maxSeconds: 900 });
    mixedResults.push(res);
  }

  const towerIds: TowerId[] = ['dart', 'mortar', 'frost', 'tesla'];
  const branches: BranchKey[] = ['A', 'B'];

  for (const t of towerIds) {
    for (const b of branches) {
      const policy: BotPolicy = `mono:${t}:${b}`;
      for (const seed of seeds) {
        const sim = new Simulation(seed);
        const res = runBot(sim, policy, { maxSeconds: 900 });
        monoResults.push(res);
      }
    }
  }

  const outDir = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
  mkdirSync(path.resolve(outDir), { recursive: true });
  writeFileSync(
    path.resolve(outDir, 'balance-report.json'),
    JSON.stringify({ mixedResults, monoResults }, null, 2),
  );

  console.log('Mixed bot results:', JSON.stringify(mixedResults));
  console.log(
    'Mono summary:',
    JSON.stringify(
      monoResults.map((r) => ({
        policy: r.policy,
        seed: r.seed,
        wave: r.waveReached,
        won: r.won,
      })),
    ),
  );

  let mixedWins = 0;
  for (const res of mixedResults) {
    expect(res.bossKilledWave5, `Mixed bot seed ${res.seed} failed Wave 5 boss`).toBe(true);
    expect(res.waveReached, `Mixed bot seed ${res.seed} did not pass Wave 5`).toBeGreaterThanOrEqual(6);
    if (res.won) mixedWins += 1;
  }
  expect(mixedWins, 'Mixed bot must clear Wave 15 on at least 2 of 3 seeds').toBeGreaterThanOrEqual(2);

  for (const res of monoResults) {
    expect(
      res.won,
      `Mono policy ${res.policy} on seed ${res.seed} unexpectedly cleared all 15 waves`,
    ).toBe(false);
  }
});
