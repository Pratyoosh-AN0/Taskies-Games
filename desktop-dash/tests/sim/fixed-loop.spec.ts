import { expect, test } from '@playwright/test';
import { FixedLoop } from '@shell/headless';

interface RenderSample {
  alpha: number;
  rawDt: number;
}

function makeLoop(overrides: Partial<{ fixedHz: number; maxFrameDeltaSeconds: number; maxSubSteps: number }> = {}) {
  let updates = 0;
  const renders: RenderSample[] = [];
  const loop = new FixedLoop(
    () => {
      updates += 1;
    },
    (alpha, rawDt) => {
      renders.push({ alpha, rawDt });
    },
    {
      fixedHz: overrides.fixedHz ?? 60,
      maxFrameDeltaSeconds: overrides.maxFrameDeltaSeconds ?? 0.1,
      maxSubSteps: overrides.maxSubSteps ?? 5,
    },
  );
  return {
    loop,
    renders,
    getUpdates: () => updates,
  };
}

function expectValidAlphas(renders: RenderSample[]): void {
  for (const sample of renders) {
    expect(sample.alpha).toBeGreaterThanOrEqual(0);
    expect(sample.alpha).toBeLessThan(1);
  }
}

test('fixed step accumulator delivers the expected updates and interpolation alpha', () => {
  const { loop, renders, getUpdates } = makeLoop();

  loop.advanceFrame(0.5 / 60);
  expect(getUpdates()).toBe(0);
  expect(renders.at(-1)?.alpha).toBeCloseTo(0.5, 6);

  loop.advanceFrame(0.5 / 60);
  expect(getUpdates()).toBe(1);
  expect(renders.at(-1)?.alpha).toBeCloseTo(0, 6);

  for (let i = 0; i < 120; i += 1) {
    loop.advanceFrame(1 / 120);
  }
  // 120 half-steps at 60 Hz produce 60 updates; allow one step of float rounding.
  expect(getUpdates()).toBeGreaterThanOrEqual(60);
  expect(getUpdates()).toBeLessThanOrEqual(62);
  expectValidAlphas(renders);
});

test('delta clamping and maxSubSteps overflow reset alpha to 0', () => {
  const { loop, renders, getUpdates } = makeLoop();

  loop.advanceFrame(10);
  expect(getUpdates()).toBe(5);
  expect(renders.at(-1)?.rawDt).toBe(0.1);
  expect(renders.at(-1)?.alpha).toBe(0);

  loop.advanceFrame(0.1);
  expect(getUpdates()).toBe(10);
  expect(renders.at(-1)?.alpha).toBe(0);
  expectValidAlphas(renders);
});

test('time scale changes update count but never the fixed step size', () => {
  const { loop, renders, getUpdates } = makeLoop();
  loop.setTimeScale(0.5);
  loop.advanceFrame(0.1);
  expect(getUpdates()).toBe(3);
  expect(renders.at(-1)?.alpha).toBeCloseTo(0, 6);

  loop.setTimeScale(1);
  loop.advanceFrame(1 / 60);
  expect(getUpdates()).toBe(4);
  expectValidAlphas(renders);
});

test('pause skips updates while rendering and resume resets the accumulator', () => {
  const { loop, renders, getUpdates } = makeLoop();

  loop.advanceFrame(0.5 / 60);
  loop.pause();
  loop.advanceFrame(0.5 / 60);
  expect(getUpdates()).toBe(0);
  expect(renders.length).toBe(2);
  expect(renders.at(-1)?.alpha).toBeCloseTo(0.5, 6);

  loop.resume();
  loop.advanceFrame(0.5 / 60);
  expect(getUpdates()).toBe(0);
  expect(renders.at(-1)?.alpha).toBeCloseTo(0.5, 6);

  loop.advanceFrame(0.5 / 60);
  expect(getUpdates()).toBe(1);
  expect(renders.at(-1)?.alpha).toBeCloseTo(0, 6);
  expectValidAlphas(renders);
});

test('perf metrics stay sane', () => {
  const { loop } = makeLoop();
  for (let i = 0; i < 70; i += 1) {
    loop.advanceFrame(1 / 60);
  }
  const perf = loop.getPerfMetrics();
  expect(perf.fps).toBeGreaterThan(50);
  expect(perf.fps).toBeLessThan(70);
  expect(perf.avgFrameMs).toBeGreaterThan(10);
  expect(perf.avgFrameMs).toBeLessThan(25);
  expect(perf.p95FrameMs).toBeGreaterThan(0);
});
