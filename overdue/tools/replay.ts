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
