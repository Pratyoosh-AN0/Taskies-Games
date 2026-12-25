// The front desk. Knows every connected device, shows people on the same network to
// each other, passes challenges along and opens and closes rooms.
//
// An adapter calls startHub(options), then join(connection, group) per device, where a
// connection is { send(stringOrBytes), close(), open, queued } and `group` is a string
// that is equal for devices on the same network.
import { createRoom, clean, now } from './room.js';

const sessions = new Set(), rooms = new Map(), dirty = new Set();
let opt = { urls: () => [], main: true, life: 0 }, nextId = 1;
const inst = Math.random().toString(36).slice(2, 10);
const tell = (s, o) => { if (s.ws.open) s.ws.send(JSON.stringify(o)); };
const byToken = t => { for (const s of sessions) if (s.token === t) return s; };
const byId = id => { for (const s of sessions) if (s.id === id) return s; };

export function startHub(o) {
  opt = { ...opt, ...o };
  setInterval(() => { for (const r of rooms.values()) r.tick(); }, 4);
  setInterval(() => { if (dirty.size) publish(); dirty.clear(); }, 400);
  setInterval(() => {
    // Clients ping every second; anyone silent for 25 s is gone.
    for (const s of [...sessions]) if (now() - s.seen > 25000) s.ws.close();
    for (const r of [...rooms.values()]) if (!r.main && r.idle > 20000) { r.close(); rooms.delete(r.code); dirty.add(r.group); }
  }, 5000);
}

function openRoom(group, name, main = false, by = null) {
  if (rooms.size >= 300) return null;
  let code; do code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join(''); while (rooms.has(code));
  const r = createRoom({ code, name, group, main }, { urls: opt.urls, onChange: () => dirty.add(group), onKick: token => { const s = byToken(token); if (s) toHall(s, 'You were removed from the room.'); } });
  r.by = by; r.near = by?.near || ''; rooms.set(code, r); return r;
}
const mainRoom = group => { for (const r of rooms.values()) if (r.main && r.group === group) return r; return openRoom(group, 'Main room', true); };

function put(s, r) {
  if (s.room === r) return true;
  const was = s.room; if (r.full() && !r.holds(s.token)) return false;
  if (was) { s.room = null; was.leave(s, true); }
  drop(s); s.room = r; if (!r.enter(s)) { s.room = null; return false; } dirty.add(s.group); return true;
}
function toHall(s, msg) { const r = s.room; s.room = null; if (r) r.leave(s, true); tell(s, { t: 'hallway', msg }); hallFor(s); dirty.add(s.group); }
// Forget any challenge this person sent or received.
function drop(s) { for (const q of sessions) if (q.asked?.has(s.id)) { q.asked.delete(s.id); tell(q, { t: 'unask', id: s.id }); } }

const status = s => !s.room ? 'free' : s.room.phase === 'lobby' ? 'room' : 'racing';
function view(group, near) {
  const listed = r => r.group === group || (near && r.near === near && r.by?.visible);
  return { people: [...sessions].filter(s => s.group === group && s.visible).slice(0, 80).map(s => ({ id: s.id, name: s.name, color: s.color, state: status(s), room: s.room?.code || '' })),
    rooms: [...rooms.values()].filter(r => listed(r) && r.count).sort((a, b) => (b.group === group) - (a.group === group)).slice(0, 40).map(r => ({ code: r.code, name: r.name, n: r.count, phase: r.phase, full: r.full(), near: r.group !== group })) };
}
const hallMsg = (s, v) => ({ t: 'hall', me: s.id, visible: s.visible, people: v.people, rooms: v.rooms });
const hallFor = s => tell(s, hallMsg(s, view(s.group, s.near)));
function publish() { const made = new Map(), towns = new Set([...sessions].filter(s => dirty.has(s.group)).map(s => s.near).filter(Boolean)); for (const s of sessions) if ((dirty.has(s.group) || towns.has(s.near)) && status(s) !== 'racing') { const k = s.group + '|' + s.near; if (!made.has(k)) made.set(k, view(s.group, s.near)); tell(s, hallMsg(s, made.get(k))); } }

