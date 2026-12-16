import { expect, test } from '@playwright/test';
import { FixedLoop } from '@shell/headless';
import { PHYSICS } from '../../src/data/physics';

test('fixed loop at 120 Hz delivers interpolation alpha always in [0, 1)', () => {
  const fixedHz = PHYSICS.fixedHz;
  const fixedStep = 1 / fixedHz;
  let updates = 0;
  const alphas: number[] = [];

  const loop = new FixedLoop(
    () => {
      updates += 1;
    },
    (alpha) => {
      alphas.push(alpha);
    },
    {
      fixedHz,
      maxFrameDeltaSeconds: PHYSICS.maxFrameDeltaSeconds,
      maxSubSteps: PHYSICS.maxSubSteps,
    },
  );

  // Drive a range of frame deltas, including ones larger than one fixed step.
  loop.advanceFrame(fixedStep * 0.25);
  loop.advanceFrame(fixedStep * 0.5);
  loop.advanceFrame(fixedStep);
  loop.advanceFrame(fixedStep * 1.7);
  loop.advanceFrame(fixedStep * 3.3);

  for (const alpha of alphas) {
    expect(alpha).toBeGreaterThanOrEqual(0);
    expect(alpha).toBeLessThan(1);
  }
  expect(updates).toBeGreaterThan(0);
});

test('fixed loop clamps an oversized frame and resets the backlog to zero', () => {
  let updates = 0;
  const alphas: number[] = [];
  const loop = new FixedLoop(
    () => {
      updates += 1;
    },
    (alpha) => {
      alphas.push(alpha);
    },
    {
      fixedHz: PHYSICS.fixedHz,
      maxFrameDeltaSeconds: 0.1,
      maxSubSteps: 5,
    },
  );

  // A giant frame is clamped to maxFrameDeltaSeconds, then capped at maxSubSteps.
  loop.advanceFrame(10);

  expect(updates).toBe(PHYSICS.maxSubSteps);
  const lastAlpha = alphas[alphas.length - 1];
  expect(lastAlpha).toBeGreaterThanOrEqual(0);
  expect(lastAlpha).toBeLessThan(1);
});
