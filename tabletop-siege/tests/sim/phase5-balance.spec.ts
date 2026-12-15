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
    noviceResults.push(runBot(new Simulation(seed, { difficulty: 1.0 }), 'novice'));
    experiencedResults.push(runBot(new Simulation(seed, { difficulty: 1.0 }), 'experienced'));
  }

  // Spot-check difficulty slider endpoints (0.75x Relaxed vs 1.50x Nightmare) on Seed 2
  const relaxedRes = runBot(new Simulation(2, { difficulty: 0.75 }), 'experienced');
  const nightmareRes = runBot(new Simulation(2, { difficulty: 1.5 }), 'experienced');

  const noviceWins = noviceResults.filter((r) => r.won).length;
  const expWins = experiencedResults.filter((r) => r.won).length;
  const noviceAvgWave =
    noviceResults.reduce((s, r) => s + r.waveReached, 0) / noviceResults.length;
  const expAvgWave =
    experiencedResults.reduce((s, r) => s + r.waveReached, 0) / experiencedResults.length;

  const report = {
    noviceResults,
    experiencedResults,
    difficultySpotCheck: {
      relaxed: relaxedRes,
      nightmare: nightmareRes,
    },
    summary: {
      noviceWins,
      noviceAvgWave,
      expWins,
      expAvgWave,
    },
  };

  const outPath = 'artifacts/phase5-balance-report.json';
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(report, null, 2));

  console.log('Phase 5 5-seed summary:', JSON.stringify(report.summary));
  console.log(
    'Difficulty spot check (Seed 2):',
    JSON.stringify({
      relaxed: { won: relaxedRes.won, wave: relaxedRes.waveReached, lives: relaxedRes.livesLeft },
      nightmare: {
        won: nightmareRes.won,
        wave: nightmareRes.waveReached,
        lives: nightmareRes.livesLeft,
      },
    }),
  );

  expect(noviceWins).toBeLessThanOrEqual(1);
  expect(expWins).toBeGreaterThanOrEqual(3);
  expect(expAvgWave).toBeGreaterThan(noviceAvgWave);
  expect(relaxedRes.won).toBe(true);
  expect(relaxedRes.livesLeft).toBeGreaterThanOrEqual(nightmareRes.livesLeft);
});
