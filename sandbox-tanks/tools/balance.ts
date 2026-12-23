// Every tank type against every other, computer v computer, both sides.  node tools/balance.ts [seeds] [difficulty]
import { TankSim } from '../src/sim/TankSim.ts';
import { Brain } from '../src/sim/Brain.ts';
import { TANKS, type Difficulty } from '../src/data/tuning.ts';
const SEEDS = Number(process.argv[2] ?? 1), D = (process.argv[3] ?? 'normal') as Difficulty;
let seed = 3;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const ids = TANKS.map((t) => t.id);
const wins: Record<string, number> = {}, games: Record<string, number> = {}, turns: number[] = [], hpLeft: Record<string, number[]> = {};
for (const id of ids) { wins[id] = 0; games[id] = 0; hpLeft[id] = []; }
const t0 = Date.now();
for (let a = 0; a < ids.length; a++) for (let b = a + 1; b < ids.length; b++) for (let s = 0; s < SEEDS; s++) for (const flip of [false, true]) {
  const classes: [string, string] = flip ? [ids[b], ids[a]] : [ids[a], ids[b]];
  const sim = new TankSim({ seed: 7000 + a * 100 + b * 10 + s, classes });
  const brains = [new Brain(D, rnd), new Brain(D, rnd)];
  let n = 0;
  while (sim.phase !== 'over' && n < 70) {
    const g = brains[sim.turn].think(sim); let r = g.next(); while (!r.done) r = g.next();
    const p = r.value, me = sim.turn;
    if (p.drive) { const x0 = sim.tanks[me].x; sim.setDrive(Math.sign(p.drive)); for (let i = 0; i < 6000 && sim.busy && Math.abs(sim.tanks[me].x - x0) < Math.abs(p.drive); i++) sim.step(); sim.setDrive(0); for (let i = 0; i < 3000 && sim.busy; i++) sim.step(); }
    sim.pick(p.weapon); sim.aim(p.angle, p.power); sim.fire();
    let k = 0; while ((sim.phase !== 'aim' || sim.busy) && (sim.phase as string) !== 'over' && k++ < 8000) sim.step();
    n++;
  }
  turns.push(n);
  classes.forEach((c) => games[c]++);
  if (sim.winner >= 0) { const w = classes[sim.winner]; wins[w]++; hpLeft[w].push(sim.tanks[sim.winner].health / sim.tanks[sim.winner].maxHealth); }
}
for (const id of ids) console.log(id.padEnd(10), `${wins[id]}/${games[id]}`.padStart(6), `${Math.round((100 * wins[id]) / games[id])}%`.padStart(5), '  hp left when winning', hpLeft[id].length ? `${Math.round((100 * hpLeft[id].reduce((x, y) => x + y, 0)) / hpLeft[id].length)}%` : '-');
console.log('turns avg', (turns.reduce((x, y) => x + y, 0) / turns.length).toFixed(1), 'max', Math.max(...turns), ` (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
