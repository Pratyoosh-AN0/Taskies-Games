// One room: lobby, votes, bots, stopwatch and car relay. It knows nothing about
// sockets, so the same file runs under Node, in the Windows exe and inside the
// Android app. hub.js decides who is in which room.
import { MAX_PLAYERS, COLORS, LAPS, GRIDS, PACES, TIMES, STEP, SEND_HZ, F_AUTO } from './const.js';
import { buildTrack, packTrack } from './track.js';
import { newCar, placeOnGrid, stepCar, locate, advance, bump, towFrom, botInput, recover } from './sim.js';
import { PRESETS } from './presets.js';

export const now = () => Math.round(performance.now());
export const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const info = t => ({ len: Math.round(t.len), corners: t.corners, bridges: t.bridges });
const READY = PRESETS.map(p => ({ id: p.id, name: p.name, by: '', color: 7, pts: p.pts, flip: false, ...info(buildTrack(p.pts).track) }));

// meta: {code, name, group, main}. onKick(token) and onChange() call back into the hub.
export function createRoom(meta, { urls, onKick, onChange }) {
const players = new Map();   // id -> {id, token, name, color, ws, wins, vote, loaded}
const wall = READY.map(w => ({ ...w }));
const set = { laps: 3, grid: 6, pace: 'quick', time: 'day' };
let nextId = 1, nextTrack = 1, leader = 0, race = null, phase = 'lobby';

const send = (p, o) => { if (p.ws?.open) p.ws.send(JSON.stringify(o)); };
const all = o => { const s = JSON.stringify(o); for (const p of players.values()) if (p.ws?.open) p.ws.send(s); };
const online = () => [...players.values()].filter(p => p.ws);
function lobby() {
  if (!players.get(leader)?.ws) leader = online()[0]?.id || 0;
  onChange(); all({ t: 'lobby', phase, leader, set, urls: urls(), players: [...players.values()].map(p => ({ id: p.id, name: p.name, color: p.color, wins: p.wins, vote: p.vote, on: !!p.ws })), wall: wall.map(w => w.id) });
}
const wallMsg = w => ({ t: 'track', id: w.id, name: w.name, by: w.by, color: w.color, pts: w.pts, flip: w.flip, len: w.len, corners: w.corners, bridges: w.bridges });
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
  return true;
}
// Same page, new connection: it still has the tracks and the 3D world, so just carry on.
function resume(s, raceId) {
  const me = [...players.values()].find(p => p.token === s.token); if (!me) return enter(s);
  me.ws = s.ws; clearTimeout(me.bye); s.player = me; send(me, { t: 'resumed' }); lobby();
  if (race && race.id !== raceId) { me.loaded = false; send(me, raceMsg()); } else if (!race && raceId) send(me, { t: 'tolobby' });
  if (race) { if (race.goAt) send(me, { t: 'go', at: race.goAt }); if (phase === 'results') send(me, race.results); }
  return true;
}
// Lost connection: keep the seat warm. Left on purpose: free it.
function leave(s, onPurpose) {
  const p = s.player; s.player = null; if (!p || p.ws !== s.ws) return; p.ws = null;
  const c = race?.cars.find(c => c.id === p.id); if (c) c.auto = true;
  if (onPurpose) drop(p); else p.bye = setTimeout(() => { if (!p.ws && !race?.cars.some(c => c.id === p.id)) { drop(p); lobby(); } }, 15000);
  if (!online().length) { race = null; phase = 'lobby'; emptyAt = now(); }
  lobby(); maybeGo();
}
let emptyAt = now(), raceNo = 0;
const api = { ...meta, enter, resume, leave, tick, holds, full, message: (s, m) => s.player && handle(s.player, m), state: (s, d) => s.player && carState(s.player, d), rename: s => { if (s.player) { s.player.name = s.name; lobby(); } },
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
      const b = buildTrack(pts, !!m.flip); if (!b.ok) return send(p, { t: 'toast', msg: b.msg });
      const w = { id: 't' + nextTrack++, name: clean(m.name, 18) || p.name + "'s loop", by: p.name, color: p.color, pts, flip: !!m.flip, ...info(b.track) };
      const own = wall.filter(x => !x.id.startsWith('p')); if (own.length >= 16) { const dead = wall.indexOf(own[0]); wall.splice(dead, 1); for (const q of players.values()) if (q.vote === own[0].id) q.vote = null; }
      wall.unshift(w); p.vote = w.id; all(wallMsg(w)); return lobby();
    }
    case 'set':
      if (!boss) return;
      if (LAPS.includes(m.laps)) set.laps = m.laps; if (GRIDS.includes(m.grid)) set.grid = m.grid;
      if (Object.hasOwn(PACES, m.pace)) set.pace = m.pace; if (TIMES.includes(m.time)) set.time = m.time;
      return lobby();
    case 'start': if (boss && phase !== 'race') startRace(m.again ? race?.wallId : null); return;
    case 'lobby': if (boss && race) { race = null; phase = 'lobby'; for (const q of [...players.values()]) if (!q.ws) drop(q); all({ t: 'tolobby' }); lobby(); } return;
    case 'loaded': p.loaded = true; return maybeGo();
    case 'back': { const c = race?.cars.find(c => c.id === p.id); if (c && c.auto && !c.done) { c.auto = false; c.at = now(); send(p, { t: 'control', x: c.x, z: c.z, yaw: c.yaw, vx: c.vx, vz: c.vz, i: c.i, prog: c.prog, pi: c.pi }); } return; }
    case 'kick': if (boss && m.id !== p.id) { const q = players.get(m.id); if (q && phase === 'lobby') { q.ws ? onKick(q.token) : drop(q); lobby(); } } return;
  }
}

