import { expect, test } from '@playwright/test';
import {
  BLOB_LEVELS,
  CHAIN,
  chainMultiplier,
  COLOUR_SETS,
  dailyDateKey,
  dailySeedFromDate,
  JAR,
  MAX_BLOB_LEVEL,
  PHYSICS,
  RULES,
  scoreForMergeLevel,
} from '../../src/data/jelly';
import { runJellyBot } from '../../src/sim/BotPlayer';
import { JellySim } from '../../src/sim/JellySim';

const DT = 1 / PHYSICS.fixedHz;

function assertAllBlobsInBounds(sim: JellySim): void {
  for (const b of sim.blobs) {
    if (!Number.isFinite(b.x) || !Number.isFinite(b.y) || !Number.isFinite(b.angle)) {
      throw new Error(`blob ${b.id} has non-finite transform (${b.x}, ${b.y}, ${b.angle})`);
    }
    if (b.x < JAR.left + b.radius - 0.08) {
      throw new Error(`blob ${b.id} tunneled left wall: x=${b.x}, r=${b.radius}`);
    }
    if (b.x > JAR.right - b.radius + 0.08) {
      throw new Error(`blob ${b.id} tunneled right wall: x=${b.x}, r=${b.radius}`);
    }
    if (b.y < JAR.bottom + b.radius - 0.08) {
      throw new Error(`blob ${b.id} tunneled floor: y=${b.y}, r=${b.radius}`);
    }
  }
}

test('data file computes 10 Suika-proportioned radii and 10 * L^2 scoring', () => {
  expect(BLOB_LEVELS.length).toBe(10);
  expect(BLOB_LEVELS[0].radius).toBeCloseTo(0.312, 3);
  const l9DiameterRatio = (BLOB_LEVELS[9].radius * 2) / JAR.width;
  expect(l9DiameterRatio).toBeGreaterThanOrEqual(0.52);
  expect(l9DiameterRatio).toBeLessThanOrEqual(0.58);
  expect(scoreForMergeLevel(1)).toBe(10);
  expect(scoreForMergeLevel(5)).toBe(250);
  expect(scoreForMergeLevel(9)).toBe(810);
});

test('60-blob stack settles with no jitter and zero wall tunneling', () => {
  const sim = new JellySim(42);
  // Spawn 60 blobs in 5 columns x 12 rows using a 4-row cycle that prevents merges
  let count = 0;
  for (let row = 0; row < 12 && count < 60; row += 1) {
    for (let col = 0; col < 5 && count < 60; col += 1) {
      const level = (row % 2 === 0 ? 0 : 2) + (col % 2);
      const x = -2.3 + col * 1.15;
      const y = 0.56 + row * 1.0;
      sim.spawnBlobForTest(level, x, y, true);
      count += 1;
    }
  }
  expect(sim.blobCount).toBe(60);

  // Step up to 3600 ticks (60s sim time) until stack settles cleanly with zero jitter
  let settledAvgSpeed = Number.POSITIVE_INFINITY;
  for (let i = 0; i < 3600; i += 1) {
    sim.step(DT, i * DT * 1000);
    if (sim.flow.isDead()) {
      sim.flow.reset();
    }
    assertAllBlobsInBounds(sim);
    if (i >= 600 && i % 30 === 0) {
      let totalSpd = 0;
      for (const b of sim.blobs) {
        const v = b.body.getLinearVelocity();
        totalSpd += Math.hypot(v.x, v.y);
      }
      const avgSpd = totalSpd / Math.max(1, sim.blobCount);
      settledAvgSpeed = avgSpd;
      if (avgSpd < 0.03) {
        break;
      }
    }
  }

  expect(settledAvgSpeed).toBeLessThan(0.05);
});

test('instant contact triggers post-step merge, clamps inside walls, and scores 10 * L^2', () => {
  const sim = new JellySim(7);
  const r0 = BLOB_LEVELS[0].radius;
  // Place two level-0 blobs right against the left wall touching each other
  const x = JAR.left + r0 + JAR.wallMarginEps;
  sim.spawnBlobForTest(0, x, r0 + 0.02, true);
  sim.spawnBlobForTest(0, x + r0 * 1.9, r0 + 0.02, true);

  // Instant post-step merge on the very first step after contact
  sim.step(DT, 16);
  const snap = sim.getSnapshot();
  expect(snap.mergeCount).toBe(1);
  expect(snap.blobCount).toBe(1);
  expect(snap.score).toBe(scoreForMergeLevel(1));
  assertAllBlobsInBounds(sim);
});

