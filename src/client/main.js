import * as THREE from 'three';
import qrcode from 'qrcode-generator';
import { COLORS, COLOR_NAMES, LAPS, GRIDS, STEP, SEND_HZ, MAX_PLAYERS, F_AUTO, F_OFF, F_SLIDE, F_BRAKE, F_PIT, F_LOCK, F_BOOST, ENVS, ENV_NAMES, HALF } from '../shared/const.js';
import { hydrate } from '../shared/track.js';
import { newCar, placeOnGrid, stepCar, locate, advance, recover, bump, towFrom, assist, pitInput, fit, touch as touchCar, TYRES } from '../shared/sim.js';
import { Net } from './net.js';
import { Solo } from './solo.js';
import { clock } from '../shared/clock.js';
import { Board, car, drawPlan, trackOf, toLink, fromLink, shareCard } from './plan.js';
import { PRESETS } from '../shared/presets.js';
import { buildWorld } from './world.js';
import { Fleet } from './cars.js';
import { input, bindTouch, poll, tapped } from './input.js';
import * as snd from './audio.js';
import * as booth from './voice.js';
import { Dial, Tyres } from './dial.js';
import { Post } from './post.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const $ = id => document.getElementById(id), body = document.body, wait = ms => new Promise(r => setTimeout(r, ms));
const store = { get(k, d) { try { const v = localStorage.getItem('chalk.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('chalk.' + k, JSON.stringify(v)); } catch {} }, del(k) { try { localStorage.removeItem('chalk.' + k); } catch {} } };
const touch = input.touch; body.classList.toggle('touch', touch);
addEventListener('touchstart', () => { if (!body.classList.contains('touch')) { input.touch = true; body.classList.add('touch'); } }, { once: true, passive: true });
const opt = { aid: store.get('aid', store.get('abs', true) ? 'full' : 'some'), com: store.get('com', true), nam: store.get('nam', !touch), tyre: store.get('tyre', 1), gas: store.get('gas', touch), snd: store.get('snd', true), mus: store.get('mus', true), gfx: store.get('gfx', 'auto'), man: store.get('man', false), line: store.get('line', true), ghost: store.get('ghost', true) };
let token = store.get('token', ''); if (!token) { token = Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10)).join(''); store.set('token', token); }
if (new URLSearchParams(location.search).has('guest')) token += Math.random().toString(36).slice(2);   // second tab on one device

/* ---------- shell ---------- */
const screen = s => { body.dataset.screen = s; if (s !== 'race') snd.music('menu'); };
function fmt(ms) { ms = Math.max(0, Math.round(ms)); return `${Math.floor(ms / 60000)}:${(ms % 60000 / 1000).toFixed(3).padStart(6, '0')}`; }
let toastT; const toast = m => { $('toast').textContent = m; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2600); };
let dare = fromLink(new URLSearchParams(location.search).get('c') || '');
addEventListener('click', e => { if (e.target.closest?.('button')) snd.tap(); });
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });
document.addEventListener('dblclick', e => e.preventDefault());

// Inside the Android app this phone is the host: run the room in a worker, next to the game.
if (location.hostname === '127.0.0.1' && /[?&]host/.test(location.search)) window.__host = new Worker('host.js' + location.search);

let tries = 0, me = 0, joined = false, here = '', roomInfo = {}, hall = null, room = null, tracks = new Map(), G = null;
/* Two ways to play share one interface: `solo` runs the room in this page, `online` talks to a server. */
const solo = new Solo(m => net === solo && onMsg(m)), online = new Net(m => net === online && onMsg(m)); let net = solo, mode = 'menu';
const alone = () => net === solo, myName = () => store.get('name', '') || 'You';
snd.setMusic(opt.mus); snd.setMuted(!opt.snd);
if (!store.get('guest', '')) store.set('guest', `Player ${10 + Math.random() * 89 | 0}`);
const AIDS = { full: { brake: true, steer: true, tc: true, abs: true }, some: { tc: true, abs: true }, none: { tc: false, abs: false } };
const ident = () => ({ name: store.get('name', '') || store.get('guest', 'Player'), ty: opt.tyre, color: store.get('color', null) });
function goOnline(code = '') {
  mode = 'friends'; solo.end(); endRace(true); net = online; here = ''; room = null; hall = null; screen('hall'); $('name').value = store.get('name', '') || store.get('guest', ''); $('people2').textContent = ''; $('rooms').textContent = ''; $('roomsbox').hidden = true; $('alone').textContent = ''; $('joinmsg').textContent = 'Connecting…'; $('link').textContent = ''; renderColors(); joined = true; let first = code;
  online.connect(() => { const c = first; return { ...ident(), token, visible: store.get('vis', true), room: here || c, resume: here, race: G?.m.id || 0 }; }); startShow();
}
function leaveOnline() { online.stop = true; joined = false; const w = online.ws; online.ws = null; clearTimeout(online.swapT); try { w?.close(); } catch {} here = ''; room = null; for (const a of asks.values()) a.remove(); asks.clear(); }
addEventListener('pointerdown', () => snd.unlock(), true); addEventListener('pointerup', () => setTimeout(rehearse, 1500), { once: true }); addEventListener('keydown', () => snd.unlock(), { once: true });

function onMsg(m) {
  switch (m.t) {
    case 'hi': case 'resumed': tries = m.t === 'resumed' ? 0 : tries; break;
    case 'hall': hall = m; renderHall(); break;
    case 'hallway': if (m.miss && tries++ < 5) { net.retry(); break; } tries = 0; here = ''; me = 0; room = null; if (G && !G.show) endRace(true); clearCards(); screen('hall'); $('joinmsg').textContent = m.msg || ''; startShow(); break;
    case 'challenged': ask(m); break;
    case 'unask': asks.get(m.id)?.remove(); asks.delete(m.id); break;
    case 'welcome': tries = 0; if (here !== m.room.code || alone()) { clearCards(); if (G && !G.show) endRace(true); } here = m.room.code; roomInfo = m.room; me = m.id; setTimeout(() => net.send({ t: 'tyre', ty: opt.tyre }), 0); tracks.clear(); if (!alone()) { screen('lobby'); $('joinmsg').textContent = ''; } break;
    case 'down': if (body.dataset.screen === 'hall') $('joinmsg').textContent = 'Cannot reach the game server. Trying again. Solo modes still work.'; else toast('Lost the host. Reconnecting…'); break;
    case 'replaced': leave('You joined from another tab, so this one stopped.'); break;
    case 'toast': toast(m.msg); break;
    case 'track': { const was = tracks.get(m.id); tracks.set(m.id, m); if (was && cards.has(m.id)) { cards.get(m.id).remove(); cards.delete(m.id); if (room) renderLobby(); } break; }
    case 'sec': if (G) sector(m); break;
    case 'cut': if (G) { say('Track limits, lap deleted', 2400, 'bad'); G.cut = true; } break;
    case 'pen': if (G) penalty(m); break;
    case 'warn': if (G) { const c = G.byId.get(m.id); if (m.id === me) say('Final warning: track limits', 2600, 'bad'); if (near(m.id)) booth.call('limits', { name: c?.name, level: 2, then: 'limits' }); } break;
    case 'hit': if (G && !G.done) { const x = near(m.a) || near(m.b); if (m.v > 8 && x) booth.call('contact', { name: G.byId.get(m.a === me || m.b !== me && near(m.a) ? m.a : m.b)?.name, level: 3, then: 'contact' }); } break;
    case 'pitin': if (G) { const c = G.byId.get(m.id); if (near(m.id)) booth.call('pit', { name: c?.name, level: 2, then: 'pit', chance: .4 }); if (m.id !== me) feed(`${c?.name} in the pits`); } break;
    case 'pitout': if (G) { const c = G.byId.get(m.id); if (c) { c.ty = m.ty; G.f.tyre(m.id, m.ty); } if (m.id === me) { booth.call('out', { name: c?.name, level: 1 }); if (m.served) say(`${m.served} second penalty served`, 2200); } } break;
    case 'record': if (G) { if (alone() && G.lastTrace?.length > 60) { const w = tracks.get(m.id); store.set('rec.' + m.id, { name: myName(), ms: m.ms, color: 7, ghost: G.lastTrace }); } G.beat = m.ms; if (G.lastTrace?.length > 60) net.send({ t: 'ghost', id: m.id, ms: m.ms, d: G.lastTrace }); } break;
    case 'lobby': room = m; renderLobby(); break;
    case 'race': startRace(m); break;
    case 'go': if (G) G.goAt = m.at; break;
    case 'snap': if (G) snapshot(m.v); break;
    case 'control': if (G?.mine) { Object.assign(G.mine, { x: m.x, z: m.z, yaw: m.yaw, vx: m.vx, vz: m.vz, i: m.i, prog: m.prog, pi: m.pi, r: 0, steer: 0, ers: m.ers ?? .5, pen: m.pen || 0, pit: 0, box: false }); if (m.ty !== G.mine.ty) fit(G.mine, m.ty); G.mine.w = m.w || 0; G.mine.wt = G.mine.wt.map(() => G.mine.w); G.auto = false; locate(G.t, G.mine); } break;
    case 'ord': if (G) { G.ord = m.o; watchOrder(G); } break;
    case 'lap': if (G) lapDone(m); break;
    case 'closing': if (G) G.closeAt = m.at; break;
    case 'results': if (G) showResults(m); break;
    case 'tolobby': endRace(); break;
  }
}
function leave(msg) { leaveOnline(); home(); toast(msg); }
function clearCards() { for (const e of cards.values()) e.remove(); cards.clear(); shown = ''; }

/* ---------- people on this network ---------- */
const asks = new Map();
function renderHall() {
  $('joinmsg').textContent = ''; $('link').textContent = `Connected${online.rtt ? `, ${Math.round(online.rtt)} ms` : ''}.${online.slow ? ' This network blocks live connections, so the game is using a slower route.' : ''}`; if (!document.querySelector('#hall .colors [aria-checked=true]') || store.get('color', null) === null) renderColors(); const others = hall.people.filter(p => p.id !== hall.me), mine = hall.people.find(p => p.id === hall.me), ul = $('people2'); ul.textContent = ''; $('near').textContent = others.filter(p => p.room !== here).length || '';
  $('alone').textContent = !hall.visible ? 'You are hidden, so nobody can see or challenge you. Change it in More settings.' : others.length ? 'Tap a player to challenge them.' : 'Nobody else is here yet. Anyone on the same Wi-Fi who opens Play friends shows up. On different networks? Host a game and give them the code.';
  const row = (p, own) => {
    const li = el('li', own ? 'own' : p.state); li.style.setProperty('--c', COLORS[p.color ?? 7] || COLORS[7]); li.append(car(), el('b', '', p.name), el('em', '', own ? (hall.visible ? 'You' : 'You, hidden') : p.state === 'free' ? 'Free to race' : p.state === 'room' ? 'In a room' : 'Racing now'));
    if (!own) { const b = el('button', p.state === 'free' ? 'go' : '', 'Challenge'); b.disabled = p.state === 'racing' || !hall.visible; b.onclick = () => { snd.unlock(); b.disabled = true; net.send({ t: 'challenge', id: p.id }); }; li.append(b); } ul.append(li);
  };
  for (const p of others.sort((a, b) => (a.state === 'racing') - (b.state === 'racing') || a.name.localeCompare(b.name))) row(p);
  const rl = $('rooms'); rl.textContent = ''; $('roomsbox').hidden = !hall.rooms.length;
  for (const r of hall.rooms) { const li = el('li'), b = el('button', '', r.full ? 'Full' : r.phase === 'lobby' ? 'Join' : 'Watch'); b.disabled = r.full; b.onclick = () => { snd.unlock(); net.send({ t: 'enter', code: r.code }); }; li.append(el('span', '', r.name), el('em', '', `${r.n} of ${MAX_PLAYERS}${r.phase === 'lobby' ? '' : ', racing'}${r.near ? ', nearby' : ''}`), b); rl.append(li); }
}
function ask(m) {
  asks.get(m.id)?.remove(); const d = el('div', 'ask'), yes = el('button', 'go', 'Race'), no = el('button', '', 'Not now'); d.style.setProperty('--c', COLORS[m.color ?? 7] || COLORS[7]); d.append(el('b', '', `${m.name} challenges you`)); if (m.room) d.append(el('small', '', m.room));
  const say = v => { snd.unlock(); net.send({ t: 'answer', id: m.id, yes: v }); d.remove(); asks.delete(m.id); }; yes.onclick = () => say(true); no.onclick = () => say(false); const a = el('div', 'acts'); a.append(yes, no); d.append(a); $('asks').append(d); asks.set(m.id, d); snd.beep(660, .15, .2, 'triangle'); setTimeout(() => snd.beep(880, .2, .2, 'triangle'), 140); buzz(12);
}
$('openroom').onclick = () => { snd.unlock(); net.send({ t: 'open' }); }; $('tohall').onclick = () => net.send({ t: 'exit' }); $('hallback').onclick = () => { leaveOnline(); home(); };
$('name').onchange = () => { const n = $('name').value.trim(); if (n) { store.set('name', n); $('name0').value = n; rehearse(); if (joined) online.send({ t: 'me', name: n }); } };
$('codeform').onsubmit = e => { e.preventDefault(); const c = $('code').value.trim(); if (c.length === 4) net.send({ t: 'enter', code: c }); $('code').blur(); };
$('o-vis').checked = store.get('vis', true); $('o-vis').onchange = e => { store.set('vis', e.target.checked); net.send({ t: 'visible', on: e.target.checked }); };

