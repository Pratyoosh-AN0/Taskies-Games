// One room: lobby, votes, bots, stopwatch and car relay. It knows nothing about
// sockets, so the same file runs under Node, in the Windows exe and inside the
// Android app. hub.js decides who is in which room.
import { MAX_PLAYERS, COLORS, LAPS, GRIDS, PACES, TIMES, STEP, SEND_HZ, F_AUTO, F_OFF, F_SAFE, ENVS } from './const.js';
import { buildTrack, packTrack } from './track.js';
import { newCar, placeOnGrid, stepCar, locate, advance, collide, shove, towFrom, botInput, recover, touch } from './sim.js';
import { PRESETS } from './presets.js';
import { clock } from './clock.js';

export const now = () => Math.round(clock.now());
export const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const info = t => ({ len: Math.round(t.len), corners: t.corners, bridges: t.bridges, straight: t.straight });
const READY = PRESETS.map(p => ({ id: p.id, name: p.name, by: '', color: 7, pts: p.pts, flip: false, start: 0, env: p.env, desc: p.desc, ready: true, ...(p.country ? { country: p.country } : {}), ...(p.street ? { street: p.street } : {}), ...(p.m !== undefined ? { m: p.m } : {}), ...(p.len ? { len: p.len, corners: p.corners, bridges: p.bridges, straight: p.straight } : info(buildTrack(p.pts).track)) }));

