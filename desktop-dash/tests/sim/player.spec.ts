import { expect, test } from '@playwright/test';
import { PHYSICS } from '../../src/data/physics';
import { PlayerSim, type PlayerInput } from '../../src/sim/PlayerSim';

const DT = 1 / PHYSICS.fixedHz;
const GROUND = 0;

const IDLE: PlayerInput = { jumpDown: false, jumpUp: false, jumpHeld: false, slamDown: false };

function press(held = true): PlayerInput {
  return { jumpDown: true, jumpUp: false, jumpHeld: held, slamDown: false };
}

function release(): PlayerInput {
  return { jumpDown: false, jumpUp: true, jumpHeld: false, slamDown: false };
}

function hold(): PlayerInput {
  return { jumpDown: false, jumpUp: false, jumpHeld: true, slamDown: false };
}

function slam(held = true): PlayerInput {
  return { jumpDown: false, jumpUp: false, jumpHeld: held, slamDown: true };
}

function jumpAndHold(extraHolds = 0): PlayerSim {
  const sim = new PlayerSim();
  sim.step(DT, press(true), GROUND);
  for (let i = 0; i < extraHolds; i += 1) {
    sim.step(DT, hold(), GROUND);
  }
  return sim;
}

function landingStepAfter(sim: PlayerSim, initialStepCount: number): number {
  let steps = initialStepCount;
  let guard = 0;
  while (!sim.grounded && guard < 1000) {
    sim.step(DT, hold(), GROUND);
    steps += 1;
    guard += 1;
  }
  expect(sim.grounded).toBe(true);
  return steps;
}

test('ground jump, hold/tap cut, double jump and landing restore', () => {
  const sim = new PlayerSim();
  sim.step(DT, press(true), GROUND);
  expect(sim.grounded).toBe(false);
  expect(sim.vy).toBeCloseTo(PHYSICS.jumpVelocity + PHYSICS.gravity * DT, 5);
  expect(sim.airJumpsLeft).toBe(1);

  const vyBeforeRelease = sim.vy;
  sim.step(DT, release(), GROUND);
  expect(sim.jumpCutApplied).toBe(true);
  expect(sim.vy).toBeCloseTo(
    vyBeforeRelease * PHYSICS.jumpCutMultiplier + PHYSICS.gravity * DT,
    5,
  );

  const vyAfterCut = sim.vy;
  sim.step(DT, release(), GROUND);
  expect(sim.vy).toBeCloseTo(vyAfterCut + PHYSICS.gravity * DT, 5);

  const doubleSim = new PlayerSim();
  doubleSim.step(DT, press(true), GROUND);
  doubleSim.step(DT, press(true), GROUND);
  expect(doubleSim.airJumpsLeft).toBe(0);
  expect(doubleSim.vy).toBeCloseTo(PHYSICS.doubleJumpVelocity + PHYSICS.gravity * DT, 5);

  const vyBeforeThirdPress = doubleSim.vy;
  doubleSim.step(DT, press(true), GROUND);
  expect(doubleSim.airJumpsLeft).toBe(0);
  expect(doubleSim.bufferTimer).toBeGreaterThan(0);
  expect(doubleSim.vy).toBeCloseTo(vyBeforeThirdPress + PHYSICS.gravity * DT, 5);

  let guard = 0;
  while (!doubleSim.grounded && guard < 500) {
    doubleSim.step(DT, IDLE, GROUND);
    guard += 1;
  }
  expect(doubleSim.grounded).toBe(true);
  expect(doubleSim.airJumpsLeft).toBe(1);
  expect(doubleSim.vy).toBe(0);
  expect(doubleSim.y).toBeCloseTo(doubleSim.halfHeight, 5);
});

test('holding jump through landing does not chain a second jump', () => {
  const sim = jumpAndHold(0);
  let guard = 0;
  while (!sim.grounded && guard < 500) {
    sim.step(DT, hold(), GROUND);
    guard += 1;
  }
  expect(sim.grounded).toBe(true);
  expect(sim.vy).toBe(0);
  expect(sim.y).toBeCloseTo(sim.halfHeight, 5);
});

test('near-ground press buffers the ground jump instead of burning the air jump', () => {
  const probe = jumpAndHold(0);
  const landingStep = landingStepAfter(probe, 1);

  const sim = jumpAndHold(0);
  for (let step = 2; step < landingStep - 1; step += 1) {
    sim.step(DT, hold(), GROUND);
  }
  expect(sim.grounded).toBe(false);

  // Press one step before touchdown: falling within the 0.05 s near-ground window.
  sim.step(DT, press(true), GROUND);
  expect(sim.airJumpsLeft).toBe(1);
  expect(sim.bufferTimer).toBeGreaterThan(0);
  expect(sim.grounded).toBe(false);

  sim.step(DT, hold(), GROUND);
  expect(sim.grounded).toBe(false);
  expect(sim.vy).toBeCloseTo(PHYSICS.jumpVelocity, 5);
  expect(sim.airJumpsLeft).toBe(1);

  // Pressing earlier (outside the near-ground window) spends the air jump immediately.
  const early = jumpAndHold(0);
  const earlyPressStep = Math.max(2, landingStep - 20);
  for (let step = 2; step < earlyPressStep; step += 1) {
    early.step(DT, hold(), GROUND);
  }
  early.step(DT, press(true), GROUND);
  expect(early.airJumpsLeft).toBe(0);
  expect(early.vy).toBeCloseTo(
    PHYSICS.doubleJumpVelocity + PHYSICS.gravity * DT,
    5,
  );
});