/* ---------- lobby ---------- */
const boss = () => room?.leader === me, my = () => room?.players.find(p => p.id === me);
const NAMES_T = { day: 'Noon', sunset: 'Golden hour', overcast: 'Overcast', dusk: 'Dusk', rain: 'Night rain' }, NAMES_P = { easy: 'Easy', quick: 'Normal', fierce: 'Hard' };
const RULES = { laps: ['Laps', LAPS, v => v], grid: ['Cars', GRIDS, v => v || 'No bots'], pace: ['Difficulty', Object.keys(NAMES_P), v => NAMES_P[v]], time: ['Time of day', Object.keys(NAMES_T), v => NAMES_T[v]], wear: ['Tyre wear', ['off', 'normal', 'fast'], v => ({ off: 'Off', normal: 'Normal', fast: 'Fast' })[v]], pens: ['Penalties', [true, false], v => v ? 'On' : 'Off'], kind: ['Session', ['race', 'practice'], v => v === 'race' ? 'Race' : 'Practice'] };
for (const k in RULES) { const [name, list, f] = RULES[k], d = el('div', 'seg'); d.setAttribute('role', 'radiogroup'); d.setAttribute('aria-label', name); d.id = 'r-' + k; for (const v of list) { const b = el('button', '', f(v)); b.dataset.v = v; b.onclick = () => net.send({ t: 'set', [k]: v }); d.append(b); } { const L = el('p', 'lab', name); L.dataset.k = d.dataset.k = k; $('rules').append(L, d); } }
{ const d = el('div', 'seg'), L = el('p', 'lab', 'Your tyre'); d.id = 'r-tyre'; d.setAttribute('role', 'radiogroup'); d.setAttribute('aria-label', 'Your tyre'); TYRES.forEach((t, i) => { const b = el('button', 'ty', t.name); b.style.setProperty('--t', t.color); b.onclick = () => setTyre(i); d.append(b); }); $('rules').prepend(L, d); L.dataset.k = d.dataset.k = 'tyre'; }
function setTyre(i) { opt.tyre = i; store.set('tyre', i); net.send({ t: 'tyre', ty: i }); [...$('r-tyre').children].forEach((b, k) => b.setAttribute('aria-checked', k === i)); } [...$('r-tyre').children].forEach((b, k) => b.setAttribute('aria-checked', k === opt.tyre));
const openSetup = () => { $('setup').insertBefore($('rules'), $('setup').querySelector('.acts')); $('setup').showModal(); }; $('setupbtn').onclick = openSetup; $('setupclose').onclick = () => $('setup').close();
const cards = new Map(); let qrFor = '', shown = '';
const mineList = () => store.get('mine', []);
const favourite = () => { const n = new Map(); for (const p of room.players) if (p.vote) n.set(p.vote, (n.get(p.vote) || 0) + 1); let b = null; for (const [k, v] of n) if (!b || v > n.get(b)) b = k; return b; };
function renderLobby() {
  if (alone()) { if (!$('setup').open) $('solobox').append($('rules')); body.dataset.mode = mode; store.set('level', room.set.pace); } else body.dataset.mode = 'friends';
  const r = room, ul = $('players'), bots = Math.max(0, r.set.grid - r.players.length); ul.textContent = '';
  for (let k = 0; k < MAX_PLAYERS; k++) {
    const p = r.players[k], bot = !p && k < r.players.length + bots, li = el('li', p ? (p.on ? '' : 'off') : bot ? 'bot' : 'empty'); li.append(el('i', 'n', k + 1)); ul.append(li); if (!p) { if (bot) li.append(car(), el('b', '', 'Bot')); continue; }
    li.style.setProperty('--c', COLORS[p.color]); li.append(car(), el('b', '', p.name), el('em', '', !p.on ? 'away' : [p.id === me && 'you', p.id === r.leader && 'leader', p.wins && `${p.wins} win${p.wins > 1 ? 's' : ''}`].filter(Boolean).join(', ')));
    if (boss() && p.id !== me && r.phase === 'lobby') { const b = el('button', 'x', '×'); b.setAttribute('aria-label', `Remove ${p.name}`); b.onclick = () => net.send({ t: 'kick', id: p.id }); li.append(b); }
  }
  const local = /^(localhost|127\.|\[)/.test(location.hostname), base = local && r.urls[0] ? r.urls[0] : location.origin + (location.pathname === '/' ? '' : location.pathname), url = `${base}${base.endsWith('/') ? '' : '/'}?r=${here}`; linkBase = base; $('url').textContent = base.replace(/^https?:\/\//, '') + `  code ${here}`;
  if (qrFor !== url) { qrFor = url; const q = qrcode(0, 'L'); q.addData(url); q.make(); const n = q.getModuleCount(), c = $('qr'); c.width = c.height = n + 4; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n + 4, n + 4); g.fillStyle = '#071a45'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(x + 2, y + 2, 1, 1); }
  const alts = r.urls.filter(u => u !== base); $('others').hidden = !alts.length; $('alts').textContent = alts.map(u => u.replace('http://', '')).join('   ');
  const w = $('wall'), top = favourite(), mine = my()?.vote, focus = tracks.get(mine || top || r.wall[0]);
  for (const [id, e] of cards) if (!r.wall.includes(id)) { e.remove(); cards.delete(id); }
  r.wall.forEach((id, k) => {
    const t = tracks.get(id); if (!t) return; let li = cards.get(id);
    if (!li) { li = el('li'); const b = el('button'), c = el('canvas'), v = el('div', 'votes'); b.append(c, el('b', '', t.name), el('small', '', t.desc || (t.by ? `Drawn by ${t.by}` : '')), v); b.onclick = () => net.send({ t: 'vote', id }); li.append(b); li.b = b; li.v = v; cards.set(id, li); const T = trackOf(t); if (T) drawPlan(c, T, { size: [280, 168], full: false, color: t.by ? COLORS[t.color] : '#ffffff' }); }
    if (w.children[k] !== li) w.insertBefore(li, w.children[k] || null);
    li.v.textContent = ''; for (const p of r.players) if (p.vote === id) { const i = car(); i.style.setProperty('--c', COLORS[p.color]); li.v.append(i); } li.b.setAttribute('aria-pressed', mine === id);
  });
  if (focus) {
    const T = trackOf(focus), key = focus.id + innerWidth + innerHeight; $('fname').textContent = focus.name; $('fdesc').textContent = focus.desc || [focus.by && `Drawn by ${focus.by}`, ENV_NAMES[focus.env].toLowerCase()].filter(Boolean).join(', ');
    if (T && shown !== key && body.dataset.screen === 'lobby') { shown = key; requestAnimationFrame(() => drawPlan($('fplan'), T)); }
    stats($('fstats'), T, focus.rec);
  }
  for (const k in RULES) for (const b of $('r-' + k).children) { b.setAttribute('aria-checked', String(r.set[k]) === b.dataset.v); b.disabled = !boss(); }
  $('summary').textContent = `${r.set.kind === 'practice' ? 'Practice' : `${r.set.laps} lap${r.set.laps > 1 ? 's' : ''}`}, ${r.set.grid ? `${Math.max(r.set.grid, r.players.length)} cars, ${NAMES_P[r.set.pace].toLowerCase()} bots` : 'no bots'}, ${NAMES_T[r.set.time].toLowerCase()}`;
  body.classList.toggle('solo', alone()); $('forget').hidden = !(alone() && focus && String(focus.id).startsWith('m')); $('start').textContent = r.set.kind === 'practice' ? 'Go out on track' : alone() ? 'Race' : 'Start race'; if (alone()) { const q = { ...r.set }; delete q.kind; store.set(mode === 'time' ? 'rulesT' : mode === 'prac' ? 'rulesP' : 'rules', q); }
  const L = r.players.find(p => p.id === r.leader); $('start').hidden = !boss(); $('waiting').hidden = boss(); $('waiting').textContent = r.phase === 'lobby' ? `Waiting for ${L?.name || 'the leader'} to start` : 'A race is on';
  $('rematch').hidden = $('tolobby').hidden = !boss(); footer(); $('rwait').textContent = boss() ? '' : `${L?.name || 'The leader'} picks what happens next.`; renderColors();
}
let linkBase = location.origin;
function stats(dl, t, rec) { dl.textContent = ''; if (!t) return; const add = (k, v) => { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); dl.append(d); }; add('Length', `${(t.len / 1000).toFixed(3)} km`); add('Corners', t.corners); add('Longest straight', `${t.straight} m`); if (t.bridges) add('Bridges', t.bridges); if (rec !== undefined) add('Lap record', rec ? `${fmt(rec.ms)} ${rec.name}` : 'Not set'); }
addEventListener('resize', () => { shown = ''; if (room && body.dataset.screen === 'lobby') renderLobby(); });
$('start').onclick = () => { snd.unlock(); net.send({ t: 'start' }); }; $('rematch').onclick = () => net.send({ t: 'start', again: true }); $('tolobby').onclick = () => { if (alone() && mode === 'draw') { mode = 'quick'; } net.send({ t: 'lobby' }); };

$('helpbtn').onclick = () => $('help').showModal(); $('helpclose').onclick = () => $('help').close();