// meta: {code, name, group, main}. onKick(token) and onChange() call back into the hub.
// Solo extras: `extra` circuits of your own, `recs` saved lap records, `rules`, a fixed bot
// `roster` for the tour, and `watch` for a race with bots only.
export function createRoom(meta, { urls, onKick, onChange, extra = [], recs = {}, rules = {}, roster = null, watch = false }) {
// Each room keeps its own time, so one race can stop without stopping anyone else's.
let held = 0, lost = 0, heldBy = 0; const time = () => (held || clock.now()) - lost, now = () => Math.round(time());
function hold(p) {
  if (!!p === !!held) return; if (p) { held = clock.now(); heldBy = p.id; } else { lost += clock.now() - held; held = heldBy = 0; }
  all(pausedMsg());
}
const pausedMsg = () => ({ t: 'paused', on: !!held, by: heldBy, name: players.get(heldBy)?.name || '', now: now() });
const players = new Map();   // id -> {id, token, name, color, ws, wins, vote, loaded}
const wall = []; for (const w of extra) { const b = buildTrack(w.pts, w.flip, w.start || 0, w.m); if (b.ok) wall.push({ by: '', color: 7, start: 0, ...w, ...info(b.track) }); }
for (const w of READY) wall.push({ ...w }); for (const w of wall) if (recs[w.id]) w.rec = recs[w.id];
const set = { laps: 3, grid: 6, pace: 'quick', time: 'day', pens: true, kind: 'race', ...rules };
let nextId = 1, nextTrack = 1, leader = 0, race = null, phase = 'lobby';

const send = (p, o) => { if (p.ws?.open) p.ws.send(JSON.stringify(o)); };
const all = o => { const s = JSON.stringify(o); for (const p of players.values()) if (p.ws?.open) p.ws.send(s); };
const online = () => [...players.values()].filter(p => p.ws);
function lobby() {
  if (!players.get(leader)?.ws) leader = online()[0]?.id || 0;
  onChange(); all({ t: 'lobby', phase, leader, set, urls: urls(), players: [...players.values()].map(p => ({ id: p.id, name: p.name, color: p.color, wins: p.wins, vote: p.vote, on: !!p.ws })), wall: wall.map(w => w.id) });
}
const wallMsg = w => ({ t: 'track', id: w.id, name: w.name, by: w.by, color: w.color, ...(w.ready ? {} : { pts: w.pts }), flip: w.flip, start: w.start, env: w.env, desc: w.desc || '', ...(w.ready ? { ready: true } : {}), ...(w.country ? { country: w.country } : {}), ...(w.street ? { street: w.street } : {}), ...(w.m !== undefined ? { m: w.m } : {}), len: w.len, corners: w.corners, bridges: w.bridges, straight: w.straight, rec: w.rec ? { name: w.rec.name, ms: w.rec.ms, color: w.rec.color } : null });
const freeColor = want => { const used = new Set([...players.values()].map(p => p.color)); if (Number.isInteger(want) && COLORS[want] && !used.has(want)) return want; return COLORS.findIndex((_, i) => !used.has(i)); };

function drop(p) { players.delete(p.id); for (const q of players.values()) if (!wall.some(w => w.id === q.vote)) q.vote = null; }

/* A session is one device, owned by the hub. `ws` is its live connection. */
const holds = token => [...players.values()].some(p => p.token === token);
const full = () => [...players.values()].filter(p => p.ws || race?.cars.some(c => c.id === p.id)).length >= MAX_PLAYERS;
function enter(s) {
  let me = [...players.values()].find(p => p.token === s.token);
  if (me) me.name = s.name;
  else {
    for (const p of [...players.values()]) if (players.size >= MAX_PLAYERS && !p.ws && !race?.cars.some(c => c.id === p.id)) drop(p);
    if (players.size >= MAX_PLAYERS) return false;
    while (players.has(nextId) || race?.cars.some(c => c.id === nextId)) nextId = nextId % 199 + 1;
    me = { id: nextId, token: s.token, name: s.name, color: freeColor(s.color), wins: 0, vote: null }; nextId = nextId % 199 + 1; players.set(me.id, me);
  }
  me.ws = s.ws; clearTimeout(me.bye); s.player = me;
  send(me, { t: 'welcome', id: me.id, color: me.color, now: now(), room: { code: api.code, name: api.name, main: api.main } });
  for (const w of wall) send(me, wallMsg(w));
  lobby();
  if (race) { me.loaded = false; send(me, raceMsg()); if (race.goAt) send(me, { t: 'go', at: race.goAt }); if (phase === 'results') send(me, race.results); }
  if (held || lost) send(me, pausedMsg());
  return true;
}
// Same page, new connection: it still has the tracks and the 3D world, so just carry on.
function resume(s, raceId) {
  const me = [...players.values()].find(p => p.token === s.token); if (!me) return enter(s);
  me.ws = s.ws; clearTimeout(me.bye); s.player = me; send(me, { t: 'resumed' }); lobby();
  if (race && race.id !== raceId) { me.loaded = false; send(me, raceMsg()); } else if (!race && raceId) send(me, { t: 'tolobby' });
  if (race) { if (race.goAt) send(me, { t: 'go', at: race.goAt }); if (phase === 'results') send(me, race.results); }
  if (held || lost) send(me, pausedMsg());
  return true;
}
// Lost connection: keep the seat warm. Left on purpose: free it.
function leave(s, onPurpose) {
  const p = s.player; s.player = null; if (!p || p.ws !== s.ws) return; p.ws = null; if (held && p.id === heldBy) hold(null);
  const c = race?.cars.find(c => c.id === p.id); if (c) c.auto = true;
  if (onPurpose) drop(p); else p.bye = setTimeout(() => { if (!p.ws && !race?.cars.some(c => c.id === p.id)) { drop(p); lobby(); } }, 15000);
  if (!online().length) { race = null; phase = 'lobby'; emptyAt = now(); }
  lobby(); maybeGo();
}
let emptyAt = now(), raceNo = 0;
const api = { ...meta, enter, resume, leave, tick, now, holds, full, message: (s, m) => s.player && handle(s.player, m), state: (s, d) => s.player && carState(s.player, d), rename: s => { if (s.player) { s.player.name = s.name; lobby(); } },
  invite: () => { set.grid = 0; }, get count() { return online().length; }, get phase() { return phase; }, get idle() { return online().length ? 0 : now() - emptyAt; }, close() { for (const p of players.values()) clearTimeout(p.bye); } };

function handle(p, m) {
  const boss = p.id === leader;
  switch (m.t) {
    case 'me':
      if (m.name) p.name = clean(m.name, 12) || p.name;
      if (phase === 'lobby' && Number.isInteger(m.color) && m.color !== p.color) p.color = freeColor(m.color) === m.color ? m.color : p.color;
      return lobby();
    case 'vote': if (wall.some(w => w.id === m.id)) p.vote = p.vote === m.id ? null : m.id; return lobby();
    case 'draw': {
      if (!Array.isArray(m.pts) || m.pts.length > 400 || now() - (p.lastDraw || -9e9) < 700) return;
      p.lastDraw = now();
      const pts = m.pts.filter(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1])).map(q => [Math.round(Math.max(-5000, Math.min(5000, q[0]))), Math.round(Math.max(-5000, Math.min(5000, q[1])))]);
      const unit = Number.isFinite(m.m) && m.m >= .5 && m.m <= 2 ? m.m : undefined;
      const start = Number.isFinite(m.start) ? Math.max(-1, Math.min(1, m.start)) : 0, b = buildTrack(pts, !!m.flip, start, unit); if (!b.ok) return send(p, { t: 'toast', msg: b.msg });
      const w = { id: 't' + nextTrack++, name: clean(m.name, 18) || p.name + "'s loop", by: p.name, color: p.color, pts, flip: !!m.flip, start, env: ENVS.includes(m.env) ? m.env : 'country', ...(unit !== undefined ? { m: unit } : {}), ...info(b.track) };
      if (m.rec && Number.isFinite(m.rec.ms) && m.rec.ms > 8000 && m.rec.ms < 900000) w.rec = { name: clean(m.rec.name, 12) || 'A friend', ms: Math.round(m.rec.ms), color: 7 };
      const own = wall.filter(x => !x.ready); if (own.length >= 16) { const old = own[own.length - 1], dead = wall.indexOf(old); wall.splice(dead, 1); for (const q of players.values()) if (q.vote === old.id) q.vote = null; }
      wall.unshift(w); p.vote = w.id; all(wallMsg(w)); return lobby();
    }
    case 'set':
      if (!boss) return;
      if (LAPS.includes(m.laps)) set.laps = m.laps; if (GRIDS.includes(m.grid)) set.grid = m.grid;
      if (typeof m.pens === 'boolean') set.pens = m.pens; if (m.kind === 'race' || m.kind === 'practice') set.kind = m.kind;
      if (Object.hasOwn(PACES, m.pace)) set.pace = m.pace; if (TIMES.includes(m.time)) set.time = m.time;
      return lobby();
    case 'pause':   // whoever leads the room can stop the race for everyone
      if (!m.on) { if (held && (boss || p.id === heldBy)) hold(null); }
      else if (!held && race?.goAt && phase === 'race' && (boss || online().length === 1)) hold(p);
      return;
    case 'start': if (boss && phase !== 'race') startRace(m.again ? race?.wallId : online().some(q => q.vote) ? null : m.wall); return;
    case 'restart': if (boss && race && online().length === 1) startRace(race.wallId); return;
    case 'lobby': if (boss && race) { hold(null); race = null; phase = 'lobby'; for (const q of [...players.values()]) if (!q.ws) drop(q); all({ t: 'tolobby' }); lobby(); } return;
    case 'loaded': p.loaded = true; return maybeGo();
    case 'ghost': {   // the lap that set the record, for everyone to chase
      const w = wall.find(x => x.id === m.id); if (!w?.rec || w.rec.pid !== p.id || w.rec.ms !== m.ms || !Array.isArray(m.d) || m.d.length > 7200 || m.d.length % 3 || !m.d.every(Number.isFinite)) return;
      w.rec.ghost = m.d; return;
    }
    case 'touch': {   // cars bounce apart before the next position update, so each device reports its own contacts
      const a = race?.cars.find(c => c.id === p.id), b = race?.cars.find(c => c.id === m.id); if (!race || phase !== 'race' || !a || !b || a === b || a.auto || ![m.v, m.f, m.along].every(Number.isFinite) || Math.hypot(a.x - b.x, a.z - b.z) > 25 || (a.flags | b.flags) & F_SAFE) return; knock(a, b, m); return race.pens && contact(a, b, m, now()); }
    case 'back': { const c = race?.cars.find(c => c.id === p.id); if (c && c.auto && !c.done) { c.auto = false; c.at = now(); send(p, { t: 'control', x: c.x, z: c.z, yaw: c.yaw, vx: c.vx, vz: c.vz, i: c.i, prog: c.prog, pi: c.pi, ers: c.ers, pen: c.pen }); } return; }
    case 'kick': if (boss && m.id !== p.id) { const q = players.get(m.id); if (q && phase === 'lobby') { q.ws ? onKick(q.token) : drop(q); lobby(); } } return;
  }
}

