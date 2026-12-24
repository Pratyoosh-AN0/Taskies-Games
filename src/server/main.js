// Chalk GP host. Serves the game to every device on the Wi-Fi, runs the lobby,
// the bots and the stopwatch, and relays car positions 30 times a second.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import qrcode from 'qrcode-generator';
import { MAX_PLAYERS, COLORS, LAPS, GRIDS, PACES, TIMES, STEP, SEND_HZ, F_AUTO } from '../shared/const.js';
import { buildTrack, packTrack } from '../shared/track.js';
import { newCar, placeOnGrid, stepCar, locate, advance, bump, towFrom, botInput, recover } from '../shared/sim.js';
import { PRESETS } from '../shared/presets.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const WANT = +(process.env.PORT || process.argv[2]) || 4455;
const now = () => Math.round(performance.now());

/* ---------- web server ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const files = new Map();
for (const f of fs.readdirSync(ROOT)) {
  const body = fs.readFileSync(path.join(ROOT, f)), ext = path.extname(f);
  files.set('/' + f, { body, type: MIME[ext] || 'application/octet-stream', gz: /\.(js|css|html|svg)$/.test(f) ? zlib.gzipSync(body, { level: 9 }) : null });
}
files.set('/', files.get('/index.html'));
const server = http.createServer((q, r) => {
  const f = files.get(q.url.split('?')[0]);
  if (!f) { r.writeHead(404); return r.end('Not found'); }
  const h = { 'Content-Type': f.type, 'Cache-Control': f.type === 'font/woff2' ? 'max-age=604800' : 'no-cache' };
  if (f.gz && /gzip/.test(q.headers['accept-encoding'] || '')) { h['Content-Encoding'] = 'gzip'; r.writeHead(200, h); r.end(f.gz); } else { r.writeHead(200, h); r.end(f.body); }
});

/* ---------- which address do friends type? ---------- */
function addresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const a of list) {
    if (a.family !== 'IPv4' || a.internal || a.address.startsWith('169.254.')) continue;
    let score = 0;
    if (/virtual|vmware|vethernet|wsl|docker|hyper-v|tailscale|zerotier|vpn|^br-|^veth|^utun|^tun/i.test(name) || /^192\.168\.56\./.test(a.address)) score -= 10;
    if (/wi-?fi|wlan|wireless|^en0/i.test(name)) score += 5;
    if (/hotspot|local area connection\*/i.test(name) || a.address === '192.168.137.1') score += 6;
    if (/^192\.168\./.test(a.address)) score += 2;
    out.push({ ip: a.address, score });
  }
  return out.sort((a, b) => b.score - a.score).map(a => a.ip);
}
let port = WANT;
const urls = () => { const a = addresses(); return (a.length ? a : ['localhost']).map(ip => `http://${ip}:${port}`); };

/* ---------- room ---------- */
const players = new Map();   // id -> {id, token, name, color, ws, wins, vote, loaded}
const wall = PRESETS.map(p => ({ id: p.id, name: p.name, by: '', color: 7, pts: p.pts, flip: false }));
for (const w of wall) { const b = buildTrack(w.pts, w.flip); Object.assign(w, info(b.track)); }
const set = { laps: 3, grid: 6, pace: 'quick', time: 'day' };
let nextId = 1, nextTrack = 1, leader = 0, race = null, phase = 'lobby';
function info(t) { return { len: Math.round(t.len), corners: t.corners, bridges: t.bridges }; }

const send = (p, o) => { if (p.ws?.readyState === 1) p.ws.send(JSON.stringify(o)); };
const all = o => { const s = JSON.stringify(o); for (const p of players.values()) if (p.ws?.readyState === 1) p.ws.send(s); };
const online = () => [...players.values()].filter(p => p.ws);
function lobby() {
  if (!players.get(leader)?.ws) leader = online()[0]?.id || 0;
  all({ t: 'lobby', phase, leader, set, urls: urls(), players: [...players.values()].map(p => ({ id: p.id, name: p.name, color: p.color, wins: p.wins, vote: p.vote, on: !!p.ws })), wall: wall.map(w => w.id) });
}
const wallMsg = w => ({ t: 'track', id: w.id, name: w.name, by: w.by, color: w.color, pts: w.pts, flip: w.flip, len: w.len, corners: w.corners, bridges: w.bridges });
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const freeColor = want => { const used = new Set([...players.values()].map(p => p.color)); if (Number.isInteger(want) && COLORS[want] && !used.has(want)) return want; return COLORS.findIndex((_, i) => !used.has(i)); };