/* ---------- drawing ---------- */
const NAMES = ['Mango', 'Monsoon', 'Copper', 'Lantern', 'Harbour', 'Quarry', 'Saffron', 'Willow', 'Falcon', 'Marble'], NAMES2 = ['Ring', 'Mile', 'Park', 'Bend', 'Circuit', 'Heights', 'Loop', 'Cross'];
let env = 'country', named = false;
for (const e of ENVS) { const b = el('button', '', ENV_NAMES[e]); b.type = 'button'; b.dataset.v = e; b.onclick = () => { env = e; envs(); }; $('envs').append(b); }
const envs = () => { for (const b of $('envs').children) b.setAttribute('aria-checked', b.dataset.v === env); }; envs();
const board = new Board($('sheet'), s => {
  body.classList.toggle('live', s.live); const ok = s.res?.ok; $('tools').hidden = !ok; $('close').hidden = !s.open; $('coach').hidden = s.live || !!s.raw.length || !!s.pts; $('note').textContent = s.note; $('note').classList.toggle('bad', !!s.res && !ok); $('undo').disabled = !s.past.length; $('clear').disabled = !s.raw.length && !s.pts;
  if (ok) { stats($('stats'), s.res.track); store.set('drawing', { pts: s.pts, flip: s.flip, start: s.start }); if (!$('tname').value || (!named && !s.live && !s.flip && !s.start)) $('tname').value = `${NAMES[Math.random() * NAMES.length | 0]} ${NAMES2[Math.random() * NAMES2.length | 0]}`; } else { $('stats').textContent = ''; const I = s.info; if (I && s.raw.length > 5 && !s.pts) for (const [a, b] of [['Length', `${(I.length / 1000).toFixed(2)} km`], ['Corners', I.corners.length], ['Longest straight', `${Math.round(I.straight / 10) * 10} m`]]) { const d = el('div'); d.append(el('dt', '', a), el('dd', '', String(b))); $('stats').append(d); } }
  $('tname').hidden = !ok;
});
board.room = () => { const s = $('sheet').getBoundingClientRect().top, r = id => $(id).getBoundingClientRect(); return [($('note').textContent ? r('note') : r('tname')).bottom - s, r('pin').top - s]; };
$('tname').oninput = () => named = true;
const openDraw = () => { screen('draw'); $('drawgo').textContent = alone() ? 'Race this circuit' : 'Add this circuit'; $('drawset').hidden = !alone(); board.past = []; board.blank(); board.size(); named = false; $('tname').value = ''; $('last').hidden = !store.get('drawing', null); board.tell(); };
$('drawbtn').onclick = openDraw; $('drawset').onclick = () => openSetup();
$('drawback').onclick = () => { if (mode === 'draw') return home(); screen('lobby'); shown = ''; renderLobby(); }; $('undo').onclick = () => board.undo(); $('clear').onclick = () => board.clear(); $('last').onclick = () => { const d = store.get('drawing', null); if (d) { board.save(); board.load(d); } };
$('close').onclick = () => { board.save(); board.finish(true); }; $('flip').onclick = () => { board.save(); board.flip = !board.flip; board.start = -board.start; board.check(); };
addEventListener('keydown', e => { if (body.dataset.screen === 'draw' && (e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); board.undo(); } });
$('pin').onsubmit = e => { e.preventDefault(); if (!board.res?.ok) return; $('tname').blur(); const c = { name: $('tname').value.trim() || 'My circuit', env, pts: board.pts, flip: board.flip, start: board.start }; if (alone()) return raceMine(c); net.send({ t: 'draw', ...c }); screen('lobby'); shown = ''; $('strip').scrollLeft = 0; };