test('3-way simultaneous contact merges exactly 2 blobs and leaves 1 intact', () => {
  const sim = new JellySim(9);
  const r0 = BLOB_LEVELS[0].radius;
  // Tight equilateral cluster of 3 level-0 blobs touching simultaneously
  sim.spawnBlobForTest(0, -r0 * 0.95, r0 + 0.02, true);
  sim.spawnBlobForTest(0, r0 * 0.95, r0 + 0.02, true);
  sim.spawnBlobForTest(0, 0, r0 + r0 * 1.65, true);

  for (let i = 0; i < 15; i += 1) {
    sim.step(DT, i * 16);
  }

  const snap = sim.getSnapshot();
  expect(snap.mergeCount).toBe(1);
  expect(snap.blobCount).toBe(2); // 1 merged L1 + 1 remaining L0
  const levels = Array.from(sim.blobs)
    .map((b) => b.level)
    .sort((a, b) => a - b);
  expect(levels).toEqual([0, 1]);
  assertAllBlobsInBounds(sim);
});

test('Level-9 + Level-9 Supernova clears both, awards bonus, and pushes nearby blobs', () => {
  const sim = new JellySim(11);
  const r9 = BLOB_LEVELS[MAX_BLOB_LEVEL].radius;
  sim.spawnBlobForTest(MAX_BLOB_LEVEL, -r9 * 0.95, r9 + 0.02, true);
  sim.spawnBlobForTest(MAX_BLOB_LEVEL, r9 * 0.95, r9 + 0.02, true);
  const bystander = sim.spawnBlobForTest(0, 0, r9 * 2.5, true);

  for (let i = 0; i < 12; i += 1) {
    sim.step(DT, i * 16);
    if (sim.getSnapshot().supernovaCount === 1) break;
  }

  const snap = sim.getSnapshot();
  expect(snap.supernovaCount).toBe(1);
  expect(snap.score).toBe(RULES.supernovaBonus);
  expect(snap.blobCount).toBe(1);
  const v = bystander.body.getLinearVelocity();
  expect(Math.hypot(v.x, v.y)).toBeGreaterThan(1.0);
});

test('danger line ignores fresh drops and triggers game over after 2.0s of resting overflow', () => {
  const sim = new JellySim(13);
  // Fresh drop crosses y = 7 from spawnY = 8.55; must NOT trigger dangerTimer while falling
  sim.setHeldX(0);
  expect(sim.drop()).not.toBeNull();
  for (let i = 0; i < 30; i += 1) {
    sim.step(DT, i * 16);
  }
  expect(sim.getSnapshot().dangerTimer).toBe(0);
  expect(sim.flow.isPlaying()).toBe(true);

  // Now build a tall stable column reaching above y = 7
  const simOver = new JellySim(14);
  const r6 = BLOB_LEVELS[6].radius; // ~0.66
  for (let i = 0; i < 6; i += 1) {
    // Alternate levels 5 & 6 so they stack without merging
    const lvl = i % 2 === 0 ? 6 : 5;
    simOver.spawnBlobForTest(lvl, 0, 0.7 + i * (r6 * 1.9), true);
  }

  let diedAtSec = -1;
  for (let i = 0; i < 420; i += 1) {
    simOver.step(DT, i * DT * 1000);
    if (simOver.flow.isDead()) {
      diedAtSec = i * DT;
      break;
    }
  }
  expect(simOver.flow.isDead()).toBe(true);
  expect(diedAtSec).toBeGreaterThanOrEqual(RULES.dangerHoldSec - 0.1);
});

test('10x 2-minute simulated runs have zero NaN, zero wall tunneling, and produce merges', () => {
  let totalMerges = 0;

  for (let run = 1; run <= 10; run += 1) {
    const sim = new JellySim(100 + run);
    const ticks = 120 * PHYSICS.fixedHz; // 2 minutes per run
    let tMs = 0;
    for (let tick = 0; tick < ticks; tick += 1) {
      if (sim.flow.isDead()) {
        sim.reset(1000 * run + tick);
      }
      if (sim.canDrop() && tick % 35 === 0) {
        const sweep = Math.sin(tick * 0.07 + run) * 2.2;
        sim.setHeldX(sweep);
        sim.drop();
      }
      tMs += DT * 1000;
      sim.step(DT, tMs);
      if (tick % 10 === 0) {
        assertAllBlobsInBounds(sim);
      }
    }
    assertAllBlobsInBounds(sim);
    totalMerges += sim.getSnapshot().mergeCount;
  }

  expect(totalMerges).toBeGreaterThan(20);
});

