import type { Character } from '../src/data/tuning.ts';
import { ClimbSim, len } from '../src/sim/ClimbSim.ts';
import { TUNING as T } from '../src/data/tuning.ts';

/** Plays a route made by explore.ts. Calls onStep after every physics step. */
export function replay(moves: readonly number[], onStep?: (sim: ClimbSim) => void): ClimbSim {
  const sim = new ClimbSim();
  for (let i = 0; i < 120; i++) sim.step();
  for (let m = 0; m < moves.length; m += 4) {
    const [gx, gy, speed, hold] = moves.slice(m, m + 4);
    let ax = sim.aimX, ay = sim.aimY;
    for (let i = 0; i < hold; i++) {
      const dx = gx - ax, dy = gy - ay, d = len(dx, dy), s = speed / T.hz;
      if (d > s) { ax += (dx / d) * s; ay += (dy / d) * s; } else { ax = gx; ay = gy; }
      sim.aim(ax, ay);
      sim.step();
      onStep?.(sim);
    }
  }
  return sim;
}

/**
 * Hamster and mouse routes: groups of five numbers, [aimX, aimY, mx, act, steps].
 * Each group holds those inputs steady for that many physics steps.
 */
export function replayInputs(character: Character, moves: readonly number[], onStep?: (sim: ClimbSim) => void): ClimbSim {
  const sim = new ClimbSim(character);
  for (let i = 0; i < 120; i++) sim.step();
  for (let m = 0; m < moves.length; m += 5) playSegment(sim, moves, m, onStep);
  return sim;
}

/** Plays one five-number group. Returns false if the climb was won part-way. */
export function playSegment(sim: ClimbSim, moves: readonly number[], m: number, onStep?: (sim: ClimbSim) => void, stopAtWin = true): number {
  const [ax, ay, mx, act, steps] = moves.slice(m, m + 5);
  for (let i = 0; i < steps; i++) {
    sim.aim(ax, ay);
    sim.drive(mx, act === 1);
    sim.step();
    onStep?.(sim);
    if (stopAtWin && sim.won) return i + 1;
  }
  return steps;
}