/* ---------- race ---------- */
const BOTS = ['Duster', 'Scuff', 'Smudge', 'Biscuit', 'Gravel', 'Pip', 'Wobble', 'Nib', 'Crumb', 'Skid'];
function pickTrack(force) {
  const f = wall.find(w => w.id === force); if (f) return f;
  const n = new Map(); for (const p of online()) if (p.vote) n.set(p.vote, (n.get(p.vote) || 0) + 1);
  const top = Math.max(0, ...n.values()), pool = top ? wall.filter(w => n.get(w.id) === top) : wall;
  return pool[Math.floor(Math.random() * pool.length)];
}
function startRace(force) {
  const w = pickTrack(force), track = buildTrack(w.pts, w.flip).track, humans = online(), cars = [];
  for (const p of [...players.values()]) if (!p.ws) drop(p);
  // Last race's winner starts at the back; bots fill the front rows.
  const order = [...humans].sort((a, b) => a.wins - b.wins || Math.random() - .5), nBots = Math.max(0, Math.min(MAX_PLAYERS, set.grid) - humans.length);
  const used = new Set(humans.map(p => p.color)), spare = COLORS.map((_, i) => i).filter(i => !used.has(i)), names = [...BOTS].sort(() => Math.random() - .5);
  for (let k = 0; k < nBots; k++) { const c = newCar(200 + k); c.bot = { pace: PACES[set.pace] * (1 - k * .008), lane: (k % 5 - 2) * .55 }; c.name = names[k]; c.color = spare[k]; cars.push(c); }
  for (const p of order) { const c = newCar(p.id); c.name = p.name; c.color = p.color; c.bot = { pace: .9, lane: 0 }; c.human = true; cars.push(c); }
  cars.forEach((c, k) => { placeOnGrid(track, c, k); c.slot = k; c.auto = !c.human; c.stamp = c.at = 0; c.best = 0; c.last = 0; c.lap = 0; c.done = 0; c.stuck = 0; });
  for (const p of humans) p.loaded = false;
  race = { id: ++raceNo, wallId: w.id, w, track, packed: packTrack(track), cars, laps: set.laps, time: set.time, goAt: 0, made: now(), endAt: 0, ord: [] };
  phase = 'race'; lobby(); all(raceMsg());
}
const raceMsg = () => ({ t: 'race', id: race.id, track: race.packed, name: race.w.name, by: race.w.by, color: race.w.color, laps: race.laps, time: race.time, cars: race.cars.map(c => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, slot: c.slot })) });
function maybeGo() {
  if (!race || race.goAt || phase !== 'race') return;
  const w = online().filter(p => race.cars.some(c => c.id === p.id) && !p.loaded);
  if (w.length && now() - race.made < 15000) return;
  race.goAt = now() + 8200; for (const c of race.cars) c.at = race.goAt; all({ t: 'go', at: race.goAt });
}
function carState(p, b) {
  if (!race || phase !== 'race' || b.byteLength < 31) return; const v0 = new DataView(b.buffer, b.byteOffset, b.byteLength); if (v0.getUint8(0) !== 1) return;
  const c = race.cars.find(c => c.id === p.id); if (!c || c.auto || c.done) return;
  const stamp = v0.getUint32(1, true), v = [5, 9, 13, 17, 21, 25].map(o => v0.getFloat32(o, true)); if (!v.every(Number.isFinite)) return;
  if (!race.goAt || now() < race.goAt - 50) { c.at = now(); return; }
  const prev = c.prog, ps = c.stamp || race.goAt; [c.x, c.z, c.yaw, c.vx, c.vz, c.r] = v; c.steer = v0.getInt8(29) / 100; c.flags = v0.getUint8(30) & 127; c.stamp = Math.min(stamp, now() + 5); c.at = now();
  c.speed = c.vx * Math.sin(c.yaw) + c.vz * Math.cos(c.yaw); locate(race.track, c); if (c.dist > 40) locate(race.track, c, true);
  passLine(c, prev, ps, c.stamp);
}
function passLine(c, prev, t0, t1) {
  if (!advance(race.track, c) || c.done) return;
  const L = race.track.len, line = Math.floor(c.prog / L) * L; if (line / L <= c.lap) return;
  const at = t0 + (t1 - t0) * Math.min(1, Math.max(0, (line - prev) / (c.prog - prev || 1))) - race.goAt;
  const lap = at - c.last; c.lap++; c.last = at; if (!c.best || lap < c.best) c.best = lap;
  all({ t: 'lap', id: c.id, lap: c.lap, ms: Math.round(lap), total: Math.round(at) });
  if (c.lap >= race.laps && !c.done) {
    c.done = Math.round(at); c.auto = true; c.bot.pace = .72;
    // Nobody can hold up the room: the flag drops 45 s after the first human, 70 s after the first bot.
    const end = now() + (c.human ? 45000 : 70000); if (!race.endAt || (c.human && !race.humanIn && end < race.endAt)) { race.endAt = end; all({ t: 'closing', at: end }); } if (c.human) race.humanIn = true;
  }
}
function standings() {
  const o = [...race.cars].sort((a, b) => a.done && b.done ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.prog - a.prog || a.slot - b.slot);
  return o;
}
function finish() {
  const o = standings(); phase = 'results';
  const w = o.find(c => c.done && c.human) && o[0].human ? players.get(o[0].id) : null; if (w) w.wins++;
  race.results = { t: 'results', name: race.w.name, rows: o.map((c, k) => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, pos: k + 1, total: c.done, best: Math.round(c.best), lap: c.lap })) };
  all(race.results); lobby();
}

