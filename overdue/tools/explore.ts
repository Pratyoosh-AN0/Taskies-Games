/**
 * Proves the mountain can be climbed. A Go-Explore search: keep one saved state per map cell, restart
 * from a promising one, wave the pencil about at human speed, and keep whatever new cells that finds.
 *   node tools/explore.ts [seconds] [seed]
 */
import { writeFileSync } from 'node:fs';
import { ClimbSim, len } from '../src/sim/ClimbSim.ts';
import { GOAL } from '../src/data/level.ts';
import { TUNING as T } from '../src/data/tuning.ts';

const seconds = Number(process.argv[2] ?? 60);
/** Stop once the duck stands this high (in level units; 40 cm is 10.5). Default: the button. */
const targetY = Number(process.env.TARGET_Y ?? Infinity);
let seed = Number(process.argv[3] ?? 1) * 7919;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

interface Node { s: number[]; parent: number; moves: number[]; x: number; y: number; tries: number; t: number }
const nodes: Node[] = [], cells = new Map<string, number>();
const sim = new ClimbSim();
for (let i = 0; i < 120; i++) sim.step();
const add = (parent: number, moves: number[], t: number) => {
  const key = `${Math.floor(sim.bx / 0.45)},${Math.floor(sim.by / 0.45)}`;
  const old = cells.get(key);
  if (old !== undefined && nodes[old].t <= t) return false;
  nodes.push({ s: sim.save(), parent, moves, x: sim.bx, y: sim.by, tries: 0, t });
  cells.set(key, nodes.length - 1);
  return old === undefined;
};
add(-1, [], 0);
const t0 = Date.now();
let best = 0, won = -1, rollouts = 0;
while (Date.now() - t0 < seconds * 1000 && won < 0) {
  const live = [...cells.values()];
  const top = live.sort((a, b) => nodes[b].y - nodes[a].y);
  for (let k = 0; k < 150 && won < 0; k++) {
    const u = rnd();
    // Mostly the least-explored of a handful, so the search still finds routes that go down before up
    const pool = u < 0.45 ? Math.min(25, top.length) : u < 0.6 ? Math.min(160, top.length) : top.length;
    let pick = top[Math.floor(rnd() * pool)];
    for (let q = 0; q < 7; q++) {
      const alt = top[Math.floor(rnd() * pool)];
      if (nodes[alt].tries < nodes[pick].tries) pick = alt;
    }
    nodes[pick].tries++;
    sim.load(nodes[pick].s);
    const moves: number[] = [];
    let ax = sim.aimX, ay = sim.aimY, quiet = 0;
    const n = 2 + Math.floor(rnd() * 5);
    for (let m = 0; m < n && won < 0; m++) {
      const a = rnd() * Math.PI * 2, L = 0.6 + rnd() * 1.75, speed = 6 + rnd() * 22, hold = Math.floor(T.hz * (0.12 + rnd() * 0.45));
      const gx = Math.cos(a) * L, gy = Math.sin(a) * L;
      moves.push(gx, gy, speed, hold);
      for (let i = 0; i < hold; i++) {
        const dx = gx - ax, dy = gy - ay, d = len(dx, dy), s = speed / T.hz;
        if (d > s) { ax += (dx / d) * s; ay += (dy / d) * s; } else { ax = gx; ay = gy; }
        sim.aim(ax, ay);
        sim.step();
        quiet = sim.grounded || sim.tipTouching ? quiet + 1 : 0;
        if (sim.won) { nodes.push({ s: sim.save(), parent: pick, moves: moves.slice(0, -1).concat(i + 1), x: sim.bx, y: sim.by, tries: 0, t: sim.time }); won = nodes.length - 1; break; }
      }
      ax = sim.aimX; ay = sim.aimY;
      if (quiet > 6 && won < 0) add(pick, moves.slice(), sim.time);
    }
    rollouts++;
    if (best >= targetY || [...cells.values()].some((i) => nodes[i].y >= targetY)) { console.log(`REACHED y ${targetY} after ${rollouts} rollouts, ${((Date.now() - t0) / 1000).toFixed(1)}s`); process.exit(0); }
  }
  const y = Math.max(...[...cells.values()].map((i) => nodes[i].y));
  if (y > best + 0.4) { best = y; const nd = nodes.find((q) => q.y === y)!; console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s  best (${nd.x.toFixed(1)}, ${y.toFixed(1)})  cells ${cells.size}  rollouts ${rollouts}`); }
}
let end = won;
if (end < 0) end = [...cells.values()].reduce((a, b) => (nodes[b].y > nodes[a].y ? b : a));
const path: number[] = [];
for (let i = end; i > 0; i = nodes[i].parent) path.push(i);
path.reverse();
console.log(won >= 0 ? `CLIMBED to (${GOAL.x}, ${GOAL.y}) in ${nodes[won].t.toFixed(1)}s of play, ${path.length} segments, ${rollouts} rollouts` : `stuck at ${nodes[end].x.toFixed(1)}, ${nodes[end].y.toFixed(1)}`);
writeFileSync(process.argv[4] ?? 'tools/route.json', JSON.stringify(path.flatMap((i) => nodes[i].moves)));
writeFileSync('/tmp/plot.json', JSON.stringify({
  s: (await import('../src/data/level.ts')).SOLIDS.map((s, i) => ({ c: !!s.c, t: s.tint, w: [...new ClimbSim().shape(i)] })),
  cells: [...cells.values()].map((i) => [nodes[i].x, nodes[i].y]),
  path: path.map((i) => [nodes[i].x, nodes[i].y]),
}));