test('jump buffer triggers on landing and clamps at the exact 0.10 s boundary', () => {
  const probe = new PlayerSim();
  probe.step(DT, press(true), GROUND);
  probe.step(DT, press(true), GROUND);
  const landingStep = landingStepAfter(probe, 2);

  // Press exactly six fixed steps before touchdown: the timer must clamp to 0.
  const missed = new PlayerSim();
  missed.step(DT, press(true), GROUND);
  missed.step(DT, press(true), GROUND);
  for (let step = 3; step <= landingStep; step += 1) {
    if (step === landingStep - 6) {
      missed.step(DT, press(true), GROUND);
    } else {
      missed.step(DT, hold(), GROUND);
    }
  }
  expect(missed.grounded).toBe(true);
  expect(missed.vy).toBe(0);
  expect(missed.bufferTimer).toBe(0);

  // Press five fixed steps before touchdown: the buffer is live on landing.
  const hit = new PlayerSim();
  hit.step(DT, press(true), GROUND);
  hit.step(DT, press(true), GROUND);
  for (let step = 3; step <= landingStep; step += 1) {
    if (step === landingStep - 5) {
      hit.step(DT, press(true), GROUND);
    } else {
      hit.step(DT, hold(), GROUND);
    }
  }
  expect(hit.grounded).toBe(false);
  expect(hit.vy).toBeCloseTo(PHYSICS.jumpVelocity, 5);
  expect(hit.bufferTimer).toBe(0);
});

test('coyote time starts at support loss and expires exactly after 0.08 s', () => {
  const inside = new PlayerSim();
  inside.step(DT, IDLE, null);
  expect(inside.grounded).toBe(false);
  expect(inside.coyoteTimer).toBeGreaterThan(0);
  for (let i = 0; i < 3; i += 1) {
    inside.step(DT, hold(), null);
  }
  inside.step(DT, press(true), null);
  expect(inside.grounded).toBe(false);
  expect(inside.vy).toBeCloseTo(PHYSICS.jumpVelocity + PHYSICS.gravity * DT, 5);
  expect(inside.airJumpsLeft).toBe(1);

  const outside = new PlayerSim();
  outside.step(DT, IDLE, null);
  for (let i = 0; i < 4; i += 1) {
    outside.step(DT, hold(), null);
  }
  expect(outside.coyoteTimer).toBe(0);
  outside.step(DT, press(true), null);
  expect(outside.airJumpsLeft).toBe(0);
  expect(outside.vy).toBeCloseTo(
    PHYSICS.doubleJumpVelocity + PHYSICS.gravity * DT,
    5,
  );
});

test('slam fast-falls, ignores ground presses, never spends the air jump, and reports justSlammed', () => {
  const grounded = new PlayerSim();
  grounded.step(DT, slam(false), GROUND);
  expect(grounded.slamming).toBe(false);
  expect(grounded.justSlammed).toBe(false);

  const sim = jumpAndHold(5);
  sim.step(DT, slam(), GROUND);
  expect(sim.grounded).toBe(false);
  expect(sim.slamming).toBe(true);
  expect(sim.vy).toBeCloseTo(PHYSICS.slamVelocity + PHYSICS.gravity * DT, 5);
  expect(sim.airJumpsLeft).toBe(1);

  let guard = 0;
  let landed = false;
  while (!landed && guard < 500) {
    sim.step(DT, IDLE, GROUND);
    guard += 1;
    if (sim.grounded) landed = true;
  }
  expect(landed).toBe(true);
  expect(sim.justSlammed).toBe(true);
  expect(sim.slamming).toBe(false);
  expect(sim.airJumpsLeft).toBe(1);
  expect(sim.vy).toBe(0);

  sim.step(DT, IDLE, GROUND);
  expect(sim.justSlammed).toBe(false);
});

test('applyImpulse feeds boostVx, decays exponentially, snaps to zero, and overrides vy on springs', () => {
  const sim = new PlayerSim();
  sim.applyImpulse(4, 0);
  expect(sim.boostVx).toBeCloseTo(4, 6);
  expect(sim.vx).toBeCloseTo(PHYSICS.runSpeed + 4, 6);

  const xBefore = sim.x;
  sim.step(DT, IDLE, GROUND);
  expect(sim.x - xBefore).toBeCloseTo((PHYSICS.runSpeed + 4) * DT, 6);
  expect(sim.boostVx).toBeCloseTo(4 * Math.exp(-PHYSICS.boostDrag * DT), 6);

  for (let i = 0; i < 200; i += 1) {
    sim.step(DT, IDLE, GROUND);
  }
  expect(sim.boostVx).toBe(0);
  expect(sim.vx).toBeCloseTo(PHYSICS.runSpeed, 6);

  const up = new PlayerSim();
  up.applyImpulse(0, 5);
  expect(up.vy).toBe(5);
  expect(up.grounded).toBe(false);
  expect(up.coyoteTimer).toBe(0);
  expect(up.jumpCutApplied).toBe(true);

  const spring = jumpAndHold(5);
  spring.step(DT, slam(), GROUND);
  expect(spring.slamming).toBe(true);
  expect(spring.vy).toBeLessThan(PHYSICS.slamVelocity);
  const airBefore = spring.airJumpsLeft;
  spring.applyImpulse(0, 18, true);
  expect(spring.vy).toBe(18);
  expect(spring.slamming).toBe(false);
  expect(spring.grounded).toBe(false);
  expect(spring.jumpCutApplied).toBe(true);
  expect(spring.airJumpsLeft).toBe(airBefore);
});