function drop(p) { players.delete(p.id); for (const q of players.values()) if (!wall.some(w => w.id === q.vote)) q.vote = null; }

const wss = new WebSocketServer({ noServer: true, maxPayload: 65536, perMessageDeflate: false });
server.on('upgrade', (q, s, h) => { if (q.url !== '/ws') return s.destroy(); s.setNoDelay(true); wss.handleUpgrade(q, s, h, ws => join(ws)); });

function join(ws) {
  let me = null; ws.alive = true;
  ws.on('pong', () => ws.alive = true); ws.on('error', () => {});
  ws.on('message', (data, bin) => {
    ws.alive = true;
    if (bin) { if (me && me.ws === ws) carState(me, data); return; }
    let m; try { m = JSON.parse(data); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (m.t === 'ping') return ws.send(JSON.stringify({ t: 'pong', c: m.c, s: now() }));
    if (m.t === 'hello') {
      if (me) return;
      const token = clean(m.token, 40);
      me = token && [...players.values()].find(p => p.token === token);
      if (me) { const old = me.ws; me.ws = null; if (old && old !== ws) { try { old.send('{"t":"replaced"}'); } catch {} old.close(); } if (m.name) me.name = clean(m.name, 12) || me.name; }
      else {
        for (const p of players.values()) if (players.size >= MAX_PLAYERS && !p.ws && !race?.cars.some(c => c.id === p.id)) drop(p);
        if (players.size >= MAX_PLAYERS) { ws.send(JSON.stringify({ t: 'full' })); return ws.close(); }
        me = { id: nextId++, token: token || String(Math.random()), name: clean(m.name, 12) || 'Racer', color: freeColor(m.color), wins: 0, vote: null };
        if (nextId > 199) nextId = 1; while (players.has(nextId)) nextId++;
        players.set(me.id, me);
      }
      me.ws = ws; clearTimeout(me.bye);
      send(me, { t: 'welcome', id: me.id, color: me.color, now: now() });
      for (const w of wall) send(me, wallMsg(w));
      lobby();
      if (race) { me.loaded = false; send(me, raceMsg()); if (race.goAt) send(me, { t: 'go', at: race.goAt }); if (phase === 'results') send(me, race.results); }
      return;
    }
    if (me && me.ws === ws) try { handle(me, m); } catch (e) { console.error('Ignored a bad message:', e.message); }
  });
  ws.on('close', () => {
    if (!me || me.ws !== ws) return; me.ws = null;
    const c = race?.cars.find(c => c.id === me.id); if (c) c.auto = true;
    const p = me; p.bye = setTimeout(() => { if (!p.ws && !race?.cars.some(c => c.id === p.id)) { drop(p); lobby(); } }, 15000);
    if (!online().length) { race = null; phase = 'lobby'; }
    lobby(); maybeGo();
  });
}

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
    case 'kick': if (boss && m.id !== p.id) { const q = players.get(m.id); if (q && phase === 'lobby') { send(q, { t: 'kicked' }); q.ws?.close(); q.ws = null; drop(q); lobby(); } } return;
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
  race = { wallId: w.id, w, track, packed: packTrack(track), cars, laps: set.laps, time: set.time, goAt: 0, made: now(), endAt: 0, ord: [] };
  phase = 'race'; lobby(); all(raceMsg());
}
const raceMsg = () => ({ t: 'race', track: race.packed, name: race.w.name, by: race.w.by, color: race.w.color, laps: race.laps, time: race.time, cars: race.cars.map(c => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, slot: c.slot })) });
function maybeGo() {
  if (!race || race.goAt || phase !== 'race') return;
  const w = online().filter(p => race.cars.some(c => c.id === p.id) && !p.loaded);
  if (w.length && now() - race.made < 15000) return;
  race.goAt = now() + 8200; for (const c of race.cars) c.at = race.goAt; all({ t: 'go', at: race.goAt });
}
function carState(p, b) {
  if (!race || phase !== 'race' || b.length < 31 || b[0] !== 1) return;
  const c = race.cars.find(c => c.id === p.id); if (!c || c.auto || c.done) return;
  const stamp = b.readUInt32LE(1), v = [5, 9, 13, 17, 21, 25].map(o => b.readFloatLE(o)); if (!v.every(Number.isFinite)) return;
  if (!race.goAt || now() < race.goAt - 50) { c.at = now(); return; }
  const prev = c.prog, ps = c.stamp || race.goAt; [c.x, c.z, c.yaw, c.vx, c.vz, c.r] = v; c.steer = b.readInt8(29) / 100; c.flags = b[30] & 127; c.stamp = Math.min(stamp, now() + 5); c.at = now();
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
const buf = Buffer.alloc(6 + MAX_PLAYERS * 32);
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
  buf[0] = 2; buf.writeUInt32LE(now(), 1); buf[5] = race.cars.length; let o = 6;
  for (const c of race.cars) {
    // Human cars are moved on by dead reckoning on each device, using their own timestamp.
    buf[o] = c.id; buf.writeUInt32LE(c.stamp || 0, o + 1); buf.writeFloatLE(c.x, o + 5); buf.writeFloatLE(c.z, o + 9); buf.writeFloatLE(c.yaw, o + 13);
    buf.writeInt16LE(Math.round(c.vx * 100), o + 17); buf.writeInt16LE(Math.round(c.vz * 100), o + 19); buf.writeInt16LE(Math.round(Math.max(-9, Math.min(9, c.r)) * 3000), o + 21);
    buf.writeInt8(Math.round(c.steer * 100), o + 23); buf[o + 24] = (c.flags & 127) | (c.auto ? F_AUTO : 0); buf.writeUInt16LE(c.i, o + 25); o += 27;
  }
  const out = Buffer.from(buf.subarray(0, o));
  for (const p of players.values()) if (p.ws?.readyState === 1 && p.ws.bufferedAmount < 20000) p.ws.send(out);
}
setInterval(tick, 4);
setInterval(() => { for (const p of players.values()) { if (!p.ws) continue; if (!p.ws.alive) { p.ws.terminate(); continue; } p.ws.alive = false; p.ws.ping(); } }, 5000);