/* ---------- race ---------- */
// aggr: how often they dive for a gap. def: how often they cover the inside. push: how little room
// they leave. slip: how often they get a corner wrong.
const BOTS = [
  { name: 'Okafor', how: 'Sits close and looks for a gap at every corner.', hunt: 1, aggr: .7, push: .4 }, { name: 'Lindqvist', how: 'Hard to pass. Covers the inside.', guard: 1, def: .85, push: .6 },
  { name: 'Moreau', how: 'The same lap, every lap.', flat: 1, slip: .004 }, { name: 'Tanaka', how: 'Quick, and sometimes too quick.', wild: 1, aggr: .6, slip: .07 },
  { name: 'Haddad', how: 'Gets faster when the end is in sight.', late: 1, aggr: .5 }, { name: 'Pires', how: 'Best starts on the grid.', jump: 1, def: .5 },
  { name: 'Novak', how: 'Races clean and leaves you room.', clean: 1, aggr: .3, push: 0 }, { name: 'Baines', how: 'Slow to start, then relentless.', late: 1, hunt: 1, aggr: .6, push: .5 },
  { name: 'Iyer', how: 'Brakes later than is sensible.', wild: 1, hunt: 1, aggr: .85, push: .7, slip: .055 }, { name: 'Duval', how: 'Never puts a wheel wrong.', flat: 1, clean: 1, aggr: .3, push: .1, slip: .003 }];