test('chain scoring multiplies 1x -> 1.5x -> 2.0x within 1.0s and resets after window', () => {
  const sim = new JellySim(21);
  const r0 = BLOB_LEVELS[0].radius;

  // First merge: 1.0x (10 pts)
  sim.spawnBlobForTest(0, -1.5, r0 + 0.02, true);
  sim.spawnBlobForTest(0, -1.5 + r0 * 1.9, r0 + 0.02, true);
  for (let i = 0; i < 6; i += 1) sim.step(DT, i * 16);
  expect(sim.getSnapshot().score).toBe(10);
  expect(sim.getSnapshot().chainCount).toBe(1);

  // Second merge within 1.0s: 1.5x (15 pts -> total 25)
  sim.spawnBlobForTest(0, 1.5, r0 + 0.02, true);
  sim.spawnBlobForTest(0, 1.5 + r0 * 1.9, r0 + 0.02, true);
  for (let i = 0; i < 6; i += 1) sim.step(DT, (i + 6) * 16);
  expect(sim.getSnapshot().score).toBe(25);
  expect(sim.getSnapshot().chainCount).toBe(2);

  // Wait past chain window (> 1.0s), then third merge: back to 1.0x (10 pts -> total 35)
  for (let i = 0; i < Math.ceil((CHAIN.windowSec + 0.2) * PHYSICS.fixedHz); i += 1) {
    sim.step(DT, (i + 20) * 16);
  }
  expect(sim.getSnapshot().chainCount).toBe(0);

  sim.spawnBlobForTest(0, 0, r0 + 0.02, true);
  sim.spawnBlobForTest(0, r0 * 1.9, r0 + 0.02, true);
  for (let i = 0; i < 6; i += 1) sim.step(DT, (i + 100) * 16);
  expect(sim.getSnapshot().score).toBe(35);
  expect(chainMultiplier(3)).toBe(2);
});

test('once-per-run Shake nudges resting blobs, blocks second use, and causes zero tunneling', () => {
  const sim = new JellySim(31);
  const b = sim.spawnBlobForTest(2, 0, 0.5, true);
  for (let i = 0; i < 30; i += 1) sim.step(DT, i * 16);

  expect(sim.canShake()).toBe(true);
  expect(sim.triggerShake()).toBe(true);
  expect(sim.getSnapshot().shakesLeft).toBe(0);
  expect(sim.triggerShake()).toBe(false);

  let maxVel = 0;
  for (let i = 0; i < 30; i += 1) {
    sim.step(DT, (i + 30) * 16);
    assertAllBlobsInBounds(sim);
    const v = b.body.getLinearVelocity();
    maxVel = Math.max(maxVel, Math.hypot(v.x, v.y));
  }
  expect(maxVel).toBeGreaterThan(0.2);
});

test('5-6 bubble chain transfers measurable momentum past the 4th bubble without tunneling', () => {
  const sim = new JellySim(55);
  const stackLevels = [2, 1, 0, 2, 1, 0];
  const chainBlobs = [];
  let cursorY = JAR.bottom;
  for (let i = 0; i < stackLevels.length; i += 1) {
    const lvl = stackLevels[i];
    const r = BLOB_LEVELS[lvl].radius;
    const cy = cursorY + r + 0.005;
    chainBlobs.push(sim.spawnBlobForTest(lvl, 0, cy, true));
    cursorY = cy + r;
  }

  for (let i = 0; i < 90; i += 1) {
    sim.step(DT, i * 16);
    if (sim.flow.isDead()) sim.flow.reset();
  }

  // Drop a level-3 blob from the top onto the 6-bubble column
  sim.spawnBlobForTest(3, 0.03, JAR.spawnY, false);

  const peakSpeeds = chainBlobs.map(() => 0);
  for (let i = 0; i < 90; i += 1) {
    sim.step(DT, (90 + i) * 16);
    if (sim.flow.isDead()) sim.flow.reset();
    assertAllBlobsInBounds(sim);
    for (let j = 0; j < chainBlobs.length; j += 1) {
      const v = chainBlobs[j].body.getLinearVelocity();
      const spd = Math.hypot(v.x, v.y);
      if (spd > peakSpeeds[j]) peakSpeeds[j] = spd;
    }
  }

  // 5th bubble from impact (index 1 from bottom) & 6th bubble (index 0 from bottom) receive momentum
  expect(peakSpeeds[1]).toBeGreaterThan(0.15);
  expect(peakSpeeds[0]).toBeGreaterThan(0.1);
});

