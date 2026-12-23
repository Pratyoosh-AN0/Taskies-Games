/** node tools/check.ts : fast headless checks. Run after touching tuning.ts or level.ts. */
import { existsSync, readFileSync } from 'node:fs';
import { SOLIDS, START } from '../src/data/level.ts';
import { TUNING as T } from '../src/data/tuning.ts';
import { ClimbSim, sin } from '../src/sim/ClimbSim.ts';
import { replay } from './replay.ts';

let bad = 0;
const ok = (name: string, pass: boolean, note = '') => { console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}${note ? `  (${note})` : ''}`); if (!pass) bad++; };

let convex = true;
for (const s of SOLIDS) {
  const p = s.pts;
  if (!p) continue;
  for (let i = 0; i < p.length; i += 2) {
    const n = p.length, a = i, b = (i + 2) % n, c = (i + 4) % n;
    if ((p[b] - p[a]) * (p[c + 1] - p[b + 1]) - (p[b + 1] - p[a + 1]) * (p[c] - p[b]) <= 0) convex = false;
  }
}
ok('every polygon is convex and counter-clockwise', convex);

let worst = 0;
for (let a = -20; a < 20; a += 0.01) worst = Math.max(worst, Math.abs(sin(a) - Math.sin(a)));
ok('the portable sine is accurate', worst < 1e-6, worst.toExponential(1));

const rest = new ClimbSim();
for (let i = 0; i < T.hz * 3; i++) rest.step();
ok('the duck sits still when you do nothing', Math.abs(rest.bx - START.x) < 0.05 && Math.abs(rest.by - T.bodyRadius) < 0.03, `x ${rest.bx.toFixed(3)} y ${rest.by.toFixed(3)}`);

// Random flailing must never produce NaN, tunnelling or silly speeds
const wild = new ClimbSim();
let deep = 0, seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < T.hz * 240; i++) {
  if (i % 40 === 0) wild.aim((rnd() - 0.5) * 6, (rnd() - 0.5) * 6);
  wild.step();
  deep = Math.max(deep, T.bodyRadius - wild.by);
}
ok('four minutes of flailing stays finite and above the desk', Number.isFinite(wild.bx + wild.by + wild.tx + wild.ty) && deep < 0.1, `deepest ${deep.toFixed(3)}`);

// Every place you can fall into must have a way out
// name, x, y, and what counts as out
const pits: [string, number, number, number, number?][] = [
  ['between books and mug', 12.75, 0.5, 3.9], ['inside the mug', 14.6, 2.0, 4.0], ['between mug and PC', 16.5, 0.5, 4.0],
  ['left corner of the desk', -0.8, 0.5, 2.0], ['corner between PC and wardrobe', 23, 9.0, 8.5, 19], ['far left of the cabinet', -9.8, 16.0, 18.6],
];
for (const [name, x, y, goal, left] of pits) {
  const s = new ClimbSim();
  const base = s.save();
  base[0] = x; base[1] = y; base[4] = x + 0.4; base[5] = y + 0.5;
  s.load(base);
  for (let i = 0; i < 120; i++) s.step();
  const pool = [s.save()], seen = new Set<string>();
  let out = false, best = s.by;
  for (let k = 0; k < 30000 && !out; k++) {
    s.load(pool[Math.max(0, pool.length - 1 - Math.floor(rnd() * rnd() * pool.length))]);
    for (let m = 0; m < 3 && !out; m++) {
      const a = rnd() * 6.283, L = 0.6 + rnd() * 1.75, h = 25 + rnd() * 100;
      for (let i = 0; i < h; i++) { s.aim(s.aimX + (Math.cos(a) * L - s.aimX) * 0.08, s.aimY + (Math.sin(a) * L - s.aimY) * 0.08); s.step(); }
      best = Math.max(best, s.by);
      if (s.by > goal && s.grounded && s.bx < (left ?? 99)) out = true;
      const key = `${Math.floor(s.bx / 0.4)},${Math.floor(s.by / 0.4)}`;
      if (!seen.has(key) && (s.grounded || s.tipTouching)) { seen.add(key); pool.push(s.save()); }
    }
  }
  ok(`you can get out: ${name}`, out, `best y ${best.toFixed(1)}`);
}

if (existsSync('tools/route.json')) {
  const moves = JSON.parse(readFileSync('tools/route.json', 'utf8')) as number[];
  const end = replay(moves), again = replay(moves);
  ok('the recorded route reaches the button', end.won, `${end.time.toFixed(0)}s, y ${end.by.toFixed(1)}`);
  ok('the same inputs give the same result', end.bx === again.bx && end.by === again.by);
}
process.exit(bad ? 1 : 0);