let simT = performance.now(), sendT = 0, slowT = 0;
const bytes = new Uint8Array(6 + MAX_PLAYERS * 27), buf = new DataView(bytes.buffer);
function tick() {
  const t = performance.now(); if (t - simT > 250) simT = t - 250;
  while (t - simT >= STEP * 1000) { simT += STEP * 1000; if (race && phase !== 'lobby' && race.goAt && simT >= race.goAt) simulate(simT); }
  if (race && phase !== 'lobby' && t - sendT >= 1000 / SEND_HZ - 2) { sendT = t; snapshot(); }
  if (race && phase === 'race' && t - slowT > 250) {
    slowT = t; maybeGo(); const o = standings(), L = race.track.len, ord = o.map(c => [c.id, c.lap, Math.round(c.prog), c.done]); all({ t: 'ord', o: ord });
    const hum = race.cars.filter(c => c.human);
    if (race.goAt && (hum.every(c => c.done || !players.get(c.id)?.ws) || (race.endAt && now() > race.endAt))) { if (!race.fin) race.fin = now() + 2500; else if (now() > race.fin) finish(); }
  }
}
function simulate(at) {
  const { track, cars } = race;
  // Bots react to where a human car is now, not where its last message left it.
  const seen = cars.map(c => { if (c.auto) return c; const g = c.ghost ||= newCar(c.id), a = Math.min(.15, Math.max(0, (at - c.stamp) / 1000)); if (!c.stamp) return c; Object.assign(g, { x: c.x + c.vx * a, z: c.z + c.vz * a, vx: c.vx, vz: c.vz, yaw: c.yaw + c.r * a, y: c.y, d: c.d, speed: c.speed, auto: false, of: c }); return g; });
  for (const c of cars) {
    if (!c.auto) { if (now() - c.at > 1500) c.auto = true; else continue; }   // phone locked, tab hidden: autopilot takes the wheel
    const inp = botInput(track, c, c.bot, seen), prev = c.prog;
    stepCar(track, c, inp, STEP, towFrom(c, seen));
    for (const o of seen) if (o !== c) bump(c, o, o.auto ? .5 : 1);
    c.stuck = Math.abs(c.speed) < 2 ? c.stuck + STEP : 0; if (c.stuck > 2.5) { recover(track, c); c.stuck = 0; }
    c.stamp = Math.round(at); passLine(c, prev, at - STEP * 1000, at);
  }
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
