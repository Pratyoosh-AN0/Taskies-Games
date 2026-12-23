import { expect, test } from '@playwright/test';
import { HOLES } from '../../src/data/holes';
import { PHYSICS } from '../../src/data/physics';
import { GolfSim } from '../../src/sim/GolfSim';
import { generateProceduralHole } from '../../src/sim/HoleGenerator';

const DT = 1 / PHYSICS.fixedHz;
const settle = (sim: GolfSim, max = 6000) => {
  let n = 0;
  while ((sim.moving || sim.sinking) && n++ < max) sim.step(DT);
  return n < max;
};

test('a full putt dies on the grass instead of running all day', () => {
  const sim = new GolfSim(PHYSICS, { ...HOLES[0], halfWidth: 100, halfDepth: 100, surfaces: undefined, walls: [], zones: [], bumpers: [], gates: undefined, cup: { x: 90, z: 90 } });
  const x0 = sim.x;
  sim.shoot(1, 0, PHYSICS.maxLaunchSpeed);
  expect(settle(sim)).toBe(true);
  expect(sim.x - x0).toBeLessThan(30);
});

test('a chip flies, lands and checks up', () => {
  const flat = { ...HOLES[0], halfWidth: 100, halfDepth: 100, surfaces: undefined, walls: [], zones: [], bumpers: [], gates: undefined, cup: { x: 90, z: 90 } };
  const chip = new GolfSim(PHYSICS, flat);
  const x0 = chip.x;
  chip.shoot(1, 0, 10, 'chip');
  let top = 0, carry = 0;
  while (chip.moving && carry === 0) { chip.step(DT); top = Math.max(top, chip.y); if (chip.landingImpactSpeed > 0) carry = chip.x - x0; }
  expect(top).toBeGreaterThan(0.8);
  expect(settle(chip)).toBe(true);
  const run = chip.x - x0 - carry;
  expect(carry).toBeGreaterThan(3);
  expect(run).toBeLessThan(carry);
});

test('a chip clears a rail that stops a putt', () => {
  const hole = { ...HOLES[0], surfaces: undefined, zones: [], bumpers: [], gates: undefined, walls: [{ ax: -6, az: 0, bx: 6, bz: 0 }] };
  const putt = new GolfSim(PHYSICS, hole);
  putt.z = 2;
  putt.shoot(0, -1, 9);
  settle(putt);
  expect(putt.z).toBeGreaterThan(0);
  const chip = new GolfSim(PHYSICS, hole);
  chip.z = 2;
  chip.shoot(0, -1, 9, 'chip');
  settle(chip);
  expect(chip.z).toBeLessThan(0);
});

test('leaving the course costs a stroke and brings the ball back', () => {
  const sim = new GolfSim(PHYSICS, { ...HOLES[0], surfaces: undefined, walls: [], zones: [], bumpers: [], gates: undefined });
  sim.x = 4.5;
  sim.z = 1;
  sim.shoot(1, 0, 12, 'chip');
  expect(settle(sim)).toBe(true);
  expect(sim.inkHazardCount).toBe(1);
  expect(sim.lastHazard).toBe('out');
  expect(sim.x).toBeCloseTo(4.5, 5);
});

test('3000 random shots on every kind of hole always settle, on the course', () => {
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const holes = [...HOLES, ...Array.from({ length: 21 }, (_, i) => generateProceduralHole(i * 7919 + 3, i + 1).hole)];
  let stuck = 0, lost = 0;
  for (const hole of holes) {
    const sim = new GolfSim(PHYSICS, hole);
    for (let k = 0; k < 100; k++) {
      if (sim.holed) sim.reset();
      const a = rnd() * Math.PI * 2;
      sim.shoot(Math.cos(a), Math.sin(a), 1 + rnd() * 13, rnd() < 0.6 ? 'chip' : 'putter');
      if (!settle(sim)) { stuck++; sim.reset(); }
      if (Math.abs(sim.x) > hole.halfWidth || Math.abs(sim.z) > hole.halfDepth || sim.y < -0.5 || !Number.isFinite(sim.x)) lost++;
    }
  }
  expect({ stuck, lost }).toEqual({ stuck: 0, lost: 0 });
});
