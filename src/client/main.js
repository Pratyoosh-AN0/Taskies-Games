import * as THREE from 'three';
import qrcode from 'qrcode-generator';
import { COLORS, COLOR_NAMES, LAPS, GRIDS, STEP, SEND_HZ, MAX_PLAYERS, F_AUTO, F_OFF, F_SLIDE } from '../shared/const.js';
import { hydrate } from '../shared/track.js';
import { newCar, placeOnGrid, stepCar, locate, advance, recover, bump, towFrom, safeSpeed } from '../shared/sim.js';
import { Net } from './net.js';
import { Sketch, thumb } from './draw.js';
import { paintTarmac, Demo, car } from './tarmac.js';
import { buildWorld } from './world.js';
import { Fleet } from './cars.js';
import { input, bindTouch, poll, tapped } from './input.js';
import * as snd from './audio.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const $ = id => document.getElementById(id), body = document.body, wait = ms => new Promise(r => setTimeout(r, ms));
const store = { get(k, d) { try { const v = localStorage.getItem('chalk.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('chalk.' + k, JSON.stringify(v)); } catch {} } };
const touch = input.touch; body.classList.toggle('touch', touch);
addEventListener('touchstart', () => { if (!body.classList.contains('touch')) { input.touch = true; body.classList.add('touch'); } }, { once: true, passive: true });
const opt = { abs: store.get('abs', true), gas: store.get('gas', touch), snd: store.get('snd', true), mus: store.get('mus', true), gfx: store.get('gfx', 'auto') };
let token = store.get('token', ''); if (!token) { token = Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10)).join(''); store.set('token', token); }
if (new URLSearchParams(location.search).has('guest')) token += Math.random().toString(36).slice(2);   // second tab on one device

/* ---------- shell ---------- */
const screen = s => { body.dataset.screen = s; if (s !== 'race') snd.music('menu'); demo.run(s === 'join'); };
let toastT; const toast = m => { $('toast').textContent = m; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2600); };
paintTarmac(document.documentElement.style); const demo = new Demo($('demo'));
addEventListener('click', e => { if (e.target.closest?.('button')) snd.tap(); });
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });
document.addEventListener('dblclick', e => e.preventDefault());

// Inside the Android app this phone is the host: run the room in a worker, next to the game.
if (location.hostname === '127.0.0.1' && /[?&]host/.test(location.search)) window.__host = new Worker('host.js');

let tries = 0, me = 0, joined = false, here = '', roomInfo = {}, hall = null, room = null, tracks = new Map(), G = null;
const net = new Net(onMsg);
snd.setMusic(opt.mus); snd.setMuted(!opt.snd); demo.run(true);
$('name').value = store.get('name', '');
$('joinform').onsubmit = e => { e.preventDefault(); const n = $('name').value.trim(); if (!n) return; store.set('name', n); snd.unlock(); $('joinmsg').textContent = 'Connecting…'; $('name').blur(); if (joined) return; joined = true; net.connect(() => ({ name: store.get('name', n), token, color: store.get('color', null), visible: store.get('vis', true), room: here || new URLSearchParams(location.search).get('r') || '', resume: here, race: G?.m.id || 0 })); };
addEventListener('pointerdown', () => joined && snd.unlock(), true);

function onMsg(m) {
  switch (m.t) {
    case 'hi': case 'resumed': tries = m.t === 'resumed' ? 0 : tries; break;
    case 'hall': hall = m; renderHall(); break;
    case 'hallway': if (m.miss && tries++ < 5) { toast('Finding your room…'); net.retry(); break; } tries = 0; here = ''; me = 0; room = null; endRace(true); for (const e of cards.values()) e.remove(); cards.clear(); screen('hall'); $('joinmsg').textContent = ''; if (m.msg) toast(m.msg); break;
    case 'challenged': ask(m); break;
    case 'unask': asks.get(m.id)?.remove(); asks.delete(m.id); break;
    case 'welcome': tries = 0; if (here !== m.room.code) { for (const e of cards.values()) e.remove(); cards.clear(); if (G) endRace(true); } here = m.room.code; roomInfo = m.room; me = m.id; tracks.clear(); if (!G) screen('lobby'); $('joinmsg').textContent = ''; break;
    case 'down': if (body.dataset.screen === 'join') $('joinmsg').textContent = 'Cannot reach the host. Trying again…'; else toast('Lost the host. Reconnecting…'); break;
    case 'replaced': leave('You joined from another tab, so this one stopped.'); break;
    case 'toast': toast(m.msg); break;
    case 'track': tracks.set(m.id, m); break;
    case 'lobby': room = m; renderLobby(); break;
    case 'race': startRace(m); break;
    case 'go': if (G) G.goAt = m.at; break;
    case 'snap': if (G) snapshot(m.v); break;
    case 'control': if (G?.mine) { Object.assign(G.mine, { x: m.x, z: m.z, yaw: m.yaw, vx: m.vx, vz: m.vz, i: m.i, prog: m.prog, pi: m.pi, r: 0, steer: 0 }); G.auto = false; locate(G.t, G.mine); } break;
    case 'ord': if (G) { G.ord = m.o; } break;
    case 'lap': if (G) lapDone(m); break;
    case 'closing': if (G) G.closeAt = m.at; break;
    case 'results': if (G) showResults(m); break;
    case 'tolobby': endRace(); break;
  }
}
function leave(msg) { here = ''; net.stop = true; joined = false; endRace(); screen('join'); $('joinmsg').textContent = msg; }