/* ---------- go ---------- */
function banner() {
  const u = urls(), q = qrcode(0, 'L'); q.addData(u[0]); q.make();
  const n = q.getModuleCount(), dark = (r, c) => r >= 0 && c >= 0 && r < n && c < n && q.isDark(r, c); let s = '';
  for (let r = -2; r < n + 2; r += 2) { s += '   '; for (let c = -2; c < n + 2; c++) { const a = dark(r, c), b = dark(r + 1, c); s += a && b ? ' ' : a ? '\u2584' : b ? '\u2580' : '\u2588'; } s += '\n'; }
  console.log(`\n  CHALK GP is running.\n\n  Everyone on this Wi-Fi: scan the code, or open\n\n     ${u[0]}\n\n${s}`);
  if (u.length > 1) console.log('  If that address does not load, try:\n' + u.slice(1).map(x => '     ' + x).join('\n') + '\n');
  console.log('  Playing on this computer too? Open the same address here.\n  Keep this window open while you play. Ctrl+C stops the game.\n');
}
server.on('error', e => { if (e.code === 'EADDRINUSE' && port < WANT + 10) server.listen(++port, '0.0.0.0'); else { console.error(e.message); process.exit(1); } });
server.on('listening', banner);
server.listen(port, '0.0.0.0');
