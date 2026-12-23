import { expect, test } from '@playwright/test';
import { MaterialId } from '../../src/data/materials';
import type { ToolId } from '../../src/data/tools';
import { dailySeedFromDate } from '../../src/data/run';
import { CitySim } from '../../src/sim/CitySim';
import {
  GLASS_TO_UPGRADE,
  LADDER,
  OPENING_SECONDS,
  OpeningDirector,
  WOOD_TO_UPGRADE,
  WOOD_WINDOW_SECONDS,
  type OpeningInput,
  type OpeningOutput,
} from '../../src/sim/OpeningDirector';

/** Drives an OpeningDirector the way CitySim does, one step at a time. */
function harness() {
  const director = new OpeningDirector();
  director.reset();
  const unlocked = new Set<ToolId>(['fists']);
  const input: OpeningInput = { dt: 1 / 60, elapsedSec: 0, toolId: 'fists', glassBroken: 0, woodBroken: 0, brickBroken: 0, cellsBroken: 0, unlocked };
  const out: OpeningOutput = { promptText: null, grantTool: null };
  const granted: ToolId[] = [];
  const step = (sec = 1 / 60) => {
    input.elapsedSec += sec;
    director.step(input, out);
    if (out.grantTool) { unlocked.add(out.grantTool); granted.push(out.grantTool); input.toolId = out.grantTool; }
  };
  return { director, input, out, granted, step, unlocked };
}

test.describe('Opening', () => {
  test('prompts the player to break glass by hand at the start', () => {
    const h = harness();
    h.step();
    expect(h.out.promptText).toMatch(/glass/i);
    expect(h.out.promptText).toMatch(/fists/i);
    expect(h.granted).toEqual([]);
  });

  test('breaking the glass grants the ball-peen hammer', () => {
    const h = harness();
    h.step();
    h.input.glassBroken = GLASS_TO_UPGRADE - 1;
    h.step();
    expect(h.granted).toEqual([]);
    h.input.glassBroken = GLASS_TO_UPGRADE;
    h.step();
    expect(h.granted).toEqual(['ball_peen']);
  });

  test('the ball-peen hammer can break wood', () => {
    // The ball-peen hammer's tier is enough for wood; fists are not
    const sim = new CitySim({ sliceMode: true });
    const g = sim.buildings[0];
    const idx = g.cellIndex(1, 1, 1);
    g.material[idx] = MaterialId.WOOD;
    g.hp[idx] = 2;
    const fists = g.applyRadialDamage(g.ox + 1.5, 1.5, g.oz + 1.5, 0.6, 4, 1);
    expect(g.material[idx]).toBe(MaterialId.WOOD);
    expect(fists.woodDestroyed).toBe(0);
    const peen = g.applyRadialDamage(g.ox + 1.5, 1.5, g.oz + 1.5, 0.6, 4, 2);
    expect(peen.woodDestroyed).toBeGreaterThanOrEqual(1);
    expect(g.material[idx]).toBe(MaterialId.AIR);
  });

  test(`breaking ${WOOD_TO_UPGRADE} wood within ${WOOD_WINDOW_SECONDS}s grants the sledgehammer`, () => {
    // Too slow: one wood every second and a half never fills the window
    const slow = harness();
    slow.input.glassBroken = GLASS_TO_UPGRADE;
    slow.step();
    for (let i = 0; i < WOOD_TO_UPGRADE + 3; i++) { slow.input.woodBroken += 1; slow.step(1.5); }
    expect(slow.granted).toEqual(['ball_peen']);
    // Fast enough
    const fast = harness();
    fast.input.glassBroken = GLASS_TO_UPGRADE;
    fast.step();
    for (let i = 0; i < WOOD_TO_UPGRADE; i++) { fast.input.woodBroken += 1; fast.step(0.5); }
    expect(fast.granted).toEqual(['ball_peen', 'sledgehammer']);
  });

  test('each further upgrade unlocks the next tool, up to the RPG', () => {
    const h = harness();
    h.input.glassBroken = GLASS_TO_UPGRADE;
    h.step(0.1);
    for (let i = 0; i < WOOD_TO_UPGRADE; i++) { h.input.woodBroken += 1; h.step(0.1); }
    for (const r of LADDER) {
      for (let i = 0; i < r.count; i++) { if (r.measure === 'brick') h.input.brickBroken += 1; h.input.cellsBroken += 1; h.step(0.05); }
    }
    expect(h.granted).toEqual(['ball_peen', 'sledgehammer', 'firecrackers', 'dynamite', 'flamethrower', 'rpg']);
    expect(h.director.finished).toBe(true);
    h.step();
    expect(h.out.promptText).toBeNull();
  });

  test(`the opening fits in the first ${OPENING_SECONDS} seconds`, () => {
    const h = harness();
    h.step();
    h.step(OPENING_SECONDS + 0.5);
    expect(h.out.promptText).toBeNull();
    expect(h.director.finished).toBe(true);
    // Nothing is granted after the opening, however much is smashed
    h.input.glassBroken = 50;
    h.step();
    expect(h.granted).toEqual([]);
  });

  test('in a real city, smashing glass by hand puts the ball-peen hammer in your hand', () => {
    const sim = new CitySim({ seed: dailySeedFromDate('2026-12-23') });
    sim.run.paused = false;
    expect(sim.player.toolId).toBe('fists');
    (sim as unknown as { openingIn: OpeningInput }).openingIn.glassBroken = GLASS_TO_UPGRADE;
    sim.step(1 / 60);
    expect(sim.run.unlockedTools.has('ball_peen')).toBe(true);
    expect(sim.player.toolId).toBe('ball_peen');
  });

  test('a daily seed still gives the same city hash', () => {
    const seed = dailySeedFromDate('2026-12-23');
    const a = new CitySim({ seed });
    const b = new CitySim({ seed });
    expect(a.cityHash).toBe(b.cityHash);
  });
});