/* ---------- people on this network ---------- */
const asks = new Map();
function renderHall() {
  const others = hall.people.filter(p => p.id !== hall.me), mine = hall.people.find(p => p.id === hall.me), ul = $('people2'); ul.textContent = ''; $('near').textContent = others.filter(p => p.room !== here).length || '';
  $('alone').textContent = !hall.visible ? 'You are hidden, so nobody can see or challenge you. Change it in Settings.' : others.length ? '' : 'Nobody else is here yet. Anyone who opens this page on the same Wi-Fi parks next to you.';
  const bay = (p, own) => {
    const li = el('li', own ? 'own' : p.state); li.style.setProperty('--c', COLORS[p.color ?? 7] || COLORS[7]); li.append(car(), el('b', '', p.name), el('em', '', own ? (hall.visible ? 'you' : 'you, hidden') : p.state === 'free' ? 'free to race' : p.state === 'room' ? 'in a room' : 'racing now'));
    if (!own) { const b = el('button', p.state === 'free' ? 'go' : '', 'Challenge'); b.disabled = p.state === 'racing' || !hall.visible; b.onclick = () => { snd.unlock(); b.disabled = true; net.send({ t: 'challenge', id: p.id }); }; li.append(b); } ul.append(li);
  };
  bay(mine || { name: store.get('name', ''), color: store.get('color', 7) }, true);
  for (const p of others.sort((a, b) => (a.state === 'racing') - (b.state === 'racing') || a.name.localeCompare(b.name))) bay(p);
  const cols = Math.max(1, getComputedStyle(ul).gridTemplateColumns.split(' ').length), used = others.length + 1;
  for (let k = used; k < Math.ceil(used / cols) * cols; k++) { const e = el('li', 'empty'); e.setAttribute('aria-hidden', 'true'); ul.append(e); }
  const rl = $('rooms'); rl.textContent = ''; $('norooms').hidden = hall.rooms.length > 0;
  for (const r of hall.rooms) { const li = el('li'), b = el('button', '', r.full ? 'Full' : r.phase === 'lobby' ? 'Join' : 'Watch'); b.disabled = r.full; b.onclick = () => { snd.unlock(); net.send({ t: 'enter', code: r.code }); }; li.append(el('span', '', r.name), el('em', '', `${r.n} of ${MAX_PLAYERS}${r.phase === 'lobby' ? '' : ', racing'}`), b); rl.append(li); }
}
function ask(m) {
  asks.get(m.id)?.remove(); const d = el('div', 'ask'), yes = el('button', 'go', 'Race'), no = el('button', '', 'Not now'); d.style.setProperty('--c', COLORS[m.color ?? 7] || COLORS[7]); d.append(el('b', '', `${m.name} challenges you`)); if (m.room) d.append(el('small', '', m.room));
  const say = v => { snd.unlock(); net.send({ t: 'answer', id: m.id, yes: v }); d.remove(); asks.delete(m.id); }; yes.onclick = () => say(true); no.onclick = () => say(false); const a = el('div', 'acts'); a.append(yes, no); d.append(a); $('asks').append(d); asks.set(m.id, d); snd.beep(660, .15, .2, 'triangle'); setTimeout(() => snd.beep(880, .2, .2, 'triangle'), 140); buzz(12);
}
$('openroom').onclick = () => { snd.unlock(); net.send({ t: 'open' }); }; $('tohall').onclick = () => net.send({ t: 'exit' }); $('hallmine').onclick = () => openOpts();
$('codeform').onsubmit = e => { e.preventDefault(); const c = $('code').value.trim(); if (c.length === 4) net.send({ t: 'enter', code: c }); $('code').blur(); };
$('o-vis').checked = store.get('vis', true); $('o-vis').onchange = e => { store.set('vis', e.target.checked); net.send({ t: 'visible', on: e.target.checked }); };