/* ---------- settings ---------- */
function renderColors() { const used = new Set(alone() ? [] : room?.players.map(p => p.color)), mine = my()?.color ?? store.get('color', null) ?? hall?.people.find(p => p.id === hall.me)?.color ?? 0; for (const box of document.querySelectorAll('.colors')) { box.textContent = ''; COLORS.forEach((c, i) => { const b = el('button'); b.type = 'button'; b.style.setProperty('--c', c); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', COLOR_NAMES[i]); b.setAttribute('aria-checked', i === mine); b.disabled = (used.has(i) && i !== mine) || (!!G && !G.show); b.onclick = () => { store.set('color', i); net.send({ t: 'me', color: i }); renderColors(); }; box.append(b); }); } }
const applyOpts = () => { for (const k of ['aid', 'com', 'nam', 'gas', 'snd', 'mus', 'gfx', 'man', 'line', 'ghost']) store.set(k, opt[k]); body.classList.toggle('autogas', opt.gas); snd.setMuted(!opt.snd); snd.setMusic(opt.mus); booth.enable(opt.com); for (const b of $('aid').children) b.setAttribute('aria-checked', b.dataset.v === opt.aid); $('aidnote').textContent = { full: 'Brakes for corners and helps you turn in. You choose the line.', some: 'You brake and steer. Anti-lock brakes and traction control stay on.', none: 'No help. Brake too hard and the wheels lock, too much throttle and the car slides.' }[opt.aid]; if (G?.w && !G.show) G.w.aid.visible = opt.line; toggles(); };
$('o-com').checked = opt.com; $('o-nam').checked = opt.nam; for (const b of $('aid').children) b.onclick = () => { opt.aid = b.dataset.v; applyOpts(); }; $('o-gas').checked = opt.gas; $('o-snd').checked = opt.snd; $('o-mus').checked = opt.mus; $('o-gfx').value = opt.gfx; $('o-man').checked = opt.man; $('o-line').checked = opt.line; $('o-ghost').checked = opt.ghost; applyOpts();
for (const [id, k] of [['o-com', 'com'], ['o-nam', 'nam'], ['o-gas', 'gas'], ['o-snd', 'snd'], ['o-mus', 'mus'], ['o-man', 'man'], ['o-line', 'line'], ['o-ghost', 'ghost']]) $(id).onchange = e => { opt[k] = e.target.checked; applyOpts(); if (k === 'com' || k === 'nam') rehearse(); };
$('o-gfx').onchange = e => { opt.gfx = e.target.value; applyOpts(); if (G) toast('Graphics change from the next race.'); };
const openOpts = () => { renderColors(); $('leaveroom').hidden = alone() || !here; $('perf').textContent = G ? `${Math.round(perf.fps)} fps, ${Math.round(net.rtt)} ms to the host` : ''; if (!$('opts').open) $('opts').showModal(); };
// Solo: the clock stops, so everything stops. Online: other people are still driving.
const openPause = () => {
  const g = G; if (!g?.ready || g.show || !$('results').hidden) return openOpts(); if ($('pause').open) return $('pause').close();
  if (alone()) { clock.pause(); snd.quiet(); snd.sleep(true); } $('ptitle').textContent = alone() ? 'Paused' : 'Menu'; $('pnote').textContent = `Yellow is the line you drove.${alone() ? '' : ' The race keeps going while this is open.'}`; $('restart').hidden = !alone(); $('endrace').hidden = alone() || !boss(); $('leaveroom2').textContent = alone() ? 'Quit' : 'Leave game';
  const o = g.ord.findIndex(q => q[0] === g.watch), L = g.ord[o]; $('pwhere').textContent = g.m.name + (L ? `, lap ${Math.min(g.m.laps, L[1] + 1)} of ${g.m.laps}, P${o + 1} of ${g.cars.length}` : ''); $('pause').showModal(); drawPlan($('pplan'), g.t, { trace: g.trace?.length > 2 ? g.trace : null });
};
$('pause').addEventListener('close', () => { if (!$('opts').open) unpause(); }); $('opts').addEventListener('close', () => unpause());
function unpause() { if (clock.paused && !document.hidden) { clock.resume(); snd.sleep(false); lastF = performance.now(); } }
$('restart').onclick = () => { $('pause').close(); net.send({ t: 'restart' }); };
$('mine').onclick = openOpts; $('menu').onclick = openPause; $('resume').onclick = () => $('pause').close(); $('psettings').onclick = () => { openOpts(); $('pause').close(); }; $('leaveroom').onclick = $('leaveroom2').onclick = () => { $('opts').close(); $('pause').close(); if (alone()) home(); else net.send({ t: 'exit' }); };
$('optclose').onclick = () => $('opts').close(); $('endrace').onclick = () => { $('pause').close(); net.send({ t: 'lobby' }); };
{ const root = document.documentElement, rq = root.requestFullscreen || root.webkitRequestFullscreen; $('full').hidden = !rq; $('full').onclick = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else { Promise.resolve(rq.call(root)).then(() => window.screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); } $('opts').close(); }; }

/* ---------- commentary ---------- */
let capT; booth.setup({ caption: (t, second) => { clearTimeout(capT); if (t) { $('cap').textContent = t; $('cap').className = 'on' + (second ? ' second' : ''); } else capT = setTimeout(() => $('cap').classList.remove('on'), 350); },
  status: (st, p) => { $('namnote').textContent = { load: `Loading the voice, ${Math.round(p * 100)}%`, ready: 'Ready. The voice runs on this device.', fail: 'The voice could not start here. You still get the other commentary.' }[st] || NAMNOTE; } });
var NAMNOTE = 'Downloads a 38 MB voice once. It runs on this device.'; $('namnote').textContent = NAMNOTE;
// Teaches the voice model the names it will need: yours first, then the other people in the room.
function rehearse() { if (!opt.com) return; booth.prime(); if (!opt.nam) return; const own = store.get('name', ''), rest = alone() ? [] : (room?.players || []).filter(p => p.id !== me).map(p => p.name).slice(0, touch ? 1 : 5); booth.learn([own, ...rest].filter(Boolean)); }
// Is this car worth talking about? You, whoever you are watching, your neighbours and the front three.
const near = id => { const g = G; if (!g) return false; const i = g.ord.findIndex(o => o[0] === id), w = g.ord.findIndex(o => o[0] === g.watch); return id === me || id === g.watch || i < 3 || Math.abs(i - w) < 2; };
const feed = t => { const g = G; if (!g || g.done) return; $('feed').textContent = t; $('feed').classList.add('on'); clearTimeout(g.feedT); g.feedT = setTimeout(() => $('feed').classList.remove('on'), 2600); };
function penalty(m) { const c = G.byId.get(m.id); if (!c) return; c.pen = m.pen; if (m.id === me) { say(`+${m.sec} seconds: ${m.why}`, 3200, 'bad'); snd.play('bad', .8); } else feed(`${c.name} +${m.sec}s, ${m.why}`); if (near(m.id)) booth.call('penalty', { name: c.name, level: 3, then: 'penalty', chance: .6 }); }
// Compares the running order with what it was half a second ago and calls real changes only.
function watchOrder(g) {
  const o = g.ord, t = performance.now(); if (!g.goAt || net.now() < g.goAt || g.m.practice || g.done) return; const since = net.now() - g.goAt, now = o.map(x => x[0]); o.forEach(x => { const c = g.byId.get(x[0]); if (c) { c.pen = c === g.mine ? c.pen : x[4]; if (c !== g.mine && x[5] !== undefined && c.ty !== x[5]) { c.ty = x[5]; g.f?.tyre(c.id, x[5]); } } });
  if (!g.said) { g.said = now; return; }
  if (since < 9000) { if (since > 6500 && !g.launch) { g.launch = true; const best = now.map((id, i) => [g.byId.get(id), g.byId.get(id).slot - i]).sort((a, b) => b[1] - a[1])[0], mine = now.indexOf(me); const c = mine >= 0 && g.mine.slot - mine > 1 ? g.mine : best[1] > 1 ? best[0] : null; if (c) booth.call('start', { name: c.name, level: 2, then: 'start' }); g.said = now; } return; }
  if (now.join() !== g.maybe) { g.maybe = now.join(); g.maybeAt = t; } else if (t - g.maybeAt > 700 && g.maybe !== g.said.join()) {
    const was = g.said; g.said = now; const up = now.filter((id, i) => { const c = g.byId.get(id); return i < was.indexOf(id) && !(c.flags & F_PIT) && !was.slice(i, was.indexOf(id)).every(q => g.byId.get(q)?.flags & F_PIT); });
    const lead = now[0] !== was[0] && up.includes(now[0]), id = lead ? now[0] : up.includes(me) ? me : up.find(near), mineLost = now.indexOf(me) > was.indexOf(me) && me && now.includes(me);
    if (id) { const c = g.byId.get(id), dive = c.flags & F_BRAKE || g.t.brake[c.i]; booth.call(lead ? 'leader' : dive && Math.random() < .5 ? 'dive' : 'pass', { name: c.name, level: lead ? 4 : id === me ? 3 : 2, then: dive ? 'dive' : 'pass', chance: .4 }); } else if (mineLost && !(g.mine.flags & F_PIT)) booth.call('lost', { name: g.mine.name, level: 2 });
  }
  const i = now.indexOf(g.watch), a = o[i - 1], me2 = o[i]; if (a && me2 && me2[1] > 0) { const gap = (a[2] - me2[2]) / 55; g.close = gap < .9 && gap > .12 ? (g.close || 0) + 1 : 0; if (g.close === 24) booth.expert('close'); if (gap < .1 && booth.silence() > 9000) booth.call('side', { level: 1 }); }
  if (booth.silence() > 21000 && !g.closeAt) booth.expert('quiet');
}
// Cars going off, locking up or dragging dead tyres.
function watchCars(g) { const t = performance.now(); for (const c of g.cars) { const f = c.flags, was = c.wasF || 0; c.wasF = f; if (!near(c.id) || t - (c.told || 0) < 9000) continue; if (f & F_OFF && !(was & F_OFF)) c.offAt = t; if (f & F_OFF && c.offAt && t - c.offAt > 450 && Math.abs(c.speed) > 8) { c.offAt = 0; c.told = t; booth.call('off', { name: c.name, level: 2, then: 'off', chance: .4 }); } else if (f & F_LOCK && !(was & F_LOCK)) { c.told = t; booth.call('lock', { name: c.name, level: 2, then: 'lock', chance: .3 }); } } const m = g.mine; if (m && m.w > .86 && !g.wornSaid) { g.wornSaid = true; booth.call('worn', { name: m.name, level: 2, then: 'worn' }); } if (m && m.w < .3) g.wornSaid = false; }

/* ---------- renderer ---------- */
let R3 = null; const cam3 = new THREE.PerspectiveCamera(62, 1, .3, 3000);
const perf = { tier: 'mid', cap: 1.5, scale: 1, fps: 60, n: 0, t: 0, last: 99, stuck: 0, warm: 0, shadows: true, film: true };
function pickTier() {
  if (opt.gfx !== 'auto') return opt.gfx; let gpu = ''; try { const g = R3.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); gpu = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch {}
  if (/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(gpu) || (navigator.deviceMemory || 8) <= 3) return 'low';
  if (input.touch || /intel|uhd|iris/i.test(gpu) || (navigator.hardwareConcurrency || 8) <= 4) return 'mid'; return 'high';
}
function setupRenderer() {
  if (!R3) { R3 = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance', stencil: false }); R3.shadowMap.type = THREE.PCFShadowMap; R3.toneMapping = THREE.ACESFilmicToneMapping; R3.info.autoReset = true; $('gl').addEventListener('webglcontextlost', e => e.preventDefault()); $('gl').addEventListener('webglcontextrestored', () => { if (G) location.reload(); }); }
  const p = pickTier(); if (perf.tier !== p || !perf.set) { perf.scale = 1; perf.shadows = perf.film = true; } perf.set = true; perf.tier = p; perf.cap = p === 'low' ? 1 : 1.5; perf.warm = 0; perf.stuck = 0; perf.last = 99; R3.shadowMap.enabled = p === 'high'; resize();
}
function resize() { if (!R3) return; const w = innerWidth, h = innerHeight; R3.setPixelRatio(Math.min(devicePixelRatio || 1, perf.cap) * perf.scale); R3.setSize(w, h, false); cam3.aspect = w / h; cam3.updateProjectionMatrix(); }
addEventListener('resize', () => { resize(); if (G) sizeMap(); });
// Reflections for the cars, taken from the race's own sky.
function skyEnv(w) { const pm = new THREE.PMREMGenerator(R3), s = new THREE.Scene(); if (w.wet) for (const [x, y, z, a, b] of [[-14, 12, 0, 3, 40], [14, 12, 6, 3, 40], [0, 16, -24, 26, 3], [0, 9, 26, 30, 2]]) { const q = new THREE.Mesh(new THREE.BoxGeometry(a, .4, b), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.6, 6.4) })); q.position.set(x, y, z); s.add(q); } const k = w.scene.children.find(c => c.renderOrder === -10); s.add(k.clone()); const t = pm.fromScene(s, .02, 1, 3000); pm.dispose(); return t; }
// Watches real frame times and trades resolution for smoothness, then shadows, then stops.
function adapt(dt) {
  perf.t += dt; perf.n++; if (perf.t < 1.2) return; const ms = perf.t / perf.n * 1000; perf.fps = 1000 / ms; perf.t = perf.n = 0; if (++perf.warm < 3 || document.hidden) return;
  if (ms > 18.6) { if (perf.stuck >= 2) return; if (perf.last - ms < .8 && perf.last < 90) perf.stuck++; perf.last = ms; if (perf.scale > .62) { perf.scale = Math.max(.6, perf.scale * .86); resize(); } else if (perf.shadows && perf.tier === 'high') { perf.shadows = false; G?.w.shadows(false); } else if (perf.film) { perf.film = false; perf.stuck = 0; perf.last = 99; } }
}

// Draws one frame: the wet-road mirror first, then the scene, then the film effects where the machine can afford them.
let post = null; const still = matchMedia('(prefers-reduced-motion:reduce)');
function shoot(g, c, dt, own) {
  const W = g.w.wet, S = g.w.scene; if (W) { W.tick(clock.now() / 1000, dt, cam3); for (const o of g.cars) W.throw(o, dt, cam3, own && o === c); g.f.glow(g.cars); if (perf.film && cam3.position.y < c.y + 60) W.reflect(R3, cam3, c.y + .01); else W.uH.value = 9999; }
  const want = perf.film && (perf.tier === 'high' || (perf.tier === 'mid' && !input.touch && !!W)); if (!want) { if (post) { post.dispose(); post = null; } return R3.render(S, cam3); }
  post ||= new Post(R3, perf.tier === 'high'); post.render(S, cam3, dt, W ? { glow: .3, over: .9, vig: .75, grain: .09, blur: still.matches ? 0 : .8 } : { glow: .16, over: 1.05, vig: .35, grain: .03, blur: still.matches ? 0 : .5 }, g.cars);
}
// The TV director: picks a camera, holds it for a few seconds, then cuts.
const aimAt = new THREE.Vector3(), SHOTS = ['low', 'low', 'high', 'side', 'nose', 'wing', 'halo', 'low'];
function direct(g, c, dt, ts) {
  const t = g.t, n = t.n; let s = g.shot; const gone = s?.p && ((c.i - s.i) % n + n) % n * t.ds, u = Math.abs(c.speed);
  if (!s || s.car !== c.id || ts - s.at > s.hold || (s.p && gone > 34 && gone < t.len / 2) || (u < 8 && s.kind !== 'low' && s.kind !== 'nose' && ts - s.at > 3000)) {
    let kind; do kind = SHOTS[Math.random() * SHOTS.length | 0]; while (kind === s?.kind && kind !== 'low'); if (u < 8) kind = Math.random() < .5 ? 'low' : 'nose'; const side = Math.random() < .5 ? 1 : -1, lead = Math.round((u < 8 ? 14 : 30 + u * .75) / t.ds), i = (c.i + lead) % n; s = g.shot = { kind, side, i, at: ts, car: c.id, hold: kind === 'low' || kind === 'high' ? 6500 : 3200 + Math.random() * 1600, look: null };
    if (kind === 'low' || kind === 'high') { const L = (side > 0 ? t.lr[i] : t.ll[i]) + (kind === 'high' ? 1.5 : -.7), up = kind === 'high' ? 7 + Math.random() * 5 : .5 + Math.random() * .9; s.p = new THREE.Vector3(t.x[i] - t.tz[i] * L * side, t.h[i] + up, t.z[i] + t.tx[i] * L * side); }
  }
  const sn = Math.sin(c.yaw), k = Math.cos(c.yaw), at = (f, r, y) => cam3.position.set(c.x + sn * f + k * r, c.y + y, c.z + k * f - sn * r); let fov = 40, drift = (ts - s.at) / 1000; aimAt.set(c.x + sn * .2, c.y + .55, c.z + k * .2);
  if (s.p) { cam3.position.copy(s.p); const d = s.p.distanceTo(aimAt); fov = Math.max(9, Math.min(55, 620 / d)); s.look = s.look ? s.look.lerp(aimAt, 1 - Math.exp(-dt * 16)) : aimAt.clone(); aimAt.copy(s.look); }
  else if (s.kind === 'side') { at(2.6 - drift * .7, s.side * 5.2, .75); fov = 38; } else if (s.kind === 'nose') { at(8.5 - drift * .4, s.side * 1.6, .55); fov = 34; } else if (s.kind === 'wing') { at(-4.3, s.side * .9, 1.45); aimAt.set(c.x + sn * 16, c.y + .4, c.z + k * 16); fov = 52; } else { at(-.62, 0, 1.34); aimAt.set(c.x + sn * 14, c.y + .55, c.z + k * 14); fov = 74; }
  if (Math.abs(cam3.fov - fov) > .05) { cam3.fov = s.p && s.set ? cam3.fov + (fov - cam3.fov) * Math.min(1, dt * 6) : fov; cam3.updateProjectionMatrix(); } s.set = true; cam3.up.set(0, 1, 0); cam3.lookAt(aimAt); if (!s.p && u > 20 && !still.matches) cam3.rotateZ((Math.random() - .5) * .0016); cam3.updateMatrixWorld();
}

/* ---------- race ---------- */
const pkt = new DataView(new ArrayBuffer(31)), camP = new THREE.Vector3(), camL = new THREE.Vector3(), tP = new THREE.Vector3(), tL = new THREE.Vector3(); let camMode = store.get('cam', 0);
async function startRace(m) {
  endRace(true); screen('race'); body.classList.remove('show'); if ($('opts').open) $('opts').close(); $('loading').classList.remove('off'); $('loadname').textContent = m.name; snd.music('grid');  $('loadby').textContent = `${m.practice ? 'Free practice' : `${m.laps} lap${m.laps > 1 ? 's' : ''}`}, ${m.desc || (m.by ? `drawn by ${m.by}` : ENV_NAMES[m.env])}`; $('loadgrid').textContent = ''; for (const c of m.cars) { const li = el('li'); li.style.setProperty('--c', COLORS[c.color]); li.append(el('i', 'n', c.slot + 1), car(), el('b', '', c.name), el('span', '', c.how || (c.id === me ? 'You' : ''))); $('loadgrid').append(li); } $('results').hidden = true; $('msg').classList.remove('on'); $('lights').className = ''; if ($('pause').open) $('pause').close(); if ($('setup').open) $('setup').close(); if ($('sharebox').open) $('sharebox').close(); m.showLine = opt.line;
  const g = G = { m, t: null, cars: [], byId: new Map(), mine: null, auto: false, goAt: 0, acc: 0, sent: 0, ord: [], lapT: 0, best: 0, last: 0, stage: -1, cam: 0, wrong: 0, hud: 0, ready: false, watch: 0, done: 0, beat: m.rec?.ms || 0, trace: [], lap: [], lapAt: 0, secs: [], gearN: 1 };
  try { await Promise.race([Promise.all([700, 800].map(w => document.fonts.load(`${w} 40px 'Barlow Condensed'`))), wait(1500)]); } catch {} await wait(40); if (G !== g) return;
  const t = g.t = hydrate(m.track); drawPlan($('loadpic'), t); await wait(60); if (G !== g) return; setupRenderer();
  for (const c of m.cars) { const k = newCar(c.id); Object.assign(k, { name: c.name, color: c.color, bot: c.bot, ty: c.ty ?? 1, ex: 0, ez: 0, eyaw: 0, snap: null }); placeOnGrid(t, k, c.slot); k.wet = m.time === 'rain'; fit(k, c.ty ?? 1, m.wm || 0); k.next = k.ty; k.speed = 0; g.cars.push(k); g.byId.set(c.id, k); if (c.id === me) g.mine = k; }
  g.watch = g.mine ? me : m.cars[m.cars.length - 1].id; g.w = buildWorld(t, m, perf.tier, perf.tier === 'high' || (perf.tier === 'mid' && !input.touch)); for (const k of g.cars) k.wet = m.time === 'rain'; R3.toneMappingExposure = g.w.pal.exp; g.env = perf.tier === 'low' ? null : skyEnv(g.w); g.f = new Fleet(g.w.scene, m.cars, perf.tier, g.w.pal, g.env?.texture, m.time === 'rain'); g.w.shadows(perf.shadows); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < t.n; i++) { x0 = Math.min(x0, t.x[i]); x1 = Math.max(x1, t.x[i]); z0 = Math.min(z0, t.z[i]); z1 = Math.max(z1, t.z[i]); } g.box = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, h: z1 - z0 };
  sizeMap(); $('best').textContent = $('lastl').textContent = '-:--.---'; $('beatk').hidden = $('beat').hidden = !g.beat; $('beat').textContent = g.beat ? `${fmt(g.beat)}` : ''; for (const e of $('secs').children) e.className = ''; $('board').textContent = ''; for (const k in memo) delete memo[k]; g.rows = m.cars.map(() => { const li = el('li'), n = el('b', 'n'), i = el('i'), s = el('span'), q = el('small'); const y = el('u'); li.append(n, i, s, y, q); $('board').append(li); return { li, n, s, q, y, key: '' }; });
  for (const c of g.cars) g.f.pose(c.id, c, .016, cam3, true); g.f.end(.016, 500); intro(g, 0); g.w.follow(g.cars[0], cam3); R3.compile(g.w.scene, cam3); R3.render(g.w.scene, cam3); await wait(30); if (G !== g) return;
  g.ready = true; body.classList.toggle('practice', !!m.practice); $('tyres').hidden = !m.wm; rehearse(); setTimeout(() => G === g && booth.call(m.practice ? 'practice' : 'hello', { name: m.practice ? g.mine?.name : '', level: 1, then: m.practice ? 'practice' : '' }), 900); net.send({ t: 'loaded' }); $('loading').classList.add('off'); lastF = performance.now(); if (!looping) { looping = true; requestAnimationFrame(frame); }
}
function dropWorld(g) { if (!g?.w) return; g.env?.dispose(); g.f.wheels.dispose(); g.f.blob.dispose(); for (const i of g.f.items.values()) i.tag.material.map.dispose(); g.w.dispose(); R3.renderLists.dispose(); }
function endRace(keep) { const g = G; G = null; if (clock.paused) clock.resume(); booth.hush(); snd.quiet(); if (g?.show) showNet.end(); dropWorld(g); body.classList.remove('show'); $('results').hidden = true; body.classList.remove('intro-on'); if ($('pause').open) $('pause').close(); if (!keep && here) { shown = ''; screen('lobby'); if (room) renderLobby(); } }

