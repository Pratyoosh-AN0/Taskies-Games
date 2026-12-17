import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { expect, test } from '@playwright/test';
import { runBot, type BotRunResult } from '../../src/sim/BotPlayer';
import { Simulation } from '../../src/sim/Simulation';

test('5-seed balance audit: first-time novice loses or barely scrapes by while experienced player thrives', () => {
  const seeds = [1, 2, 3, 4, 5];
  const noviceResults: BotRunResult[] = [];
  const experiencedResults: BotRunResult[] = [];

  for (const seed of seeds) {
    noviceResults.push(runBot(new Simulation(seed), 'novice'));
    experiencedResults.push(runBot(new Simulation(seed), 'experienced'));
  }

  const noviceWins = noviceResults.filter((r) => r.won).length;
  const expWins = experiencedResults.filter((r) => r.won).length;
  const noviceAvgWave =
    noviceResults.reduce((s, r) => s + r.waveReached, 0) / noviceResults.length;
  const expAvgWave =
    experiencedResults.reduce((s, r) => s + r.waveReached, 0) / experiencedResults.length;

  const report = {
    noviceResults,
    experiencedResults,
    summary: {
      noviceWins,
      noviceAvgWave,
      expWins,
      expAvgWave,
    },
  };

  const outDir = process.env.UPDATE_ARTIFACTS === '1' ? 'artifacts' : 'test-results';
  const outPath = `${outDir}/phase5-balance-report.json`;
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(report, null, 2));

  console.log('Phase 5 5-seed summary:', JSON.stringify(report.summary));

  expect(noviceWins).toBeLessThanOrEqual(1);
  expect(expWins).toBeGreaterThanOrEqual(3);
  expect(expAvgWave).toBeGreaterThan(noviceAvgWave);
});