/* ---------- lobby ---------- */
const boss = () => room?.leader === me, my = () => room?.players.find(p => p.id === me);
const DIALS = { laps: [LAPS, v => v], grid: [GRIDS, v => v ? `Fill to ${v}` : 'No bots'], pace: [['easy', 'quick', 'fierce'], v => ({ easy: 'Easy', quick: 'Quick', fierce: 'Fierce' })[v]], time: [['day', 'sunset', 'dusk'], v => ({ day: 'Day', sunset: 'Sunset', dusk: 'Dusk' })[v]] };
for (const k in DIALS) $(k).onclick = () => { const l = DIALS[k][0]; net.send({ t: 'set', [k]: l[(l.indexOf(room.set[k]) + 1) % l.length] }); };
const cards = new Map(); let qrFor = '';
function renderLobby() {
  const r = room, ul = $('players'), bots = Math.max(0, r.set.grid - r.players.length); ul.textContent = '';
  for (let k = 0; k < MAX_PLAYERS; k++) {
    const p = r.players[k], li = el('li', p ? (p.on ? '' : 'off') : k < r.players.length + bots ? 'bot' : 'empty'); ul.append(li); if (!p) { if (li.className === 'bot') li.append(car(), el('span', '', 'bot')); continue; }
    li.style.setProperty('--c', COLORS[p.color]); const s = el('span'); s.append(el('b', '', p.name)); const tag = !p.on ? 'away' : [p.id === me && 'you', p.id === r.leader && 'leader'].filter(Boolean).join(', '); if (tag) s.append(el('em', '', tag));
    if (p.wins) { const t = el('div', 'tally'); t.title = `${p.wins} wins`; for (let q = 0; q < Math.min(p.wins, 10); q++) t.append(el('s')); s.append(t); } li.append(car(), s);
    if (boss() && p.id !== me && r.phase === 'lobby') { const b = el('button', '', '×'); b.setAttribute('aria-label', `Remove ${p.name}`); b.onclick = () => net.send({ t: 'kick', id: p.id }); li.append(b); }
  }
  const local = /^(localhost|127\.|\[)/.test(location.hostname), base = local && r.urls[0] ? r.urls[0] : location.origin + (location.pathname === '/' ? '' : location.pathname), url = roomInfo.main ? base : `${base}${base.endsWith('/') ? '' : '/'}?r=${here}`; $('url').textContent = base.replace(/^https?:\/\//, '') + (roomInfo.main ? '' : `  code ${here}`);
  if (qrFor !== url) { qrFor = url; const q = qrcode(0, 'L'); q.addData(url); q.make(); const n = q.getModuleCount(), c = $('qr'); c.width = c.height = n + 4; const g = c.getContext('2d'); g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, n + 4, n + 4); g.fillStyle = '#17181c'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(x + 2, y + 2, 1, 1); }
  const alts = r.urls.filter(u => u !== base); $('others').hidden = !alts.length; $('alts').textContent = alts.map(u => u.replace('http://', '')).join('   ');
  const w = $('wall');
  for (const [id, el] of cards) if (!r.wall.includes(id)) { el.remove(); cards.delete(id); }
  r.wall.forEach((id, k) => {
    const t = tracks.get(id); if (!t) return; let li = cards.get(id);
    if (!li) { li = document.createElement('li'); const b = document.createElement('button'), c = document.createElement('canvas'), n = document.createElement('span'), s = document.createElement('small'), v = document.createElement('div'); c.width = 400; c.height = 250; thumb(c, t, t.color); n.textContent = t.name; s.textContent = `${(t.len / 1000).toFixed(1)} km${t.bridges ? `, ${t.bridges} bridge${t.bridges > 1 ? 's' : ''}` : ''}${t.by ? `, by ${t.by}` : ''}`; v.className = 'votes'; const rg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), us = document.createElementNS('http://www.w3.org/2000/svg', 'use'); us.setAttribute('href', '#ring'); rg.setAttribute('class', 'ring'); rg.append(us); b.append(c, rg, n, s, v); b.onclick = () => net.send({ t: 'vote', id }); li.append(b); li.b = b; li.v = v; cards.set(id, li); }
    if (w.children[k] !== li) w.insertBefore(li, w.children[k] || null);
    li.v.textContent = ''; for (const p of r.players) if (p.vote === id) { const i = car(); i.style.setProperty('--c', COLORS[p.color]); li.v.append(i); } li.b.setAttribute('aria-pressed', my()?.vote === id);
  });
  for (const k in DIALS) { $(k).querySelector('b').textContent = DIALS[k][1](r.set[k]); $(k).disabled = !boss(); } const L = r.players.find(p => p.id === r.leader);
  $('start').hidden = !boss(); $('waiting').hidden = boss(); $('waiting').textContent = r.phase === 'lobby' ? `Waiting for ${L?.name || 'the leader'} to start` : 'A race is on';
  $('hint').textContent = r.players.some(p => p.vote) ? 'Most votes wins.' : 'Tap one to vote.';
  $('rematch').hidden = $('tolobby').hidden = !boss(); $('rwait').textContent = boss() ? '' : `${L?.name || 'The leader'} picks what happens next.`; $('endrace').hidden = !(boss() && G); renderColors();
  if (sketch) sketch.color = COLORS[my()?.color ?? 7];
}
$('start').onclick = () => { snd.unlock(); net.send({ t: 'start' }); }; $('rematch').onclick = () => net.send({ t: 'start', again: true }); $('tolobby').onclick = () => net.send({ t: 'lobby' });

$('helpbtn').onclick = () => $('help').showModal(); $('helpclose').onclick = () => $('help').close();

/* ---------- drawing ---------- */
const NAMES = ['Wobbly', 'Lucky', 'Sunday', 'Soggy', 'Turbo', 'Dizzy', 'Sneaky', 'Mango', 'Monsoon', 'Tiny'], NAMES2 = ['Loop', 'Ring', 'Bend', 'Dash', 'Noodle', 'Circuit', 'Squiggle', 'Mile'];
const sketch = new Sketch($('sheet'), s => {
  body.classList.toggle('live', s.live); const r = s.res, bad = r && !r.ok; $('pin').hidden = !r?.ok; document.querySelector('#draw .top').classList.toggle('bad', !!bad); document.querySelector('#draw .top').hidden = !!r?.ok;
  $('drawp').textContent = bad ? r.msg + ' Draw again to replace it.' : 'Press, drag, and come back to where you started. Crossing over makes a bridge.';
  if (r?.ok) { const t = r.track; $('stats').textContent = `${(t.len / 1000).toFixed(2)} km, ${t.corners} corner${t.corners === 1 ? '' : 's'}${t.bridges ? `, ${t.bridges} bridge${t.bridges > 1 ? 's' : ''}` : ''}`; if (!$('tname').value) $('tname').value = `${NAMES[Math.random() * NAMES.length | 0]} ${NAMES2[Math.random() * NAMES2.length | 0]}`; }
});
$('drawbtn').onclick = () => { screen('draw'); sketch.color = COLORS[my()?.color ?? 7]; sketch.size(); sketch.reset(); sketch.onChange(sketch); $('tname').value = ''; };
$('drawback').onclick = () => screen('lobby'); $('again').onclick = () => { sketch.reset(); sketch.onChange(sketch); }; $('flip').onclick = () => { sketch.flip = !sketch.flip; sketch.check(); };
$('pin').onsubmit = e => { e.preventDefault(); if (!sketch.res?.ok) return; net.send({ t: 'draw', pts: sketch.pts, flip: sketch.flip, name: $('tname').value }); $('tname').blur(); screen('lobby'); $('wall').scrollTop = 0; };