// Where a remote car is right now, given where it was when it last reported.
function ahead(c, s, now, out) { const a = Math.max(0, Math.min(.25, (now - s.stamp) / 1000)), h = s.r * a / 2, cs = Math.cos(h), sn = Math.sin(h); out.x = s.x + (s.vx * cs + s.vz * sn) * a; out.z = s.z + (s.vz * cs - s.vx * sn) * a; out.yaw = s.yaw + s.r * a; return out; }
const A = {}, B = {}, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function snapshot(v) {
  const g = G; if (!g.ready) return; const now = g.show ? clock.now() : net.now(); let o = 6;
  for (let k = v.getUint8(5); k--; o += 27) {
    const c = g.byId.get(v.getUint8(o)); if (!c) continue; const s = c.spare || {}; s.stamp = v.getUint32(o + 1, true); s.x = v.getFloat32(o + 5, true); s.z = v.getFloat32(o + 9, true); s.yaw = v.getFloat32(o + 13, true); s.vx = v.getInt16(o + 17, true) / 100; s.vz = v.getInt16(o + 19, true) / 100; s.r = v.getInt16(o + 21, true) / 3000; s.steer = v.getInt8(o + 23) / 100; s.flags = v.getUint8(o + 24); s.i = v.getUint16(o + 25, true);
    if (c === g.mine) { const was = g.auto; g.auto = !!(s.flags & F_AUTO); if (g.auto && !was) { c.ex = c.ez = c.eyaw = 0; c.snap = null; } if (!g.auto) { c.spare = s; continue; } }
    if (c.snap) { ahead(c, c.snap, now, A); ahead(c, s, now, B); c.ex += A.x - B.x; c.ez += A.z - B.z; c.eyaw = wrap(c.eyaw + A.yaw - B.yaw); if (Math.hypot(c.ex, c.ez) > 14) c.ex = c.ez = c.eyaw = 0; }
    c.spare = c.snap; c.snap = s;
  }
}
function lapDone(m) {
  const g = G, who = g.byId.get(m.id)?.name; if (m.id === g.mine?.id) {
    g.last = m.ms; g.lapT = m.total; g.cut = false; put('lastl', fmt(m.ms)); $('lastl').className = m.ok ? '' : 'bad'; const pb = m.ok && (!g.best || m.ms < g.best); if (pb) { g.best = m.ms; put('best', fmt(m.ms)); } $('best').className = m.fl ? 'purple' : '';
    if (m.lap >= g.m.laps) { g.done = m.total; say('Finished', 4000); snd.tune(); snd.music('results'); } else { if (m.lap === g.m.laps - 1) snd.music('last'); if (m.lap === g.m.laps - 1 && !g.fin) { g.fin = true; booth.call('last', { name: who, level: 4, then: 'final' }); } say(m.lap === g.m.laps - 1 ? 'Last lap' : m.fl && m.lap > 1 ? 'Fastest lap' : pb && m.lap > 1 ? 'Best lap' : fmt(m.ms), 2200, m.fl && m.lap > 1 ? 'purple' : ''); snd.beep(880, .12, .2, 'triangle'); }
  } else if (m.lap >= g.m.laps && !g.first) say(`${who} wins`, 2600); else if (m.fl && m.lap > 1) say(`Fastest lap ${who} ${fmt(m.ms)}`, 2200, 'purple');
  if (m.fl && m.lap > 1 && m.lap < g.m.laps && (near(m.id))) booth.call('fastest', { name: who, level: 2 });
  if (m.lap >= g.m.laps && !g.first) { booth.call('win', { name: who, level: 5, then: 'win', chance: .7 }); } else if (m.lap >= g.m.laps && m.id === g.mine?.id && g.ord.findIndex(o => o[0] === me) < 3) booth.call('podium', { name: who, level: 4 });
  if (m.lap >= g.m.laps) g.first = true;
}
function sector(m) { const g = G; if (m.id !== g.watch) return; if (m.k === 0) for (const e of $('secs').children) { e.className = ''; } const e = $('secs').children[m.k]; e.className = ['yellow', 'green', 'purple'][m.c]; e.textContent = (m.ms / 1000).toFixed(2); clearTimeout(g.secT); if (m.k === 2) g.secT = setTimeout(() => { [...$('secs').children].forEach((e, i) => { e.className = ''; e.textContent = 'S' + (i + 1); }); }, 4000); }
let sayT; function say(s, ms, c = '') { $('msg').textContent = s; $('msg').className = 'on ' + c; clearTimeout(sayT); sayT = setTimeout(() => $('msg').classList.remove('on'), ms); }