// `near` is a looser match than `group`: people there see your open rooms, not your name in the list.
export function join(ws, group, near = '') {
  let me = null; const born = { seen: now() };
  const timer = setTimeout(() => { if (!me) ws.close(); }, 30000);
  return {
    message(data, bin) {
      (me || born).seen = now();
      if (bin) { me?.room?.state(me, data); return; }
      let m; try { m = JSON.parse(data); } catch { return; }
      if (!m || typeof m !== 'object') return;
      if (m.t === 'ping') return ws.send(JSON.stringify({ t: 'pong', c: m.c, s: me?.room ? me.room.now() : now() }));
      if (m.t === 'probe') return ws.send(JSON.stringify({ t: 'inst', inst }));
      if (m.t === 'hello') { if (!me) me = hello(m); return; }
      if (me && sessions.has(me)) try { handle(me, m); } catch (e) { console.error('Ignored a bad message:', e.message); }
    },
    close() { clearTimeout(timer); if (!me || !sessions.delete(me)) return; const r = me.room; me.room = null; drop(me); if (r) r.leave(me, false); dirty.add(me.group); },
  };
  function hello(m) {
    const token = clean(m.token, 60) || String(Math.random()), old = byToken(token);
    const s = { id: nextId++, token, group, near, ws, name: clean(m.name, 12) || 'Racer', color: Number.isInteger(m.color) ? m.color : nextId % 10, room: null, player: null, visible: m.visible !== false, seen: now(), asked: new Map(), mute: new Map() };
    if (old) { sessions.delete(old); drop(old); if (!m.swap) tell(old, { t: 'replaced' }); const r = old.room; old.room = null; if (r && !m.resume) r.leave(old, false); old.player = null; old.ws.close(); }
    sessions.add(s); tell(s, { t: 'hi', id: s.id, inst, life: opt.life }); dirty.add(group);
    // Back after a dropout? Same seat. Came by link or QR? That room. Otherwise the host's main room, or the hall.
    const want = String(m.room || '').toUpperCase(), seat = [...rooms.values()].find(r => r.holds(token)), r = seat || rooms.get(want) || (opt.main && mainRoom(group));
    if (seat && m.resume === seat.code) { s.room = seat; seat.resume(s, m.race); hallFor(s); return s; }
    if (r && put(s, r)) return s;
    if (r) tell(s, { t: 'full' }); hallFor(s); tell(s, { t: 'hallway', miss: !r && !!want, msg: r ? 'That room is full. Open another one.' : want ? 'That room has closed.' : '' }); return s;
  }
}

function handle(s, m) {
  switch (m.t) {
    case 'me': if (m.name) s.name = clean(m.name, 12) || s.name; if (Number.isInteger(m.color)) s.color = m.color; dirty.add(s.group); break;   // the room hears about it too
    case 'visible': s.visible = !!m.on; dirty.add(s.group); return hallFor(s);
    case 'open': { const r = openRoom(s.group, `${s.name}'s room`, false, s); if (r) put(s, r); return; }
    case 'enter': { const r = rooms.get(String(m.code || '').toUpperCase().trim()); if (!r) return tell(s, { t: 'toast', msg: 'No room with that code.' }); if (!put(s, r)) tell(s, { t: 'toast', msg: 'That room is full.' }); return; }
    case 'exit': return s.room ? toHall(s, '') : undefined;
    case 'challenge': {
      const q = byId(m.id); if (!q || q === s || q.group !== s.group || !q.visible) return tell(s, { t: 'toast', msg: 'They have left.' });
      if (status(q) === 'racing') return tell(s, { t: 'toast', msg: `${q.name} is racing. Try again after.` });
      if (status(s) === 'racing' || (s.room && s.room === q.room)) return;
      if ((q.mute.get(s.token) || 0) > now() || q.asked.size >= 5) return tell(s, { t: 'toast', msg: `${q.name} is not taking challenges right now.` });
      if (q.asked.has(s.id) || now() - (s.lastAsk || -9e9) < 800) return; s.lastAsk = now();
      const at = now(); q.asked.set(s.id, at); tell(q, { t: 'challenged', id: s.id, name: s.name, color: s.color, room: s.room && !s.room.main ? s.room.name : '' }); tell(s, { t: 'toast', msg: `Challenge sent to ${q.name}.` });
      setTimeout(() => { if (q.asked.get(s.id) === at) { q.asked.delete(s.id); tell(q, { t: 'unask', id: s.id }); tell(s, { t: 'toast', msg: `${q.name} did not answer.` }); } }, 25000); return;
    }
    case 'answer': {
      if (!s.asked.delete(m.id)) return; const q = byId(m.id); if (!q) return tell(s, { t: 'toast', msg: 'They have left.' });
      if (!m.yes) { s.mute.set(q.token, now() + 60000); return tell(q, { t: 'toast', msg: `${s.name} said not now.` }); }
      if (status(q) === 'racing') return tell(s, { t: 'toast', msg: `${q.name} already started a race.` });
      // Join the challenger where they are, or open a fresh head-to-head with no bots.
      let r = q.room && !q.room.main && !q.room.full() ? q.room : null;
      if (!r) { r = openRoom(q.group, `${q.name} vs ${s.name}`); if (!r) return; r.invite(); put(q, r); }
      put(s, r); return;
    }
  }
  s.room?.message(s, m);
}