/* ---------- settings ---------- */
function renderColors() { const box = $('colors'); box.textContent = ''; const used = new Set(room?.players.map(p => p.color)), mine = my()?.color ?? store.get('color', null); COLORS.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', c); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', COLOR_NAMES[i]); b.setAttribute('aria-checked', i === mine); b.disabled = (used.has(i) && i !== mine) || !!G; b.onclick = () => { store.set('color', i); net.send({ t: 'me', color: i }); if (!here) renderColors(); }; box.append(b); }); }
const applyOpts = () => { for (const k of ['abs', 'gas', 'snd', 'mus', 'gfx']) store.set(k, opt[k]); body.classList.toggle('autogas', opt.gas); snd.setMuted(!opt.snd); snd.setMusic(opt.mus); };
$('o-abs').checked = opt.abs; $('o-gas').checked = opt.gas; $('o-snd').checked = opt.snd; $('o-mus').checked = opt.mus; $('o-gfx').value = opt.gfx; applyOpts();
for (const [id, k] of [['o-abs', 'abs'], ['o-gas', 'gas'], ['o-snd', 'snd'], ['o-mus', 'mus']]) $(id).onchange = e => { opt[k] = e.target.checked; applyOpts(); };
$('o-gfx').onchange = e => { opt.gfx = e.target.value; applyOpts(); if (G) toast('Graphics change from the next race.'); };
const openOpts = () => { renderColors(); $('leaveroom').hidden = !here; $('endrace').hidden = !(boss() && G); $('perf').textContent = G ? `${Math.round(perf.fps)} fps, ${Math.round(net.rtt)} ms to host` : ''; $('opts').showModal(); };
$('leaveroom').onclick = () => { $('opts').close(); net.send({ t: 'exit' }); };
$('mine').onclick = $('menu').onclick = openOpts; $('optclose').onclick = () => $('opts').close(); $('endrace').onclick = () => { $('opts').close(); net.send({ t: 'lobby' }); };
{ const el = document.documentElement, rq = el.requestFullscreen || el.webkitRequestFullscreen; $('full').hidden = !rq; $('full').onclick = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else { Promise.resolve(rq.call(el)).then(() => window.screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); } $('opts').close(); }; }