function pickTrack(force) {
  const f = wall.find(w => w.id === force); if (f) return f;
  const n = new Map(); for (const p of online()) if (p.vote) n.set(p.vote, (n.get(p.vote) || 0) + 1);
  const top = Math.max(0, ...n.values()), pool = top ? wall.filter(w => n.get(w.id) === top) : wall;
  return pool[Math.floor(Math.random() * pool.length)];
}
function startRace(force) {
  hold(null);
  const w = pickTrack(force), track = buildTrack(w.pts, w.flip, w.start, w.m).track, humans = watch ? [] : online(), cars = [];
  for (const p of [...players.values()]) if (!p.ws) drop(p);
  // Last race's winner starts at the back; bots fill the front rows.
  const order = [...humans].sort((a, b) => a.wins - b.wins || Math.random() - .5), nBots = Math.max(0, Math.min(MAX_PLAYERS, set.grid) - humans.length);
  const used = new Set(humans.map(p => p.color)), spare = COLORS.map((_, i) => i).filter(i => !used.has(i)), names = roster ? roster.map(n => BOTS.find(b => b.name === n)).filter(Boolean) : [...BOTS].sort(() => Math.random() - .5);
  for (let k = 0; k < nBots; k++) { const c = newCar(200 + k); const b = names[k]; c.how = b.how; c.bot = { ...b, base: PACES[set.pace] * (1 - k * .007), pace: .8, lane: b.guard ? 1.1 : (k % 5 - 2) * .5, react: b.jump ? 0 : 120 + Math.random() * 380, form: 0 }; if (set.pace === 'easy') { c.bot.aggr = (b.aggr ?? .4) * .45; c.bot.push = (b.push ?? .3) * .4; } c.name = b.name; c.color = spare[k]; cars.push(c); }
  for (const p of order) { const c = newCar(p.id); c.name = p.name; c.color = p.color; c.bot = { base: .9, pace: .9, lane: 0, react: 0, tame: 1 }; c.human = true; cars.push(c); }
  const practice = set.kind === 'practice';
  cars.forEach((c, k) => { placeOnGrid(track, c, k); c.wet = set.time === 'rain'; c.pen = 0; c.cuts = 0; c.noted = 0; c.slot = k; c.auto = !c.human; c.stamp = c.at = 0; c.best = 0; c.last = 0; c.lap = 0; c.done = 0; c.stuck = 0; c.sb = c.sAt = 0; c.pbs = [0, 0, 0]; c.laps = []; c.hist = []; c.top = 0; c.cut = false; });
  for (const p of humans) p.loaded = false;
  race = { id: ++raceNo, wallId: w.id, w, track, packed: packTrack(track), cars, laps: practice ? 999 : set.laps, practice, pens: set.pens && !practice, inc: [], pairs: new Map(), met: new Map(), time: set.time, goAt: 0, made: now(), endAt: 0, ord: [], sbest: [0, 0, 0], fl: null };
  phase = 'race'; lobby(); all(raceMsg());
}
const raceMsg = () => ({ t: 'race', id: race.id, track: race.packed, name: race.w.name, country: race.w.country || '', by: race.w.by, color: race.w.color, wall: race.wallId, env: race.w.env, desc: race.w.desc || '', rec: race.w.rec ? { name: race.w.rec.name, ms: race.w.rec.ms, ghost: race.w.rec.ghost || null } : null, laps: race.laps, practice: race.practice, pens: race.pens, time: race.time, cars: race.cars.map(c => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, slot: c.slot, how: c.how })) });
function maybeGo() {
  if (!race || race.goAt || phase !== 'race') return;
  const w = online().filter(p => race.cars.some(c => c.id === p.id) && !p.loaded);
  if (w.length && now() - race.made < 15000) return;
  race.goAt = now() + (watch ? 400 : race.practice ? 5200 : 8200); for (const c of race.cars) c.at = race.goAt; all({ t: 'go', at: race.goAt });
}
function carState(p, b) {
  if (!race || held || phase !== 'race' || b.byteLength < 31) return; const v0 = new DataView(b.buffer, b.byteOffset, b.byteLength); if (v0.getUint8(0) !== 1) return;
  const c = race.cars.find(c => c.id === p.id); if (!c || c.auto || c.done) return;
  const stamp = v0.getUint32(1, true), v = [5, 9, 13, 17, 21, 25].map(o => v0.getFloat32(o, true)); if (!v.every(Number.isFinite)) return;
  if (!race.goAt || now() < race.goAt - 50) { c.at = now(); return; }
  const prev = c.prog, ps = c.stamp || race.goAt; [c.x, c.z, c.yaw, c.vx, c.vz, c.r] = v; c.steer = v0.getInt8(29) / 100; c.flags = v0.getUint8(30) & 127; c.stamp = Math.min(stamp, now() + 5); c.at = now();
  c.speed = c.vx * Math.sin(c.yaw) + c.vz * Math.cos(c.yaw); locate(race.track, c); if (c.dist > 40) locate(race.track, c, true);
  passLine(c, prev, ps, c.stamp);
}
function passLine(c, prev, t0, t1) {
  const lapped = advance(race.track, c), L = race.track.len, S = L / 3; if (c.done) return;
  if (c.speed > c.top) c.top = c.speed;
  if (!c.cut && Math.abs(c.d) > race.track.w[c.i] + 1.7 && c.speed > 12 && c.prog > 0 && !(c.flags & F_SAFE)) { c.cut = true; const p = players.get(c.id); if (p && !c.auto) send(p, { t: 'cut' }); strike(c); }
  for (let b = Math.floor(prev / S) + 1; b <= Math.floor(c.prog / S); b++) if (b >= 1 && b > c.sb) {
    const at = t0 + (t1 - t0) * Math.min(1, Math.max(0, (b * S - prev) / (c.prog - prev || 1))) - race.goAt, ms = Math.round(at - c.sAt), k = (b - 1) % 3; c.sAt = at; c.sb = b;
    const top = !race.sbest[k] || ms < race.sbest[k], own = !c.pbs[k] || ms < c.pbs[k]; if (top) race.sbest[k] = ms; if (own) c.pbs[k] = ms;
    all({ t: 'sec', id: c.id, k, ms, c: top ? 2 : own ? 1 : 0 });
  }
  if (!lapped) return; const line = Math.floor(c.prog / L) * L; if (line / L <= c.lap) return;
  const at = t0 + (t1 - t0) * Math.min(1, Math.max(0, (line - prev) / (c.prog - prev || 1))) - race.goAt;
  const lap = at - c.last; c.lap++; c.last = at; const ok = !c.cut, ms = Math.round(lap); c.cut = false; c.laps.push(ok ? ms : -ms); if (ok && (!c.best || lap < c.best)) c.best = lap;
  const fl = ok && (!race.fl || ms < race.fl.ms); if (fl) race.fl = { id: c.id, ms }; c.hist.push(standings().indexOf(c) + 1);
  const w = race.w, p = players.get(c.id); if (ok && p && !c.auto && (!w.rec || ms < w.rec.ms)) { w.rec = { name: c.name, ms, color: c.color, pid: c.id }; send(p, { t: 'record', id: w.id, ms }); all(wallMsg(w)); }
  all({ t: 'lap', id: c.id, lap: c.lap, ms, ok, fl, total: Math.round(at) });
  if (c.lap >= race.laps && !c.done) {
    c.done = Math.round(at); c.auto = true; c.bot.pace = .72; c.bot.done = 1;
    // Nobody can hold up the room: the flag drops 45 s after the first human, 70 s after the first bot.
    const end = now() + (c.human ? 45000 : 70000); if (!race.endAt || (c.human && !race.humanIn && end < race.endAt)) { race.endAt = end; all({ t: 'closing', at: end }); } if (c.human) race.humanIn = true;
  }
}
/* ---------- stewards ---------- */
const total = c => c.done + c.pen * 1000;
function penalise(c, sec, why) { if (!race.pens || c.done && race.fin) return; c.pen += sec; all({ t: 'pen', id: c.id, sec, why, pen: c.pen }); }
// Three deleted laps earn a warning, and every one after that costs five seconds.
function strike(c) { if (!race.pens) return; c.cuts++; if (c.cuts === 3) all({ t: 'warn', id: c.id }); else if (c.cuts > 3) penalise(c, 5, 'track limits'); }
// h.f above zero means a is in front. h.along is how fast the gap was closing.
function contact(a, b, h, at) {
  if (h.v < 5.5) return; const key = pairOf(a, b); if (at - (race.pairs.get(key) || -9e9) < 5000) return; race.pairs.set(key, at);
  all({ t: 'hit', a: a.id, b: b.id, v: Math.round(h.v) }); if (Math.abs(h.f) < 1.6 || h.along < 4 || at - race.goAt < 7000) return;   // side by side, or the first corner: racing incident
  const front = h.f > 0 ? a : b, rear = h.f > 0 ? b : a; race.inc.push({ at: at + 2000, front, rear, v: h.along, u: front.speed, off: front.flags & F_OFF });
}
// A hard hit from behind is noted, then judged two seconds later by what it did to the car in front.
function watchContact(at) {
  if (!race.pens) return; const C = race.cars;
  for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
    const h = touch(C[i], C[j]); if (h && h.v > 5.5) contact(C[i], C[j], h, at);
  }
  while (race.inc.length && race.inc[0].at < at) { const q = race.inc.shift(), f = q.front; if (f.done || q.rear.done || q.off) continue; if (at - (q.rear.judged || -9e9) < 12000) continue;
    if (f.flags & F_OFF && f.prog < q.rear.prog + 40 || f.speed < q.u * .5 && f.speed < safeHere(f) * .5 || (q.v > 9 && f.prog < q.rear.prog)) { q.rear.judged = at; penalise(q.rear, q.v > 15 ? 10 : 5, 'causing a collision'); } }
}
const safeHere = c => race.track.v[c.i];