function intro(g, k) { // straight down on the drawing, then swoop to the grid
  const b = g.box, f = Math.tan(cam3.fov * Math.PI / 360), y = Math.max(b.h / 2 / f, b.w / 2 / f / cam3.aspect) * 1.18 + 20; tP.set(b.x, y, b.z + 1); tL.set(b.x, 0, b.z); if (!k) { cam3.up.set(0, 0, -1); cam3.position.copy(tP); cam3.lookAt(tL); cam3.up.set(0, 1, 0); } g.w.scene.fog.near = 260 + (1 - k) * 4000; g.w.scene.fog.far = 1700 + (1 - k) * 6000;
}
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), pa = new THREE.Vector3();
function chase(g, c, dt, snap) {
  if (camMode === 3) { direct(g, c, dt, performance.now()); g.camYaw = null; return; }
  const s = Math.sin(c.yaw), k = Math.cos(c.yaw), u = Math.max(0, c.speed), m = camMode;
  if (m === 2) { tP.set(c.x - s * .62, c.y + 1.34, c.z - k * .62); tL.set(c.x + s * 14, c.y + .55, c.z + k * 14); camP.copy(tP); camL.copy(tL); }
  else { const back = (m ? 4.7 : 6.4) + u * .012, up = m ? 1.7 : 2.5; let a = g.camYaw ?? c.yaw; a += wrap(c.yaw - a) * (snap ? 1 : 1 - Math.exp(-dt * 7)); g.camYaw = a; const S = Math.sin(a), K = Math.cos(a); tP.set(c.x - S * back, c.y + up, c.z - K * back); g.camY = snap || g.camY == null ? tP.y : g.camY + (tP.y - g.camY) * (1 - Math.exp(-dt * 9)); tP.y = Math.max(g.camY, c.y + .9); tL.set(c.x + S * 7, c.y + 1, c.z + K * 7); camP.copy(tP); camL.copy(tL); }
  const v = 62 + Math.min(16, u * .2); if (Math.abs(cam3.fov - v) > .05) { cam3.fov += (v - cam3.fov) * (snap ? 1 : Math.min(1, dt * 4)); cam3.updateProjectionMatrix(); }
  if (c.flags & F_OFF && u > 6 && !matchMedia('(prefers-reduced-motion:reduce)').matches) camP.y += (Math.random() - .5) * .07;
  cam3.position.copy(camP); cam3.lookAt(camL);
}
let lastF = 0, looping = false;
function frame(ts) {
  const g = G; if (!g || !g.ready) { if (g) requestAnimationFrame(frame); else looping = false; return; } requestAnimationFrame(frame); if (clock.paused) { lastF = ts; return; }
  const raw = (ts - lastF) / 1000; if (raw <= 0) return; lastF = ts; const dt = Math.min(.1, raw), now = g.show ? clock.now() : net.now(), t = g.t, me_ = g.mine, live = g.goAt && now >= g.goAt; if (raw < .3) adapt(raw);
  const inp = poll(opt.gas), drive = me_ && !g.auto;
  if (tapped.has('KeyC')) nextCam(); if (tapped.has('KeyR')) putBack(); if (tapped.has('KeyH')) body.classList.toggle('nohud'); if (tapped.has('KeyE')) g.gearN = Math.min(8, g.gearN + 1); if (tapped.has('KeyQ')) g.gearN = Math.max(1, g.gearN - 1); if (tapped.has('KeyB')) callPit(); if (tapped.has('KeyT')) nextTyre(); tapped.clear();
  for (const c of g.cars) { if (c === me_ && drive) continue; const s = c.snap; if (s) { ahead(c, s, now, A); const k = Math.exp(-dt * 8); c.ex *= k; c.ez *= k; c.eyaw *= k; c.x = A.x + c.ex; c.z = A.z + c.ez; c.yaw = A.yaw + c.eyaw; c.vx = s.vx; c.vz = s.vz; c.r = s.r; c.steer = s.steer; c.flags = s.flags; c.i = s.i; c.speed = s.vx * Math.sin(c.yaw) + s.vz * Math.cos(c.yaw); locate(t, c); } }
  if (g.show) return showFrame(g, dt, now, ts);
  if (drive) {
    if (live) {
      g.acc = Math.min(g.acc + dt, .12); let i2 = { steer: inp.steer, throttle: inp.throttle, brake: inp.brake, boost: inp.boost };
      if (opt.man && !input.touch) { const u = me_.speed, lo = (g.gearN - 1) * 11, hi = g.gearN * 11.6; if (g.gearN < 8 && u > hi) i2.throttle = 0; else if (u < lo * .8) i2.throttle *= .4; }
      if (!me_.pit) assist(t, me_, i2, AIDS[opt.aid]);
      while (g.acc >= STEP) { g.acc -= STEP; const tow = towFrom(me_, g.cars); g.tow = tow; const was = me_.pit, auto = pitInput(t, me_, STEP); if (me_.pit === 2 && was < 2) net.send({ t: 'pitin', ty: me_.ty }); if (me_.served) { me_.served = false; net.send({ t: 'pitout', ty: me_.ty }); me_.pen = 0; g.f.tyre(me, me_.ty); snd.play('gun', .5, 1.2); } stepCar(t, me_, auto || i2, STEP, tow); if (auto) { g.pg = auto; } else g.pg = null; if (me_.hit > 2.5) { snd.thud(me_.hit); buzz(me_.hit); } for (const o of g.cars) if (o !== me_) { const k = touchCar(me_, o); if (k && k.v > 5.5 && now - (o.metAt || -9e9) > 1500) { o.metAt = now; net.send({ t: 'touch', id: o.id, v: k.v, f: k.f, along: k.along }); } const h = bump(me_, o, .5); if (h > 1.5) { snd.thud(h); buzz(h); } } if (advance(t, me_)) { g.lastTrace = g.lap; g.lap = []; g.lapAt = now; g.trace = []; } }
      if (!g.lapAt) g.lapAt = g.goAt; while (g.lap.length / 3 * 100 <= now - g.lapAt && g.lap.length < 7200) g.lap.push(Math.round(me_.x * 10), Math.round(me_.z * 10), Math.round(me_.yaw * 100)); if (now - (g.trT || 0) > 120) { g.trT = now; g.trace.push([me_.x, me_.z]); if (g.trace.length > 1400) g.trace.shift(); }
      g.gas = (g.pg || i2).throttle; g.brk = (g.pg || i2).brake; watchCars(g);
      const back = Math.sin(me_.yaw) * me_.cx + Math.cos(me_.yaw) * me_.cz < -.2; g.wrong = back || (Math.abs(me_.speed) < 2.5 && now - g.goAt > 4000) ? g.wrong + dt : 0; $('putback').hidden = !(g.wrong > 1.4 && !g.done); if (me_.pit) g.wrong = 0; if (back && g.wrong > .6 && now - (g.ww || 0) > 1500) { g.ww = now; say('Wrong way', 1600, 'bad'); }
    }
    if (now - g.sent > 1000 / SEND_HZ - 3) { g.sent = now; sendState(me_, now - g.acc * 1000); }
  } else if (g.auto && !g.done && live && !document.hidden && now - (g.askT || 0) > 600) { g.askT = now; g.acc = 0; net.send({ t: 'back' }); }
  const seat = me_ && !g.done; if (seat) g.watch = me_.id; const c = g.byId.get(g.watch) || g.cars[0]; body.classList.toggle('idle', !seat); if ($('watch').hidden !== !!seat) $('watch').hidden = !!seat;
  // draw between physics steps so motion stays smooth on any refresh rate
  const px = me_?.x, pz = me_?.z, py = me_?.yaw; if (drive && live) { me_.x += me_.vx * g.acc; me_.z += me_.vz * g.acc; me_.yaw += me_.r * g.acc; }
  const left = g.goAt ? g.goAt - now : 1e9, k = 1 - Math.max(0, Math.min(1, (left - 4300) / 2900));
  body.classList.toggle('intro-on', k <= .35);
  if (k <= 0) { intro(g, 0); g.w.scene.fog.near = 4000; g.w.scene.fog.far = 9000; } else if (k < 1) { cam3.fov = 62; cam3.updateProjectionMatrix(); intro(g, 0); pa.copy(cam3.position); qa.copy(cam3.quaternion); g.camYaw = null; chase(g, c, dt, true); qb.copy(cam3.quaternion); camP.copy(cam3.position); const e = k * k * (3 - 2 * k), e2 = e ** .55; cam3.position.lerpVectors(pa, camP, e2); cam3.position.y = pa.y + (camP.y - pa.y) * e2; cam3.quaternion.slerpQuaternions(qa, qb, e * e); const F = g.w.pal.fog; g.w.scene.fog.near = 4000 + (F[0] - 4000) * e; g.w.scene.fog.far = 9000 + (F[1] - 9000) * e; }
  else { g.w.scene.fog.near = g.w.pal.fog[0]; g.w.scene.fog.far = g.w.pal.fog[1]; chase(g, c, dt, g.lastWatch !== g.watch); g.lastWatch = g.watch; }
  for (const o of g.cars) g.f.pose(o.id, o, dt, cam3, o === c || camMode === 3); { const G3 = g.m.rec?.ghost; let q = null; if (G3 && opt.ghost && live && seat && g.lapAt) { const f = (now - g.lapAt) / 100, i = Math.floor(f) * 3, z = f % 1; if (i >= 0 && i + 5 < G3.length) { const gh = g.gc ||= newCar(0); gh.x = (G3[i] + (G3[i + 3] - G3[i]) * z) / 10; gh.z = (G3[i + 1] + (G3[i + 4] - G3[i + 1]) * z) / 10; gh.yaw = G3[i + 2] / 100 + wrap((G3[i + 5] - G3[i + 2]) / 100) * z; locate(t, gh, !g.gi); g.gi = 1; q = gh; } } if (q || g.f.gh) g.f.ghost(q); }
   g.f.end(dt, R3.domElement.height * .9); g.w.follow(c, cam3); g.w.time(ts / 1000);
  const st = !g.goAt || left > 4000 ? 0 : left > 0 ? Math.min(5, 1 + Math.floor((4000 - left) / 800)) : left > -1300 ? 9 : 10;
  if (st !== g.stage) { g.stage = st; g.w.lights(st === 10 ? 0 : st); const L = $('lights'); L.className = st > 0 && st < 10 ? (st === 9 ? 'on g' : 'on') : ''; [...L.children].forEach((e, i) => e.className = st < 9 && i < st ? 'r' : ''); if (st > 0 && st < 6) snd.play('light', .8); if (st === 9) { snd.play('green', .8); snd.music('race'); booth.call(g.m.practice ? 'green' : 'go', { level: 5 }); } }
  hear(g, c, inp, live, seat, dt); shoot(g, c, dt, k > .98 && camMode !== 3); if (drive) { me_.x = px; me_.z = pz; me_.yaw = py; }
  dash(g, c, inp, live, seat); if (ts - g.hud > 90) { g.hud = ts; hud(g, c, inp, now, live, seat); }
}
// What the current camera would hear.
function hear(g, c, inp, live, seat, dt) {
  if (!$('results').hidden) return; const kind = camMode === 3 ? (g.shot?.p ? 'tv' : g.shot?.kind === 'halo' ? 'halo' : 'close') : ['chase', 'close', 'halo'][camMode]; snd.camera(kind); const P = cam3.position, R = tL.set(1, 0, 0).applyQuaternion(cam3.quaternion), still = kind === 'tv', cvx = still ? 0 : c.vx, cvz = still ? 0 : c.vz;
  const L = g.cars.map(o => { const dx = o.x - P.x, dy = o.y - P.y, dz = o.z - P.z, d = Math.max(1, Math.hypot(dx, dy, dz)), own = o === c && !still, app = -((o.vx - cvx) * dx + (o.vz - cvz) * dz) / d, man = own && seat && opt.man && !input.touch, rev = !live && o === g.mine; return { id: o.id, me: own, u: o.speed, rpm: rev ? .1 + inp.throttle * (.62 + Math.random() * .03) : man ? Math.max(.08, Math.min(1, (c.speed - (g.gearN - 1) * 9) / 24)) : undefined, gear: man ? g.gearN : undefined, gas: o === g.mine && seat ? (live ? g.gas > .1 : inp.throttle > .1) : live ? !(o.flags & F_BRAKE) && o.pit !== 3 : false, vol: own ? .9 : Math.min(1, 9 / (d + 3)) * (still ? 1.5 : .85), pan: own ? 0 : Math.max(-.85, Math.min(.85, (dx * R.x + dz * R.z) / d)), dop: own ? 1 : Math.max(.72, Math.min(1.4, 343 / (343 - Math.max(-90, Math.min(90, app)) * .9))), dist: own ? 0 : d }; }).sort((a, b) => b.me - a.me || b.vol - a.vol).slice(0, 3);
  snd.engines(L, dt); const off = c.flags & F_OFF, ad = Math.abs(c.d), far = still ? .4 : 1, near = g.t.pit ? Math.min(c.i, g.t.n - c.i) * g.t.ds : 999;
  snd.world({ slide: (c.flags & (F_SLIDE | F_LOCK) && !off ? 1 : 0) * far, kerb: !off && ad > HALF - .9 && ad < HALF + 1 ? far : 0, dirt: off ? far : 0, u: c.speed, rain: g.w.wet ? 1 : 0, spray: g.w.wet ? far : 0, crowd: Math.max(0, 1 - near / 160) });
  if (c.pit === 3 && !g.gunned) { g.gunned = true; snd.play('gun', .8); setTimeout(() => G === g && snd.play('gun', .7, 1.12), 1150); } if (c.pit !== 3) g.gunned = false;
}
function sendState(c, stamp) { if (!net.open) return; const p = pkt; p.setUint8(0, 1); p.setUint32(1, Math.max(0, Math.round(stamp)), true);[c.x, c.z, c.yaw, c.vx, c.vz, c.r].forEach((v, i) => p.setFloat32(5 + i * 4, v, true)); p.setInt8(29, Math.round(c.steer * 100)); p.setUint8(30, c.flags); net.raw(p.buffer); }
const buzz = v => { if (input.touch) try { navigator.vibrate?.(Math.min(60, v * 5)); } catch {} };
function putBack() { const g = G; if (!g?.mine || g.auto || !g.goAt || net.now() < g.goAt || net.now() - (g.putT || 0) < 2500) return; g.putT = net.now(); recover(g.t, g.mine); g.wrong = 0; $('putback').hidden = true; g.camYaw = null; }
$('putback').onclick = putBack; const nextCam = () => { camMode = (camMode + 1) % 4; if (G) { G.camYaw = null; say(['Chase camera', 'Close camera', 'Driver camera', 'TV cameras'][camMode], 1100); } store.set('cam', camMode); }; $('cam').onclick = nextCam;
const step = d => { const g = G; if (!g) return; const i = g.cars.findIndex(c => c.id === g.watch); g.watch = g.cars[(i + d + g.cars.length) % g.cars.length].id; }; $('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
bindTouch($('steer'), document.querySelector('#stick b'), $('gas'), $('brake'), $('boostb'));

const memo = {}; const put = (id, v) => { if (memo[id] !== v) { memo[id] = v; $(id).textContent = v; } };
const HINTS = () => { const pad = navigator.getGamepads && [...navigator.getGamepads()].some(p => p?.connected); return input.touch ? [opt.gas ? 'Throttle is automatic. Drag on the left to steer.' : 'Hold Throttle when the lights go green.', 'Drag anywhere on the left half to steer.', 'Pit when the tyre blocks turn red.'] : pad ? ['Hold the right trigger when the lights go green.', 'Steer with the left stick.', 'Left trigger brakes.'] : [opt.gas ? 'Throttle is automatic.' : 'Hold the up arrow when the lights go green.', 'Steer with the left and right arrows.', 'Shift is boost. B calls a pit stop.']; };
const dial = new Dial($('dial')), tyres = new Tyres($('tyres'));
function dash(g, c, inp, live, seat) {
  const gr = snd.gear(c.speed), man = opt.man && !input.touch && seat, rpm = man ? Math.max(.08, Math.min(1, (c.speed - (g.gearN - 1) * 9) / 24)) : gr.rpm, idle = !live && seat;
  dial.draw({ u: c.speed, rpm: idle ? inp.throttle * (.7 + Math.random() * .08) + .1 : rpm, gear: c.speed < -.5 ? 'R' : idle || c.pit === 3 ? 'N' : man ? g.gearN : gr.n, gas: seat && live ? g.gas || 0 : seat ? inp.throttle : c.flags & F_BRAKE ? 0 : 1, brk: seat && live ? g.brk || 0 : c.flags & F_BRAKE ? 1 : 0, ers: seat ? c.ers : 1, boost: c.flags & F_BOOST, flash: rpm > .95 && gr.n < 8 && !idle });
}
function callPit() { const c = G?.mine; if (!c || G.auto || !G.goAt || G.done) return; if (c.pit >= 2) return; if (net.now() < G.goAt) return nextTyre(); c.box = !c.box; c.pit = 0; say(c.box ? `Pitting this lap for ${TYRES[c.next].name.toLowerCase()} tyres` : 'Stop cancelled', 1800); }
function nextTyre() { const c = G?.mine; if (!c || G.auto || G.done || !G.m.wm) return; c.next = (c.next + 1) % 3; if (!G.goAt || net.now() < G.goAt) { fit(c, c.next); G.f.tyre(me, c.next); setTyre(c.next); } G.pk = ''; }
$('pitbtn').onclick = e => { e.target.closest('i') ? nextTyre() : callPit(); };
function pitPanel(g, seat) {
  const c = g.mine, b = $('pitbtn'); b.hidden = !seat || !g.m.wm; if (!seat || !c) return; if (g.m.wm) tyres.draw(c.wt, c.temp, TYRES[c.ty]); const pre = !g.goAt || net.now() < g.goAt, n = TYRES[c.next];
  const txt = pre ? 'Start on' : c.pit === 3 ? `Stopped ${Math.max(0, c.hold).toFixed(1)}` : c.pit >= 2 ? 'Pit lane' : c.box ? 'Pit this lap' : 'Pit for', key = txt + c.next + (c.w > .75); if (key === g.pk) return; g.pk = key; b.textContent = ''; b.className = c.box || c.pit ? 'on' : c.w > .75 ? 'warn' : ''; const i = el('i', '', n.name); i.style.setProperty('--t', n.color); b.append(el('span', '', txt), i); if (!input.touch) b.append(el('kbd', '', pre ? 'T' : 'B'));
}
function hud(g, c, inp, now, live, seat) {
  const ord = g.ord.length ? g.ord : g.cars.map(k => [k.id, 0, k.prog, 0]), i = ord.findIndex(o => o[0] === c.id), row = ord[i];
  pitPanel(g, seat);
  put('lap', g.m.practice ? `Practice, lap ${(row?.[1] || 0) + 1}` : `Lap ${Math.min(g.m.laps, (row?.[1] || 0) + 1)} of ${g.m.laps}`); put('now', g.done ? fmt(g.done) : live ? fmt(now - g.goAt - (seat ? g.lapT : 0)) : '0:00.000'); $('now').className = g.cut ? 'bad' : ''; if (!seat) put('who', `${g.done ? 'Watching' : 'Spectating'} ${c.name}`);
  const lead = ord[0], small = innerHeight < 480 || innerWidth < innerHeight, lo = small ? Math.max(0, Math.min(i - 2, ord.length - 5)) : 0, hi = small ? lo + 5 : 99;
  ord.forEach((o, k) => { const r = g.rows[k], p = g.byId.get(o[0]); if (!r || !p) return; const pen = o[4] ? ` +${o[4]}s` : '', gap = g.m.practice ? (o[7] ? fmt(o[7]) : 'No time') : (p.flags & F_PIT ? 'Pit' : o[3] ? 'Finished' : k ? '+' + (Math.max(0, lead[2] - o[2]) / Math.max(28, p.speed)).toFixed(1) : 'Leader') + pen, show = k >= lo && k < hi, ty = TYRES[p === g.mine ? p.ty : o[5] ?? 1], key = o[0] + gap + show + ty.k; if (r.key === key) return; r.key = key; r.n.textContent = k + 1; r.s.textContent = p.name; r.q.textContent = gap; r.q.className = pen ? 'pen' : ''; r.y.textContent = g.m.wm ? ty.k : ''; r.y.style.setProperty('--t', ty.color); r.li.style.setProperty('--c', COLORS[p.color]); r.li.className = p.id === g.mine?.id ? 'me' : ''; r.li.hidden = !show; });
  if (g.closeAt && !g.done && seat) { const s = Math.ceil((g.closeAt - now) / 1000); if (s >= 0 && s !== g.cs && (s % 10 === 0 || s <= 5)) { g.cs = s; say(`Race closes in ${s}`, 900); } }
  let h = ''; if (seat && store.get('taught', 0) < 2) { const H = g.hints ||= HINTS(), since = now - g.goAt; h = !g.goAt || since < 2500 ? (g.goAt && since > -5000 ? H[0] : '') : since < 7500 ? H[1] : since < 13000 ? H[2] : ''; if (since > 13500 && !g.taught) { g.taught = true; store.set('taught', store.get('taught', 0) + 1); } } if (memo.hint2 !== h) { if (h) $('hint2').textContent = h; memo.hint2 = h; $('hint2').classList.toggle('on', !!h); }
  drawMap(g, c);
}
let mapBg = null, mk = null; function sizeMap() { const g = G; if (!g?.t) return; const cv = $('map'), d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect(), w = Math.max(80, r.width) * d; cv.width = cv.height = w; mapBg = document.createElement('canvas'); mapBg.width = mapBg.height = w; const q = mapBg.getContext('2d'), b = g.box, k = (w - 34 * d) / Math.max(b.w, b.h); mk = { k, x: w / 2 - b.x * k, y: w / 2 - b.z * k, d }; const path = () => { q.beginPath(); for (let i = 0; i < g.t.n; i += 2) q.lineTo(g.t.x[i] * k + mk.x, g.t.z[i] * k + mk.y); q.closePath(); }; q.lineJoin = 'round'; q.strokeStyle = '#ffffff'; q.lineWidth = 3 * d; path(); q.stroke(); }
function drawMap(g, c) { const cv = $('map'), q = cv.getContext('2d'); q.clearRect(0, 0, cv.width, cv.height); q.drawImage(mapBg, 0, 0); const dot = (o, r) => { q.beginPath(); q.arc(o.x * mk.k + mk.x, o.z * mk.k + mk.y, r * mk.d, 0, 7); q.fillStyle = COLORS[o.color]; q.fill(); q.lineWidth = 1.5 * mk.d; q.strokeStyle = o === c ? '#fff' : '#23252c'; q.stroke(); }; for (const o of g.cars) if (o !== c) dot(o, 4); dot(c, 6.5); }
let lastRes = null, tab = 'class';
function showResults(m) {
  const g = G; lastRes = m; snd.quiet(); snd.music('results'); if ($('pause').open) $('pause').close(); const i = m.rows.findIndex(r => r.id === me), first = m.rows[0], mine = m.rows[i]; $('winner').textContent = i === 0 ? 'You win' : i > 0 ? `You finished P${i + 1}` : `${first.name} wins`;
  const bl = m.rows.filter(r => r.best).sort((a, b) => a.best - b.best)[0]; $('rsub').textContent = [`${g.m.name}, ${g.m.laps} lap${g.m.laps > 1 ? 's' : ''}`, bl && `Fastest lap ${fmt(bl.best)} by ${bl.id === me ? 'you' : bl.name}`].filter(Boolean).join('. ');
  tab = 'class'; if (mode === 'tour') scoreTour(m); $('tabs').lastElementChild.hidden = mode !== 'tour'; footer(); renderTab(); $('results').hidden = false; $('putback').hidden = true; g.done ||= 1; $('share').hidden = !tracks.get(g.m.wall);
}
for (const b of $('tabs').children) b.onclick = () => { tab = b.dataset.t; renderTab(); };
function renderTab() {
  if (tab === 'tour') return tourTable();
  const m = lastRes, box = $('rbody'); box.textContent = ''; for (const b of $('tabs').children) b.setAttribute('aria-checked', b.dataset.t === tab); const fl = Math.min(...m.rows.filter(r => r.best).map(r => r.best)), base = m.rows[0].total, trap = Math.max(...m.rows.map(r => r.top || 0));
  const name = r => { const t = el('td', 'who'), i = el('i'); i.style.setProperty('--c', COLORS[r.color]); t.append(i, el('b', '', r.name)); return t; }, used = r => { const t = el('td', 'used'); for (const u of r.used || []) { const x = el('u', '', TYRES[u].k); x.style.setProperty('--t', TYRES[u].color); t.append(x); } return t; }, T = el('table', tab), H = el('tr'), th = (...a) => a.forEach(x => H.append(el('th', '', x)));
  if (tab === 'class') { th('', 'Driver', 'Time', 'Penalty', 'Best lap', 'Tyres', 'Top speed', 'Started'); T.append(H); m.rows.forEach(r => { const tr = el('tr', r.id === me ? 'me' : ''), up = r.slot - r.pos, s = el('td', up > 0 ? 'up' : up < 0 ? 'dn' : '', `P${r.slot}${up ? ` ${up > 0 ? '▲' : '▼'}${Math.abs(up)}` : ''}`); tr.append(el('td', 'n', r.pos), name(r), el('td', '', r.total ? (r.pos === 1 ? fmt(r.total) : `+${((r.total - base) / 1000).toFixed(3)}`) : `Lap ${r.lap + 1}, not finished`), el('td', r.pen ? 'pn' : '', r.pen ? `+${r.pen}s` : ''), el('td', r.best === fl ? 'purple' : '', r.best ? fmt(r.best) : ''), used(r), el('td', r.top === trap ? 'purple' : '', r.top ? `${r.top} km/h` : ''), s); T.append(tr); }); }
  else if (tab === 'laps') { th('Driver'); const n = Math.max(1, ...m.rows.map(r => r.laps?.length || 0)); for (let k = 0; k < n; k++) th(`Lap ${k + 1}`); T.append(H); for (const r of m.rows) { const tr = el('tr', r.id === me ? 'me' : ''); tr.append(name(r)); for (let k = 0; k < n; k++) { const v = r.laps?.[k]; tr.append(el('td', !v ? '' : v < 0 ? 'bad' : v === fl ? 'purple' : v === r.best ? 'green' : '', v ? fmt(Math.abs(v)) : '')); } T.append(tr); } }
  else { const n = m.rows.length, L = Math.max(1, ...m.rows.map(r => r.hist?.length || 0)), W = 900, Hh = 46 * n + 30, X = k => 60 + k / L * (W - 240), Y = p => 28 + (p - 1) * 46, N = 'http://www.w3.org/2000/svg', S = (t, a, x) => { const e = document.createElementNS(N, t); for (const k in a) e.setAttribute(k, a[k]); if (x !== undefined) e.textContent = x; return e; }, v = S('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'chart' });
    for (let k = 0; k <= L; k++) v.append(S('line', { x1: X(k), x2: X(k), y1: 10, y2: Hh - 26, class: 'gl' }), S('text', { x: X(k), y: Hh - 4, 'text-anchor': 'middle', class: 'ax' }, k ? (L < 12 || k % 2 === 0 ? `Lap ${k}` : '') : 'Grid'));
    for (const r of [...m.rows].reverse()) { const p = [r.slot, ...(r.hist || [])], c = COLORS[r.color]; v.append(S('polyline', { points: p.map((q, k) => `${X(k)},${Y(q)}`).join(' '), stroke: c, class: r.id === me ? 'mine' : '' })); p.forEach((q, k) => v.append(S('circle', { cx: X(k), cy: Y(q), r: r.id === me ? 7 : 5, fill: c }))); v.append(S('text', { x: 44, y: Y(r.slot) + 6, 'text-anchor': 'end' }, r.slot), S('text', { x: X(p.length - 1) + 16, y: Y(p[p.length - 1]) + 6, class: r.id === me ? 'mt' : '' }, r.name)); } box.append(v); return; }
  box.append(T);
}
let shape = 0; const card = () => { const w = tracks.get(G?.m.wall), r = lastRes?.rows.find(r => r.id === me); for (const b of $('shape').children) b.setAttribute('aria-checked', +b.dataset.s === shape); if (!w) return; shareCard($('card'), trackOf(w), { name: w.name, head: r ? `P${r.pos} of ${lastRes.rows.length}` : `${lastRes.rows[0].name} wins`, lines: [r?.best && `Best lap ${fmt(r.best)}`, `${(w.len / 1000).toFixed(2)} km, ${w.corners} corners`, w.by ? `Drawn by ${w.by}` : ''].filter(Boolean) }, !!shape); };
$('share').onclick = () => { card(); $('sharebox').showModal(); }; $('shareclose').onclick = () => $('sharebox').close(); for (const b of $('shape').children) b.onclick = () => { shape = +b.dataset.s; card(); };
$('saveimg').onclick = () => $('card').toBlob(b => { const f = new File([b], 'chalk-gp.png', { type: 'image/png' }); if (input.touch && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(() => {}); const a = el('a'); a.href = URL.createObjectURL(b); a.download = 'chalk-gp.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
$('copylink').onclick = async () => { const w = tracks.get(G?.m.wall), r = lastRes?.rows.find(r => r.id === me); if (!w) return; const u = toLink(linkBase + (linkBase.endsWith('/') ? '' : '/'), w, r?.best ? { name: r.name, ms: r.best } : w.rec); try { await navigator.clipboard.writeText(u); } catch { const t = el('textarea'); t.value = u; $('sharebox').append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); if (!ok) return toast('The browser blocked copying.'); } toast('Link copied. Send it to anyone who can open this site.'); };

addEventListener('keydown', e => { if (e.target.matches?.('input')) return; if (body.dataset.screen === 'race' && (e.key === 'Escape' || e.code === 'KeyP') && !document.querySelector('dialog[open]')) { e.preventDefault(); openPause(); } if (e.code === 'KeyM' && joined) { opt.snd = !opt.snd; $('o-snd').checked = opt.snd; applyOpts(); toast(opt.snd ? 'Sound on' : 'Sound off'); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (alone() && G && !G.show && G.ready && $('results').hidden && !$('pause').open) openPause(); snd.quiet(); snd.sleep(true); } else { lastF = performance.now(); if (!clock.paused) snd.sleep(false); if (joined && !online.open && online.ws?.readyState > 1) online.connect(online.hello); } });

/* ---------- main menu and solo modes ---------- */
function LEVEL() { return store.get('level', 'quick'); }
const RULES0 = () => ({ laps: 3, grid: 8, time: 'day', ...store.get('rules', {}), pace: LEVEL() });
const TOUR = [['p1', 'day'], ['p2', 'sunset'], ['p4', 'rain'], ['p3', 'day'], ['p6', 'sunset'], ['p5', 'dusk']], TEAM = ['Okafor', 'Lindqvist', 'Tanaka', 'Haddad', 'Pires', 'Novak', 'Duval'], PTS = [10, 8, 6, 5, 4, 3, 2, 1];
const recsFor = list => { const o = {}; for (const id of [...PRESETS.map(p => p.id), ...list.map(c => c.id)]) { const v = store.get('rec.' + id, null); if (v) o[id] = v; } return o; };
function beginSolo(m, more = {}) { mode = m; if (joined) leaveOnline(); net = solo; endRace(true); rehearse(); body.classList.remove('show'); const list = mineList(); solo.begin({ name: myName(), color: store.get('color', null) ?? 0 }, { extra: list, recs: recsFor(list), rules: RULES0(), ...more }); }
function home() { mode = 'menu'; solo.end(); here = ''; room = null; clearCards(); if (G && !G.show) endRace(true); if (joined) leaveOnline(); net = solo; $('results').hidden = true; screen('home'); toggles(); const T = store.get('tour', null); $('tourline').textContent = T?.i ? `Race ${T.i + 1} of 6 is next` : 'Six circuits, points for every finish'; startShow(true); }
const picker = m => { beginSolo(m, m === 'prac' ? { rules: { ...RULES0(), grid: 0, ...store.get('rulesP', {}), kind: 'practice', pace: LEVEL() } } : m === 'time' ? { rules: { ...RULES0(), laps: 5, ...store.get('rulesT', {}), grid: 0, wear: 'off', pens: false, pace: LEVEL() } } : {}); $('solobox').append($('rules')); shown = ''; screen('lobby'); renderSoon(); };
const renderSoon = () => setTimeout(() => room && renderLobby(), 0);
$('m-prac').onclick = () => picker('prac'); $('name0').value = store.get('name', ''); $('name0').onchange = () => { const n = $('name0').value.trim(); store.set('name', n); $('name').value = n; rehearse(); }; $('name0').onkeydown = e => { if (e.key === 'Enter') $('name0').blur(); };
$('m-quick').onclick = () => picker('quick'); $('m-time').onclick = () => picker('time'); $('m-friends').onclick = () => goOnline(); $('m-draw').onclick = () => { beginSolo('draw'); setTimeout(openDraw, 0); };
$('lobbyback').onclick = () => { if (alone()) home(); else net.send({ t: 'exit' }); }; $('tomenu').onclick = () => { if (alone()) home(); else { leaveOnline(); home(); } };
function raceMine(c, rec) {   // keep the drawing, then race it
  const list = mineList(), id = 'm' + Date.now().toString(36); list.unshift({ id, desc: 'Your circuit', ...c }); while (list.length > 12) store.del('rec.' + list.pop().id); store.set('mine', list); if (rec) store.set('rec.' + id, { ...rec, color: 7 }); beginSolo('draw'); setTimeout(() => { net.send({ t: 'vote', id }); net.send({ t: 'start' }); }, 0);
}
$('forget').onclick = () => { const id = my()?.vote || mineList()[0]?.id; store.set('mine', mineList().filter(c => c.id !== id)); store.del('rec.' + id); picker(mode); };
$('m-tour').onclick = () => { const T = store.get('tour', null); if (!T || T.i >= 6) store.set('tour', { i: 0, pts: {} }); tourRace(); };
function tourRace() { const T = store.get('tour', { i: 0, pts: {} }), [id, time] = TOUR[T.i]; beginSolo('tour', { roster: TEAM, rules: { laps: 3, grid: 8, time, pace: LEVEL() } }); setTimeout(() => { net.send({ t: 'vote', id }); net.send({ t: 'start' }); }, 0); }
function scoreTour(m) { const T = store.get('tour', { i: 0, pts: {} }); if (G.scored) return; G.scored = true; for (const x of m.rows) { const k = x.id === me ? '*' : x.name; T.pts[k] = (T.pts[k] || 0) + (PTS[x.pos - 1] || 0); } T.i++; T.last = Object.fromEntries(m.rows.map(x => [x.id === me ? '*' : x.name, PTS[x.pos - 1] || 0])); store.set('tour', T); G.tour = T; if (T.i >= 6) { const top = Object.entries(T.pts).sort((a, b) => b[1] - a[1])[0][0]; $('winner').textContent = top === '*' ? 'You win the tour' : `${top} wins the tour`; tab = 'tour'; } }
function tourTable() { const T = G.tour, box = $('rbody'), t = el('table', 'class'), h = el('tr'); box.textContent = ''; for (const b of $('tabs').children) b.setAttribute('aria-checked', b.dataset.t === 'tour'); for (const x of ['', 'Driver', 'This race', 'Points']) h.append(el('th', '', x)); t.append(h); Object.entries(T.pts).sort((a, b) => b[1] - a[1]).forEach(([k, p], i) => { const tr = el('tr', k === '*' ? 'me' : ''), d = el('td', 'who'); d.append(el('b', '', k === '*' ? myName() : k)); tr.append(el('td', 'n', i + 1), d, el('td', '', `+${T.last[k] || 0}`), el('td', '', p)); t.append(tr); }); box.append(t); }
function footer() { const t = mode === 'tour' && G?.tour; $('nextrace').hidden = !t; $('nextrace').textContent = t && t.i >= 6 ? 'New tour' : 'Next race'; $('rematch').classList.toggle('go', !t); if (mode === 'tour') { $('rematch').hidden = $('tolobby').hidden = true; } $('tomenu').textContent = alone() ? 'Main menu' : 'Leave'; $('rwait').textContent = alone() ? (t && t.i < 6 ? `Race ${t.i} of 6 done` : '') : $('rwait').textContent; }
$('nextrace').onclick = () => { if (G.tour.i >= 6) store.set('tour', { i: 0, pts: {} }); tourRace(); };
function toggles() { const T = [['t-gas', 'gas', 'Auto throttle'], ['t-snd', 'snd', 'Sound'], ['t-mus', 'mus', 'Music']]; for (const [id, k, n] of T) { $(id).textContent = `${n}: ${opt[k] ? 'on' : 'off'}`; $(id).setAttribute('aria-pressed', opt[k]); $('o-' + k).checked = opt[k]; } for (const b of $('level').children) b.setAttribute('aria-checked', b.dataset.v === LEVEL()); }
for (const k of ['gas', 'snd', 'mus']) $('t-' + k).onclick = () => { opt[k] = !opt[k]; applyOpts(); }; for (const b of $('level').children) b.onclick = () => { store.set('level', b.dataset.v); toggles(); }; $('t-more').onclick = openOpts;
if (dare) { const d = dare; $('m-dare').hidden = false; $('m-draw').classList.remove('go'); $('m-dare').children[0].textContent = `Race ${d.name}`; $('m-dare').children[1].textContent = d.rec ? `${d.rec.name} set ${fmt(d.rec.ms)}. Your turn.` : 'Someone sent you this circuit.'; $('m-dare').onclick = () => { history.replaceState(null, '', location.pathname + location.hash); $('m-dare').hidden = true; $('m-draw').classList.add('go'); raceMine({ name: d.name.slice(0, 18), env: ENVS.includes(d.env) ? d.env : 'country', pts: d.pts, flip: d.flip, start: d.start, desc: 'From a challenge' }, d.rec); }; }

/* ---------- the race running behind the menu ---------- */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; const showNet = new Solo(m => showMsg(m));
function startShow() { if (calm || G?.show) return; endRace(true); const p = PRESETS[Math.random() * PRESETS.length | 0]; showNet.begin({ name: '', color: 9 }, { watch: true, rules: { laps: 10, grid: 8, pace: 'quick', time: ['rain', 'rain', 'sunset', 'day'][Math.random() * 4 | 0] } }); setTimeout(() => { showNet.send({ t: 'vote', id: p.id }); showNet.send({ t: 'start' }); }, 30); }
function showMsg(m) { if (m.t === 'race') startShowRace(m); else if (G?.show) { if (m.t === 'go') G.goAt = m.at; else if (m.t === 'snap') snapshot(m.v); else if (m.t === 'ord') G.ord = m.o; else if (m.t === 'results') showNet.send({ t: 'restart' }); } }
async function startShowRace(m) {
  if (G && !G.show) return; if (G?.show) { const w = G; G = null; dropWorld(w); } const g = G = { m, show: true, cars: [], byId: new Map(), mine: null, goAt: 0, ord: [], ready: false }; try { await document.fonts.load("700 40px 'Barlow Condensed'"); } catch {} await wait(60); if (G !== g) return;
  const t = g.t = hydrate(m.track); m.showLine = false; setupRenderer(); for (const c of m.cars) { const k = newCar(c.id); Object.assign(k, { name: c.name, color: c.color, bot: true, ex: 0, ez: 0, eyaw: 0, snap: null }); placeOnGrid(t, k, c.slot); g.cars.push(k); g.byId.set(c.id, k); }
  const tier = perf.tier === 'high' ? 'mid' : perf.tier; g.w = buildWorld(t, m, tier, perf.tier === 'high' || (perf.tier === 'mid' && !input.touch)); R3.toneMappingExposure = g.w.pal.exp; g.env = tier === 'low' ? null : skyEnv(g.w); g.f = new Fleet(g.w.scene, m.cars, tier, g.w.pal, g.env?.texture, m.time === 'rain'); for (const i of g.f.items.values()) i.tag.material.opacity = 0; g.cam = null; g.ready = true; showNet.send({ t: 'loaded' }); body.classList.add('show'); lastF = performance.now(); if (!looping) { looping = true; requestAnimationFrame(frame); }
}
// Trackside television: pick a spot ahead of the leader, follow the pack past, cut to the next.
function showFrame(g, dt, now, ts) {
  const s = body.dataset.screen; if (s !== 'home' && s !== 'hall') return; const t = g.t, lead = g.byId.get(g.ord[1]?.[0] ?? g.cars[0].id) || g.cars[0], n = t.n; let c = g.cam;
  direct(g, lead, dt, ts); if (g.shot.kind === 'halo') g.shot.at -= 9e3;
  if (innerWidth > 900) cam3.setViewOffset(innerWidth, innerHeight, -innerWidth * .17, 0, innerWidth, innerHeight); else cam3.clearViewOffset();
  g.w.scene.fog.near = g.w.pal.fog[0]; g.w.scene.fog.far = g.w.pal.fog[1]; for (const o of g.cars) { g.f.pose(o.id, o, dt, cam3, true); } g.f.end(dt, R3.domElement.height * .9); g.w.follow(lead, cam3); g.w.time(ts / 1000); shoot(g, lead, dt, false); cam3.clearViewOffset();
}
{ const q = new URLSearchParams(location.search).get('r'); if (q) { history.replaceState(null, '', location.pathname + location.hash); goOnline(q); } else home(); }

if (location.hash === '#debug') window.__dbg = { setCam: k => { camMode = k; if (G) G.camYaw = null; }, board, booth, opt, assist, AIDS, get G() { return G; }, perf, get R3() { return R3; }, cam3, input, snd, showResults, clock, get mode() { return mode; }, get net() { return net; } };
