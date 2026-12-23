/**
 * Proves the hamster and the mouse can reach the button, the same way explore.ts does for the
 * noodle cup, with moves a person would make with that character.
 *   node tools/explore2.ts hamster|mouse [seconds] [seed] [out.json]
 */
import { writeFileSync } from 'node:fs';
import { ClimbSim } from '../src/sim/ClimbSim.ts';
import { GOAL } from '../src/data/level.ts';
import { MOUSE as M, TUNING as T, type Character } from '../src/data/tuning.ts';
import { playSegment } from './replay.ts';

const character = (process.argv[2] ?? 'hamster') as Character;
const seconds = Number(process.argv[3] ?? 60);
const targetY = Number(process.env.TARGET_Y ?? Infinity);
let seed = Number(process.argv[4] ?? 1) * 7919;
const out = process.argv[5] ?? `tools/route-${character}.json`;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hz = T.hz;

/** A short burst of play, as five-number groups. */
function macro(sim: ClimbSim): number[] {
  const u = rnd();
  if (character === 'hamster') {
    if (u < 0.3) return [0, 0, rnd() < 0.5 ? -1 : 1, 0, Math.floor(hz * (0.08 + rnd() * 0.6))];
    if (u < 0.38) return [0, 0, 0, 0, Math.floor(hz * (0.1 + rnd() * 0.5))];
    // Jump: pull back for a moment, let go, then wait while it flies (maybe rolling the ball in the air)
    const a = Math.PI * (rnd() < 0.85 ? 0.12 + rnd() * 0.76 : rnd()), p = (0.25 + rnd() * 0.75) * T.armMax;
    const ax = Math.cos(a) * p, ay = Math.sin(a) * p, roll = rnd() < 0.3 ? (rnd() < 0.5 ? -1 : 1) : 0;
    return [ax, ay, roll, 1, 3, ax, ay, 0, 0, 1, 0, 0, roll, 0, Math.floor(hz * (0.3 + rnd() * 0.8))];
  }
  // mouse
  if (u < 0.25) return [0, 0, rnd() < 0.5 ? -1 : 1, 0, Math.floor(hz * (0.08 + rnd() * 0.6))];
  if (u < 0.32) return [0, 0, 0, 0, Math.floor(hz * (0.1 + rnd() * 0.4))];
  if (sim.cableSolid >= 0) {
    // Still hanging from the last move: reel and swing, or let go
    if (rnd() < 0.3) return [0, 0, 0, 0, Math.floor(hz * (0.05 + rnd() * 0.6))];
    const r = M.cableMin + rnd() * (M.cableMax - M.cableMin);
    return [0, r, rnd() < 0.5 ? -1 : rnd() < 0.5 ? 1 : 0, 1, Math.floor(hz * (0.1 + rnd() * 0.7))];
  }
  const a = Math.PI * (rnd() < 0.85 ? 0.08 + rnd() * 0.84 : rnd() * 2);
  const dx = Math.cos(a), dy = Math.sin(a);
  const r = M.cableMin + rnd() * (M.cableMax - M.cableMin), swing = rnd() < 0.5 ? (rnd() < 0.5 ? -1 : 1) : 0;
  const seq = [dx * M.cableMax, dy * M.cableMax, 0, 1, 1, dx * r, dy * r, swing, 1, Math.floor(hz * (0.15 + rnd() * 0.8))];
  if (rnd() < 0.6) seq.push(0, 0, 0, 0, Math.floor(hz * (0.05 + rnd() * 0.5)));
  return seq;
}

interface Node { s: number[]; parent: number; moves: number[]; x: number; y: number; tries: number; t: number }
const nodes: Node[] = [], cells = new Map<string, number>();
const sim = new ClimbSim(character);
for (let i = 0; i < 120; i++) sim.step();
const add = (parent: number, moves: number[], t: number) => {
  const key = `${Math.floor(sim.bx / 0.45)},${Math.floor(sim.by / 0.45)},${sim.cableSolid >= 0 ? 1 : 0}`;
  const old = cells.get(key);
  if (old !== undefined && nodes[old].t <= t) return;
  nodes.push({ s: sim.save(), parent, moves, x: sim.bx, y: sim.by, tries: 0, t });
  cells.set(key, nodes.length - 1);
};
add(-1, [], 0);
const t0 = Date.now();
let best = 0, won = -1, rollouts = 0;
while (Date.now() - t0 < seconds * 1000 && won < 0) {
  const top = [...cells.values()].sort((a, b) => nodes[b].y - nodes[a].y);
  for (let k = 0; k < 150 && won < 0; k++) {
    const u = rnd();
    const pool = u < 0.45 ? Math.min(25, top.length) : u < 0.6 ? Math.min(160, top.length) : top.length;
    let pick = top[Math.floor(rnd() * pool)];
    for (let q = 0; q < 7; q++) { const alt = top[Math.floor(rnd() * pool)]; if (nodes[alt].tries < nodes[pick].tries) pick = alt; }
    nodes[pick].tries++;
    sim.load(nodes[pick].s);
    const moves: number[] = [];
    const n = 1 + Math.floor(rnd() * 4);
    for (let m = 0; m < n && won < 0; m++) {
      const seq = macro(sim);
      for (let g = 0; g < seq.length && won < 0; g += 5) {
        const done = playSegment(sim, seq, g);
        moves.push(...seq.slice(g, g + 4), done);
        if (sim.won) { nodes.push({ s: sim.save(), parent: pick, moves: moves.slice(), x: sim.bx, y: sim.by, tries: 0, t: sim.time }); won = nodes.length - 1; }
      }
      const resting = (sim.grounded || sim.cableSolid >= 0) && Math.abs(sim.bvx) + Math.abs(sim.bvy) < 2.5;
      if (won < 0 && resting) add(pick, moves.slice(), sim.time);
    }
    rollouts++;
    if (cells.size && [...cells.values()].some((i) => nodes[i].y >= targetY)) { console.log(`REACHED y ${targetY} after ${rollouts} rollouts, ${((Date.now() - t0) / 1000).toFixed(1)}s`); process.exit(0); }
  }
  const y = Math.max(...[...cells.values()].map((i) => nodes[i].y));
  if (y > best + 0.4) { best = y; const nd = nodes.find((q) => q.y === y)!; console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s  best (${nd.x.toFixed(1)}, ${y.toFixed(1)})  cells ${cells.size}  rollouts ${rollouts}`); }
}
let end = won;
if (end < 0) end = [...cells.values()].reduce((a, b) => (nodes[b].y > nodes[a].y ? b : a));
const path: number[] = [];
for (let i = end; i > 0; i = nodes[i].parent) path.push(i);
path.reverse();
console.log(won >= 0 ? `CLIMBED to (${GOAL.x}, ${GOAL.y}) as ${character} in ${nodes[won].t.toFixed(1)}s of play, ${rollouts} rollouts` : `stuck at ${nodes[end].x.toFixed(1)}, ${nodes[end].y.toFixed(1)}`);
writeFileSync(out, JSON.stringify(path.flatMap((i) => nodes[i].moves)));
writeFileSync(`/tmp/plot-${character}.json`, JSON.stringify({
  s: (await import('../src/data/level.ts')).SOLIDS.map((s, i) => ({ c: !!s.c, t: s.tint, w: [...new ClimbSim().shape(i)] })),
  cells: [...cells.values()].map((i) => [nodes[i].x, nodes[i].y]),
  path: path.map((i) => [nodes[i].x, nodes[i].y]),
}));