// Two cars that met. Whoever saw it first has already moved itself, so pass the same blow on to the other one.
function knock(a, b, m) {
  if (![m.jx, m.jz, m.x, m.z].every(Number.isFinite) || Math.hypot(m.x - b.x, m.z - b.z) > 8) return; const key = pairOf(a, b), t = now(); if (t - (race.met.get(key) || -9e9) < 240) return; race.met.set(key, t); const l = Math.hypot(m.jx, m.jz), k = l > 45 ? 45 / l : 1;
  if (b.auto) shove(b, -m.jx * k, -m.jz * k, m.x, m.z); else { const p = players.get(b.id); if (p) send(p, { t: 'shove', id: a.id, jx: -m.jx * k, jz: -m.jz * k, x: m.x, z: m.z }); }
}
const pairOf = (a, b) => Math.min(a.id, b.id) * 1000 + Math.max(a.id, b.id);

function standings() {
  const o = [...race.cars].sort((a, b) => race.practice ? (a.best || 9e9) - (b.best || 9e9) || a.slot - b.slot : a.done && b.done ? total(a) - total(b) : a.done ? -1 : b.done ? 1 : b.prog - a.prog || a.slot - b.slot);
  return o;
}
function finish() {
  // Anyone still on the road when the race closes is placed by where they would have finished.
  if (!race.practice && race.cars.some(c => c.done)) for (const c of race.cars) if (!c.done) { const t = now() - race.goAt; c.done = Math.round(t + Math.max(.1, race.laps * race.track.len - c.prog) / Math.max(15, c.prog / t * 1000) * 1000); c.proj = true; }
  const o = standings(); phase = 'results';
  const w = o.find(c => c.done && c.human && !c.proj) && o[0].human ? players.get(o[0].id) : null; if (w) w.wins++;
  race.results = { t: 'results', name: race.w.name, country: race.w.country || '', rows: o.map((c, k) => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, pos: k + 1, total: c.done && total(c), proj: c.proj, pen: c.pen, best: Math.round(c.best), lap: c.lap, laps: c.laps, hist: c.hist, top: Math.round(c.top * 3.6), slot: c.slot + 1 })) };
  all(race.results); lobby();
}