/* ---------- renderer ---------- */
let R3 = null; const cam3 = new THREE.PerspectiveCamera(62, 1, .3, 3000);
const perf = { tier: 'mid', cap: 1.5, scale: 1, fps: 60, n: 0, t: 0, last: 99, stuck: 0, warm: 0, shadows: true };
function pickTier() {
  if (opt.gfx !== 'auto') return opt.gfx; let gpu = ''; try { const g = R3.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); gpu = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch {}
  if (/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(gpu) || (navigator.deviceMemory || 8) <= 3) return 'low';
  if (input.touch || /intel|uhd|iris/i.test(gpu) || (navigator.hardwareConcurrency || 8) <= 4) return 'mid'; return 'high';
}
function setupRenderer() {
  if (!R3) { R3 = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance', stencil: false }); R3.shadowMap.type = THREE.PCFShadowMap; R3.info.autoReset = true; $('gl').addEventListener('webglcontextlost', e => e.preventDefault()); $('gl').addEventListener('webglcontextrestored', () => { if (G) location.reload(); }); }
  const p = pickTier(); if (perf.tier !== p || !perf.set) { perf.scale = 1; perf.shadows = true; } perf.set = true; perf.tier = p; perf.cap = p === 'low' ? 1 : 1.5; perf.warm = 0; perf.stuck = 0; perf.last = 99; R3.shadowMap.enabled = p === 'high'; resize();
}
function resize() { if (!R3) return; const w = innerWidth, h = innerHeight; R3.setPixelRatio(Math.min(devicePixelRatio || 1, perf.cap) * perf.scale); R3.setSize(w, h, false); cam3.aspect = w / h; cam3.updateProjectionMatrix(); }
addEventListener('resize', () => { resize(); if (G) sizeMap(); });
// Watches real frame times and trades resolution for smoothness, then shadows, then stops.
function adapt(dt) {
  perf.t += dt; perf.n++; if (perf.t < 1.2) return; const ms = perf.t / perf.n * 1000; perf.fps = 1000 / ms; perf.t = perf.n = 0; if (++perf.warm < 3 || document.hidden) return;
  if (ms > 18.6) { if (perf.stuck >= 2) return; if (perf.last - ms < .8 && perf.last < 90) perf.stuck++; perf.last = ms; if (perf.scale > .62) { perf.scale = Math.max(.6, perf.scale * .86); resize(); } else if (perf.shadows && perf.tier === 'high') { perf.shadows = false; G?.w.shadows(false); } }
}

/* ---------- race ---------- */
const pkt = new DataView(new ArrayBuffer(31)), camP = new THREE.Vector3(), camL = new THREE.Vector3(), tP = new THREE.Vector3(), tL = new THREE.Vector3(); let camMode = store.get('cam', 0);
async function startRace(m) {
  endRace(true); screen('race'); if ($('opts').open) $('opts').close(); $('loading').classList.remove('off'); $('loadname').textContent = m.name; snd.music('grid'); thumb($('loadpic'), { pts: m.track.x.map((x, i) => [x, m.track.z[i]]) }, m.color); $('loadby').textContent = m.by ? `Drawn by ${m.by}` : ''; $('results').hidden = true; $('msg').classList.remove('on'); $('lights').className = '';
  const g = G = { m, t: null, cars: [], byId: new Map(), mine: null, auto: false, goAt: 0, acc: 0, sent: 0, ord: [], lapT: 0, best: 0, last: 0, stage: -1, cam: 0, wrong: 0, hud: 0, ready: false, watch: 0, done: 0 };
  try { await Promise.race([document.fonts.load('900 40px Overpass'), wait(1500)]); } catch {} await wait(40); if (G !== g) return;
  const t = g.t = hydrate(m.track); setupRenderer();
  for (const c of m.cars) { const k = newCar(c.id); Object.assign(k, { name: c.name, color: c.color, bot: c.bot, ex: 0, ez: 0, eyaw: 0, snap: null }); placeOnGrid(t, k, c.slot); k.speed = 0; g.cars.push(k); g.byId.set(c.id, k); if (c.id === me) g.mine = k; }
  g.watch = g.mine ? me : m.cars[m.cars.length - 1].id; g.w = buildWorld(t, m, perf.tier); g.f = new Fleet(g.w.scene, m.cars, perf.tier, g.w.pal); g.w.shadows(perf.shadows); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < t.n; i++) { x0 = Math.min(x0, t.x[i]); x1 = Math.max(x1, t.x[i]); z0 = Math.min(z0, t.z[i]); z1 = Math.max(z1, t.z[i]); } g.box = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, h: z1 - z0 };
  sizeMap(); $('of').textContent = '/' + m.cars.length; $('best').textContent = ''; $('board').textContent = ''; g.rows = m.cars.map(() => { const li = document.createElement('li'), n = document.createElement('b'), i = document.createElement('i'), s = document.createElement('span'), q = document.createElement('small'); li.append(n, i, s, q); $('board').append(li); return { li, n, s, q, key: '' }; });
  for (const c of g.cars) g.f.pose(c.id, c, .016, cam3, true); g.f.end(.016, 500); intro(g, 0); g.w.follow(g.cars[0], cam3); R3.compile(g.w.scene, cam3); R3.render(g.w.scene, cam3); await wait(30); if (G !== g) return;
  g.ready = true; net.send({ t: 'loaded' }); $('loading').classList.add('off'); lastF = performance.now(); if (!looping) { looping = true; requestAnimationFrame(frame); }
}
function endRace(keep) { const g = G; G = null; snd.quiet(); if (g?.w) { g.f.wheels.dispose(); g.f.blob.dispose(); for (const i of g.f.items.values()) i.tag.material.map.dispose(); g.w.dispose(); R3.renderLists.dispose(); } $('results').hidden = true; if (!keep && joined) { screen('lobby'); if (room) renderLobby(); } }