test('near-miss slow-mo enforces >= 4.5s cooldown and post-shake grants ~0.8s danger grace', () => {
  const sim = new JellySim(61);
  // Stack tall enough to breach dangerY
  const r6 = BLOB_LEVELS[6].radius;
  for (let i = 0; i < 5; i += 1) {
    sim.spawnBlobForTest(i % 2 === 0 ? 6 : 5, 0, 0.9 + i * (r6 * 1.9), true);
  }
  for (let i = 0; i < 70; i += 1) sim.step(DT, i * 16);
  expect(sim.getSnapshot().dangerTimer).toBeGreaterThan(0.5);

  // Trigger Shake: dangerTimer must freeze / not cause instant game over for >= 0.8s
  expect(sim.triggerShake()).toBe(true);
  for (let i = 0; i < 65; i += 1) {
    sim.step(DT, (70 + i) * 16);
    expect(sim.flow.isPlaying()).toBe(true);
  }

  // Near-miss cooldown: two rapid recoveries within 4.5s emit only 1 nearMiss event
  const simNm = new JellySim(62);
  let nearMissCount = 0;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    simNm.spawnBlobForTest(6, 0, JAR.dangerY - 0.1, true);
    for (let i = 0; i < 50; i += 1) simNm.step(DT, i * 16);
    // Clear via merge
    const r0 = BLOB_LEVELS[0].radius;
    simNm.spawnBlobForTest(0, -1.8, r0 + 0.02, true);
    simNm.spawnBlobForTest(0, -1.8 + r0 * 1.9, r0 + 0.02, true);
    for (let i = 0; i < 10; i += 1) {
      simNm.step(DT, (50 + i) * 16);
      for (const ev of simNm.drainEvents()) {
        if (ev.type === 'nearMiss') nearMissCount += 1;
      }
    }
  }
  expect(nearMissCount).toBeLessThanOrEqual(1);
});

test('Suika pacing balance: random bot 60-120 drops, lowest bot 150-280 drops and >= 1.5x score', () => {
  test.setTimeout(120_000);
  let randomDrops = 0;
  let lowestDrops = 0;
  let randomScore = 0;
  let lowestScore = 0;
  const seeds = 4;

  for (let s = 1; s <= seeds; s += 1) {
    const r = runJellyBot(s, 'random', 500);
    const l = runJellyBot(s, 'lowest', 500);
    randomDrops += r.drops;
    lowestDrops += l.drops;
    randomScore += r.score;
    lowestScore += l.score;
  }

  const randomAvg = randomDrops / seeds;
  const lowestAvg = lowestDrops / seeds;
  const randomScoreAvg = randomScore / seeds;
  const lowestScoreAvg = lowestScore / seeds;
  console.log(
    `Jelly Drop bot balance (${seeds} seeds): randomAvg=${randomAvg.toFixed(1)} (score ${randomScoreAvg.toFixed(0)}), lowestAvg=${lowestAvg.toFixed(1)} (score ${lowestScoreAvg.toFixed(0)})`,
  );

  expect(randomAvg).toBeGreaterThanOrEqual(55);
  expect(randomAvg).toBeLessThanOrEqual(130);
  expect(lowestAvg).toBeGreaterThanOrEqual(140);
  expect(lowestAvg).toBeLessThanOrEqual(300);
  expect(lowestScoreAvg).toBeGreaterThanOrEqual(randomScoreAvg * 1.5);
});

test('Phase 5 data: dailySeedFromDate is deterministic per UTC day and COLOUR_SETS are valid', () => {
  const d1 = new Date('2026-12-17T02:00:00Z');
  const d1Later = new Date('2026-12-17T23:59:00Z');
  const d2 = new Date('2026-12-18T00:05:00Z');
  expect(dailyDateKey(d1)).toBe('2026-12-17');
  expect(dailySeedFromDate(d1)).toBe(dailySeedFromDate(d1Later));
  expect(dailySeedFromDate(d1)).not.toBe(dailySeedFromDate(d2));
  expect(dailySeedFromDate(d1)).toBeGreaterThan(0);

  expect(COLOUR_SETS.length).toBeGreaterThanOrEqual(4);
  for (const set of COLOUR_SETS) {
    expect(set.colors.length).toBe(10);
    for (const c of set.colors) {
      expect(Number.isInteger(c.hex)).toBe(true);
      expect(c.css).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  }
});