let simT = time(), sendT = 0, slowT = 0;
const bytes = new Uint8Array(6 + MAX_PLAYERS * 27), buf = new DataView(bytes.buffer);
function tick() {
  if (held) return; const t = time(); if (t - simT > 250) simT = t - 250;
  while (t - simT >= STEP * 1000) { simT += STEP * 1000; if (race && phase !== 'lobby' && race.goAt && simT >= race.goAt) simulate(simT); }
  if (race && phase !== 'lobby' && t - sendT >= 1000 / SEND_HZ - 2) { sendT = t; snapshot(); }
  if (race && phase === 'race' && t - slowT > 250) {
    slowT = t; maybeGo(); const o = standings(), L = race.track.len, ord = o.map(c => [c.id, c.lap, Math.round(c.prog), c.done, c.pen, Math.round(c.best || 0)]); all({ t: 'ord', o: ord });
    const hum = race.cars.filter(c => c.human), cars0 = () => race.cars;
    if (race.goAt && !(race.practice && hum.some(c => players.get(c.id)?.ws)) && ((hum.length ? hum : cars0()).every(c => c.done || (c.human && !players.get(c.id)?.ws)) || (race.endAt && now() > race.endAt))) { if (!race.fin) race.fin = now() + 2500; else if (now() > race.fin) finish(); }
  }
}
function simulate(at) {
  const { track, cars } = race;
  // Bots react to where a human car is now, not where its last message left it.
  const seen = cars.map(c => { if (c.auto) return c; const g = c.ghost ||= newCar(c.id), a = Math.min(.15, Math.max(0, (at - c.stamp) / 1000)); if (!c.stamp) return c; Object.assign(g, { x: c.x + c.vx * a, z: c.z + c.vz * a, vx: c.vx, vz: c.vz, yaw: c.yaw + c.r * a, y: c.y, d: c.d, speed: c.speed, auto: false, of: c }); return g; });
  for (const c of cars) {
    if (!c.auto) { if (now() - c.at > 1500) c.auto = true; else continue; }   // phone locked, tab hidden: autopilot takes the wheel
    const b = c.bot, since = at - race.goAt, frac = c.prog / (race.laps * track.len), prev = c.prog;
    if (!c.done) b.pace = b.base * (1 + (b.late ? -.02 + .05 * Math.max(0, frac) : 0) + (b.wild ? .025 * Math.sin(since / 5200 + c.slot * 2) + .012 : 0) + (b.flat ? .006 : 0) + (b.form || 0));
    if (!c.human && c.lap !== b.lapSeen) { b.lapSeen = c.lap; b.form = b.flat ? 0 : Math.max(-.012, Math.min(.012, (b.form || 0) + (Math.random() - .5) * .014)); }   // good laps and bad laps
    const inp = botInput(track, c, b, seen); if (since < b.react) inp.throttle = 0; else if (b.jump && since < 3500) inp.throttle = 1;
    stepCar(track, c, inp, STEP, towFrom(c, seen) * (b.hunt ? 1.25 : 1));
    c.stuck = Math.abs(c.speed) < 2.5 || Math.sin(c.yaw) * c.cx + Math.cos(c.yaw) * c.cz < -.1 ? c.stuck + STEP : Math.max(0, c.stuck - STEP * 2); if (c.stuck > 2.2) { recover(track, c); c.stuck = 0; }
    c.stamp = Math.round(at); passLine(c, prev, at - STEP * 1000, at);
  }
  // Everyone has moved: now see who is touching whom. People move their own car, so only the bot side of those is done here.
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j]; if (!a.auto && !b.auto) continue; const A = a.auto ? a : seen[i], B = b.auto ? b : seen[j], key = pairOf(a, b), fresh = at - (race.met.get(key) || -9e9) < 240, h = collide(A, B, a.auto, b.auto, fresh && !(a.auto && b.auto)); if (!h || a.auto && b.auto || fresh || h.v < 1.2) continue;
    race.met.set(key, at); const hum = a.auto ? b : a, sg = a.auto ? -1 : 1, p = players.get(hum.id); if (p) send(p, { t: 'shove', id: a.auto ? a.id : b.id, jx: h.jx * sg, jz: h.jz * sg, x: h.x, z: h.z });
  }
  for (const c of cars) if (c.auto) locate(track, c);
  watchContact(at);
}
function snapshot() {
  buf.setUint8(0, 2); buf.setUint32(1, now(), true); buf.setUint8(5, race.cars.length); let o = 6;
  for (const c of race.cars) {
    // Human cars are moved on by dead reckoning on each device, using their own timestamp.
    buf.setUint8(o, c.id); buf.setUint32(o + 1, c.stamp || 0, true); buf.setFloat32(o + 5, c.x, true); buf.setFloat32(o + 9, c.z, true); buf.setFloat32(o + 13, c.yaw, true);
    buf.setInt16(o + 17, Math.round(c.vx * 100), true); buf.setInt16(o + 19, Math.round(c.vz * 100), true); buf.setInt16(o + 21, Math.round(Math.max(-9, Math.min(9, c.r)) * 3000), true);
    buf.setInt8(o + 23, Math.round(c.steer * 100)); buf.setUint8(o + 24, (c.flags & 127) | (c.auto ? F_AUTO : 0)); buf.setUint16(o + 25, c.i, true); o += 27;
  }
  const out = bytes.slice(0, o);
  for (const p of players.values()) if (p.ws?.open && !(p.ws.queued > 20000)) p.ws.send(out);
}
return api;
}