// Where a remote car is right now, given where it was when it last reported.
function ahead(c, s, now, out) { const a = Math.max(0, Math.min(.25, (now - s.stamp) / 1000)), h = s.r * a / 2, cs = Math.cos(h), sn = Math.sin(h); out.x = s.x + (s.vx * cs + s.vz * sn) * a; out.z = s.z + (s.vz * cs - s.vx * sn) * a; out.yaw = s.yaw + s.r * a; return out; }
const A = {}, B = {}, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function snapshot(v) {
  const g = G; if (!g.ready) return; const now = net.now(); let o = 6;
  for (let k = v.getUint8(5); k--; o += 27) {
    const c = g.byId.get(v.getUint8(o)); if (!c) continue; const s = c.spare || {}; s.stamp = v.getUint32(o + 1, true); s.x = v.getFloat32(o + 5, true); s.z = v.getFloat32(o + 9, true); s.yaw = v.getFloat32(o + 13, true); s.vx = v.getInt16(o + 17, true) / 100; s.vz = v.getInt16(o + 19, true) / 100; s.r = v.getInt16(o + 21, true) / 3000; s.steer = v.getInt8(o + 23) / 100; s.flags = v.getUint8(o + 24); s.i = v.getUint16(o + 25, true);
    if (c === g.mine) { const was = g.auto; g.auto = !!(s.flags & F_AUTO); if (g.auto && !was) { c.ex = c.ez = c.eyaw = 0; c.snap = null; } if (!g.auto) { c.spare = s; continue; } }
    if (c.snap) { ahead(c, c.snap, now, A); ahead(c, s, now, B); c.ex += A.x - B.x; c.ez += A.z - B.z; c.eyaw = wrap(c.eyaw + A.yaw - B.yaw); if (Math.hypot(c.ex, c.ez) > 14) c.ex = c.ez = c.eyaw = 0; }
    c.spare = c.snap; c.snap = s;
  }
}
function lapDone(m) { const g = G; if (m.id === g.mine?.id) { g.last = m.ms; g.lapT = m.total; const pb = !g.best || m.ms < g.best; if (pb) g.best = m.ms; if (m.lap >= g.m.laps) { g.done = m.total; say('Finished!', 4000); snd.tune(); snd.music('results'); } else { if (m.lap === g.m.laps - 1) snd.music('last'); say(m.lap === g.m.laps - 1 ? 'Last lap' : pb && m.lap > 1 ? `Best lap ${fmt(m.ms)}` : fmt(m.ms), 2200); snd.beep(880, .12, .2, 'triangle'); } } else if (m.lap >= g.m.laps && !g.first) say(`${g.byId.get(m.id)?.name} wins`, 2600); if (m.lap >= g.m.laps) g.first = true; }
let sayT; function say(s, ms) { $('msg').textContent = s; $('msg').classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => $('msg').classList.remove('on'), ms); }
const fmt = ms => { ms = Math.max(0, ms); return `${Math.floor(ms / 60000)}:${(ms % 60000 / 1000).toFixed(2).padStart(5, '0')}`; };
function intro(g, k) { // straight down on the drawing, then swoop to the grid
  const b = g.box, f = Math.tan(cam3.fov * Math.PI / 360), y = Math.max(b.h / 2 / f, b.w / 2 / f / cam3.aspect) * 1.18 + 20; tP.set(b.x, y, b.z + 1); tL.set(b.x, 0, b.z); if (!k) { cam3.up.set(0, 0, -1); cam3.position.copy(tP); cam3.lookAt(tL); cam3.up.set(0, 1, 0); } g.w.scene.fog.near = 260 + (1 - k) * 4000; g.w.scene.fog.far = 1700 + (1 - k) * 6000;
}
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), pa = new THREE.Vector3();
function chase(g, c, dt, snap) {
  const s = Math.sin(c.yaw), k = Math.cos(c.yaw), u = Math.max(0, c.speed), m = camMode;
  if (m === 2) { tP.set(c.x - s * .35, c.y + 1.12, c.z - k * .35); tL.set(c.x + s * 14, c.y + .8, c.z + k * 14); camP.copy(tP); camL.copy(tL); }
  else { const back = (m ? 4.7 : 6.4) + u * .012, up = m ? 1.7 : 2.5; let a = g.camYaw ?? c.yaw; a += wrap(c.yaw - a) * (snap ? 1 : 1 - Math.exp(-dt * 7)); g.camYaw = a; const S = Math.sin(a), K = Math.cos(a); tP.set(c.x - S * back, c.y + up, c.z - K * back); g.camY = snap || g.camY == null ? tP.y : g.camY + (tP.y - g.camY) * (1 - Math.exp(-dt * 9)); tP.y = Math.max(g.camY, c.y + .9); tL.set(c.x + S * 7, c.y + 1, c.z + K * 7); camP.copy(tP); camL.copy(tL); }
  const v = 62 + Math.min(16, u * .2); if (Math.abs(cam3.fov - v) > .05) { cam3.fov += (v - cam3.fov) * (snap ? 1 : Math.min(1, dt * 4)); cam3.updateProjectionMatrix(); }
  if (c.flags & F_OFF && u > 6 && !matchMedia('(prefers-reduced-motion:reduce)').matches) camP.y += (Math.random() - .5) * .07;
  cam3.position.copy(camP); cam3.lookAt(camL);
}
let lastF = 0, looping = false;
function frame(ts) {
  const g = G; if (!g || !g.ready) { if (g) requestAnimationFrame(frame); else looping = false; return; } requestAnimationFrame(frame);
  const raw = (ts - lastF) / 1000; if (raw <= 0) return; lastF = ts; const dt = Math.min(.1, raw), now = net.now(), t = g.t, me_ = g.mine, live = g.goAt && now >= g.goAt; if (raw < .3) adapt(raw);
  const inp = poll(opt.gas), drive = me_ && !g.auto;
  if (tapped.has('KeyC')) nextCam(); if (tapped.has('KeyR')) putBack(); tapped.clear();
  for (const c of g.cars) { if (c === me_ && drive) continue; const s = c.snap; if (s) { ahead(c, s, now, A); const k = Math.exp(-dt * 8); c.ex *= k; c.ez *= k; c.eyaw *= k; c.x = A.x + c.ex; c.z = A.z + c.ez; c.yaw = A.yaw + c.eyaw; c.vx = s.vx; c.vz = s.vz; c.r = s.r; c.steer = s.steer; c.flags = s.flags; c.i = s.i; c.speed = s.vx * Math.sin(c.yaw) + s.vz * Math.cos(c.yaw); locate(t, c); } }
  if (drive) {
    if (live) {
      g.acc = Math.min(g.acc + dt, .12); const i2 = { steer: inp.steer, throttle: inp.throttle, brake: inp.brake };
      if (opt.abs) { const v = safeSpeed(t, me_, .12) * .99, over = me_.speed - v; if (over > 1.2) { i2.brake = Math.max(i2.brake, Math.min(1, over / 5)); i2.throttle = 0; } else if (over > 0) i2.throttle = Math.min(i2.throttle, .3); }
      while (g.acc >= STEP) { g.acc -= STEP; const tow = towFrom(me_, g.cars); g.tow = tow; stepCar(t, me_, i2, STEP, tow); if (me_.hit > 2.5) { snd.thud(me_.hit); buzz(me_.hit); } for (const o of g.cars) if (o !== me_) { const h = bump(me_, o, o.bot ? .5 : .5); if (h > 1.5) { snd.thud(h); buzz(h); } } advance(t, me_); }
      const back = Math.sin(me_.yaw) * me_.cx + Math.cos(me_.yaw) * me_.cz < -.2; g.wrong = back || (Math.abs(me_.speed) < 2.5 && now - g.goAt > 4000) ? g.wrong + dt : 0; $('putback').hidden = !(g.wrong > 1.4 && !g.done);
    }
    if (now - g.sent > 1000 / SEND_HZ - 3) { g.sent = now; sendState(me_, now - g.acc * 1000); }
  } else if (g.auto && !g.done && live && !document.hidden && now - (g.askT || 0) > 600) { g.askT = now; g.acc = 0; net.send({ t: 'back' }); }
  const seat = me_ && !g.done; if (seat) g.watch = me_.id; const c = g.byId.get(g.watch) || g.cars[0]; body.classList.toggle('idle', !seat); if ($('watch').hidden !== !!seat) $('watch').hidden = !!seat;
  // draw between physics steps so motion stays smooth on any refresh rate
  const px = me_?.x, pz = me_?.z, py = me_?.yaw; if (drive && live) { me_.x += me_.vx * g.acc; me_.z += me_.vz * g.acc; me_.yaw += me_.r * g.acc; }
  const left = g.goAt ? g.goAt - now : 1e9, k = 1 - Math.max(0, Math.min(1, (left - 4300) / 2900));
  if (k <= 0) { intro(g, 0); g.w.scene.fog.near = 4000; g.w.scene.fog.far = 9000; } else if (k < 1) { cam3.fov = 62; cam3.updateProjectionMatrix(); intro(g, 0); pa.copy(cam3.position); qa.copy(cam3.quaternion); g.camYaw = null; chase(g, c, dt, true); qb.copy(cam3.quaternion); camP.copy(cam3.position); const e = k * k * (3 - 2 * k), e2 = e ** .55; cam3.position.lerpVectors(pa, camP, e2); cam3.position.y = pa.y + (camP.y - pa.y) * e2; cam3.quaternion.slerpQuaternions(qa, qb, e * e); const F = g.w.pal.fog; g.w.scene.fog.near = 4000 + (F[0] - 4000) * e; g.w.scene.fog.far = 9000 + (F[1] - 9000) * e; }
  else { g.w.scene.fog.near = g.w.pal.fog[0]; g.w.scene.fog.far = g.w.pal.fog[1]; chase(g, c, dt, g.lastWatch !== g.watch); g.lastWatch = g.watch; }
  for (const o of g.cars) g.f.pose(o.id, o, dt, cam3, o === c); g.f.hide(c.id, camMode === 2 && k >= 1); g.f.end(dt, R3.domElement.height * .9); g.w.follow(c, cam3); g.w.time(ts / 1000);
  const st = !g.goAt || left > 4000 ? 0 : left > 0 ? Math.min(5, 1 + Math.floor((4000 - left) / 800)) : left > -1300 ? 9 : 10;
  if (st !== g.stage) { g.stage = st; g.w.lights(st === 10 ? 0 : st); const L = $('lights'); L.className = st > 0 && st < 10 ? (st === 9 ? 'on g' : 'on') : ''; [...L.children].forEach((e, i) => e.className = st < 9 && i < st ? 'r' : ''); if (st > 0 && st < 6) snd.beep(392, .14, .22); if (st === 9) { snd.beep(784, .5, .28); snd.music('race'); } }
  R3.render(g.w.scene, cam3); if (drive) { me_.x = px; me_.z = pz; me_.yaw = py; }
  if (ts - g.hud > 90) { g.hud = ts; hud(g, c, inp, now, live, seat); }
}
function sendState(c, stamp) { if (!net.open) return; const p = pkt; p.setUint8(0, 1); p.setUint32(1, Math.max(0, Math.round(stamp)), true);[c.x, c.z, c.yaw, c.vx, c.vz, c.r].forEach((v, i) => p.setFloat32(5 + i * 4, v, true)); p.setInt8(29, Math.round(c.steer * 100)); p.setUint8(30, c.flags); net.raw(p.buffer); }
const buzz = v => { if (input.touch) try { navigator.vibrate?.(Math.min(60, v * 5)); } catch {} };
function putBack() { const g = G; if (!g?.mine || g.auto || !g.goAt || net.now() < g.goAt || net.now() - (g.putT || 0) < 2500) return; g.putT = net.now(); recover(g.t, g.mine); g.wrong = 0; $('putback').hidden = true; g.camYaw = null; }
$('putback').onclick = putBack; const nextCam = () => { camMode = (camMode + 1) % 3; store.set('cam', camMode); }; $('cam').onclick = nextCam;
const step = d => { const g = G; if (!g) return; const i = g.cars.findIndex(c => c.id === g.watch); g.watch = g.cars[(i + d + g.cars.length) % g.cars.length].id; }; $('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
bindTouch($('steer'), document.querySelector('#stick b'), $('gas'), $('brake'));

const memo = {}; const put = (id, v) => { if (memo[id] !== v) { memo[id] = v; $(id).textContent = v; } };
function hud(g, c, inp, now, live, seat) {
  const ord = g.ord.length ? g.ord : g.cars.map(k => [k.id, 0, k.prog, 0]), i = ord.findIndex(o => o[0] === c.id), row = ord[i], gr = snd.gear(c.speed); if (g.posWas && g.posWas !== i + 1) { const e = $('posbox'); e.className = ''; void e.offsetWidth; e.className = i + 1 < g.posWas ? 'up' : 'down'; } g.posWas = i + 1; put('pos', i + 1); put('kmh', Math.round(Math.abs(c.speed) * 3.6)); put('gear', c.speed < -.5 ? 'R' : gr.n); $('rev').style.strokeDashoffset = (100 - gr.rpm * 100).toFixed(0);
  put('lap', `Lap ${Math.min(g.m.laps, (row?.[1] || 0) + 1)} of ${g.m.laps}`); put('now', g.done ? fmt(g.done) : live ? fmt(now - g.goAt - (seat ? g.lapT : 0)).slice(0, -1) : '0:00.0'); put('best', g.best ? `Best ${fmt(g.best)}` : ''); if (!seat) put('who', `${g.done ? 'Watching' : 'Spectating'} ${c.name}`);
  const lead = ord[0]; ord.forEach((o, k) => { const r = g.rows[k], p = g.byId.get(o[0]); if (!r || !p) return; const gap = o[3] ? 'done' : k ? '+' + (Math.max(0, lead[2] - o[2]) / Math.max(28, p.speed)).toFixed(1) : '', key = o[0] + gap; if (r.key === key) return; r.key = key; r.n.textContent = k + 1; r.s.textContent = p.name; r.q.textContent = gap; r.li.style.setProperty('--c', COLORS[p.color]); r.li.className = p.id === g.mine?.id ? 'me' : ''; });
  if (g.closeAt && !g.done && seat) { const s = Math.ceil((g.closeAt - now) / 1000); if (s >= 0 && s !== g.cs && (s % 10 === 0 || s <= 5)) { g.cs = s; say(`Race closes in ${s}`, 900); } }
  drawMap(g, c);
  const eng = g.cars.map(o => ({ u: o.speed, gas: o === c ? (o === g.mine && !live ? inp.throttle : !(o.flags & 1)) : true, vol: o === c ? 1 : Math.max(0, 1 - Math.hypot(o.x - c.x, o.z - c.z) / 60) * .7, me: o === c })).filter(e => e.vol > 0).sort((a, b) => b.vol - a.vol).slice(0, 3); if (!live && eng[0] && inp.throttle) eng[0].u = 9 + Math.random() * 2; if ($('results').hidden) { snd.engines(eng); snd.tyres(c.flags & F_SLIDE && !(c.flags & F_OFF) ? 1 : 0, c.speed); }
}
let mapBg = null, mk = null; function sizeMap() { const g = G; if (!g?.t) return; const cv = $('map'), d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect(), w = Math.max(80, r.width) * d; cv.width = cv.height = w; mapBg = document.createElement('canvas'); mapBg.width = mapBg.height = w; const q = mapBg.getContext('2d'), b = g.box, k = (w - 22 * d) / Math.max(b.w, b.h); mk = { k, x: w / 2 - b.x * k, y: w / 2 - b.z * k, d }; const path = () => { q.beginPath(); for (let i = 0; i < g.t.n; i += 2) q.lineTo(g.t.x[i] * k + mk.x, g.t.z[i] * k + mk.y); q.closePath(); }; q.lineJoin = 'round'; q.strokeStyle = 'rgba(34,36,43,.75)'; q.lineWidth = 9 * d; path(); q.stroke(); q.strokeStyle = COLORS[g.m.color]; q.lineWidth = 2.5 * d; path(); q.stroke(); }
function drawMap(g, c) { const cv = $('map'), q = cv.getContext('2d'); q.clearRect(0, 0, cv.width, cv.height); q.drawImage(mapBg, 0, 0); const dot = (o, r) => { q.beginPath(); q.arc(o.x * mk.k + mk.x, o.z * mk.k + mk.y, r * mk.d, 0, 7); q.fillStyle = COLORS[o.color]; q.fill(); q.lineWidth = 1.5 * mk.d; q.strokeStyle = o === c ? '#fff' : '#23252c'; q.stroke(); }; for (const o of g.cars) if (o !== c) dot(o, 4); dot(c, 6.5); }
function showResults(m) {
  const g = G; snd.quiet(); snd.music('results'); const first = m.rows[0], base = first.total, worst = Math.max(4000, ...m.rows.filter(r => r.total).map(r => r.total - base)); $('winner').textContent = first.id === me ? 'You win' : `${first.name} wins`; const ul = $('rows'); ul.textContent = '';
  for (const r of m.rows) {   // photo finish: each car sits as far behind the line as it was behind the winner
    const li = el('li', r.id === me ? 'me' : ''), lane = el('div', 'lane'), k = car(); li.style.setProperty('--c', COLORS[r.color]); li.style.setProperty('--gap', r.total ? ((r.total - base) / worst * .78).toFixed(3) : 1); if (!r.total) li.classList.add('dnf'); lane.append(k);
    li.append(el('b', 'n', r.pos), el('span', '', r.name), lane, el('b', 't', r.total ? (r.pos === 1 ? fmt(r.total) : `+${((r.total - base) / 1000).toFixed(2)}`) : 'not finished'), el('small', '', r.best ? `best lap ${fmt(r.best)}` : '')); ul.append(li);
  }
  $('results').hidden = false; $('putback').hidden = true; g.done ||= 1;
}

document.addEventListener('visibilitychange', () => { if (document.hidden) { snd.quiet(); snd.sleep(true); } else { snd.sleep(false); lastF = performance.now(); if (joined && !net.open && net.ws?.readyState > 1) net.connect(net.hello); } });
if (location.hash === '#debug') window.__dbg = { get G() { return G; }, perf, net, get R3() { return R3; }, cam3, input, snd, showResults };
