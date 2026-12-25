// The commentary booth. Stock lines are pre-recorded; lines with a player's name are spoken by a
// small voice model running in this browser, then kept so each name is only ever made once.
import { NAMED, LEAD, PUNDIT, PITCH } from './lines.js';
import * as snd from './audio.js';
const RATE = 24000, clips = new Map(), lastPick = {}; let index = null, blob = null, loading = null, worker = null, asked = new Set(), on = true, caption = () => {}, status = () => {}, playing = null, next = null, idleAt = 0, state = 'off';
export const setup = o => { caption = o.caption; status = o.status; };
export const enable = v => { on = v; if (!v) hush(); };
export const info = () => ({ state, live: clips.size, stock: !!index, asked: asked.size });

async function stock() { return loading ||= (async () => { try { const [a, b] = await Promise.all([fetch('voice.json'), fetch('voice.bin')]); blob = await b.arrayBuffer(); index = await a.json(); } catch { loading = null; } })(); }

/* made-once cache */
const db = () => new Promise((ok, no) => { try { const r = indexedDB.open('chalk-voice', 1); r.onupgradeneeded = () => r.result.createObjectStore('c'); r.onsuccess = () => ok(r.result); r.onerror = no; } catch (e) { no(e); } });
const keep = async (k, x) => { try { (await db()).transaction('c', 'readwrite').objectStore('c').put(x, k); } catch {} };
const recall = async ks => { try { const s = (await db()).transaction('c').objectStore('c'); return Promise.all(ks.map(k => new Promise(r => { const q = s.get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(); }))); } catch { return []; } };

const ORDER = ['pass', 'leader', 'win', 'off', 'start', 'lost', 'penalty', 'last', 'fastest', 'lock', 'contact', 'podium', 'dive', 'limits', 'practice', 'spin'];
export const spoken = n => String(n || '').replace(/[^\p{L}\p{N} '.-]/gu, ' ').replace(/\s+/g, ' ').trim();
// Gets every named line ready for this driver, most useful first.
export async function learn(names) {
  if (!on) return; stock(); const jobs = [];
  for (const name of names.map(spoken).filter(Boolean)) { if (asked.has(name)) continue; asked.add(name); const L = []; for (let i = 0; i < 3; i++) for (const k of ORDER) if (NAMED[k][i]) L.push({ id: `N.${k}.${i}.${name}`, text: NAMED[k][i].replaceAll('{n}', name) }); const had = await recall(L.map(l => l.id)); L.forEach((l, i) => had[i] ? clips.set(l.id, had[i]) : jobs.push(l)); }
  if (!jobs.length) { if (asked.size) status(state = 'ready'); return; }
  if (!worker) { try { worker = new Worker('tts.js', { type: 'module' }); } catch { return status(state = 'fail'); } worker.onmessage = e => { const m = e.data; if (m.t === 'clip') { clips.set(m.id, m.x); keep(m.id, m.x); } else if (m.t === 'load') { if (m.label === 'model') status(state = 'load', m.p); } else if (m.t === 'ready') status(state = 'ready'); else { status(state = 'fail'); worker.terminate(); worker = null; asked.clear(); } }; worker.onerror = () => { status(state = 'fail'); worker = null; }; }
  worker.postMessage({ jobs });
}
const pick = (set, key) => { const l = (set[key] || []).map((t, i) => t ? i : -1).filter(i => i >= 0); if (!l.length) return -1; const m = l.filter(i => i !== lastPick[key]), i = (m.length ? m : l)[Math.random() * (m.length || l.length) | 0]; return lastPick[key] = i; };
async function sound(id) {
  if (clips.has(id)) return snd.raw(clips.get(id), RATE); await stock(); const q = index?.[id]; return q ? snd.decode(blob.slice(q[0], q[0] + q[1])) : null;
}
// Which line to use: one with the name if it exists, otherwise the nameless version.
function choose(key, name) {
  if (name) { const n = spoken(name), have = (NAMED[key] || []).map((t, i) => [`N.${key}.${i}.${n}`, t.replaceAll('{n}', n)]).filter(([id]) => clips.has(id) || index?.[id]); if (have.length) { let i = Math.random() * have.length | 0; if (have.length > 1 && have[i][0] === lastPick.n) i = (i + 1) % have.length; lastPick.n = have[i][0]; return have[i]; } key = { pass: 'wow', leader: 'wow', win: 'flag', last: 'final', contact: 'contact' }[key]; if (!key) return null; }
  const i = pick(LEAD, key); return i < 0 ? null : [`L.${key}.${i}`, LEAD[key][i]];
}
// what: a key from lines.js. importance 1 to 5: more important cuts in, less important waits or is dropped.
export function call(what, { name = '', level = 2, then = '', chance = .5 } = {}) {
  if (!on || !snd.awake()) return; const job = { what, name, level, then: then && Math.random() < chance ? then : '', at: performance.now() };
  if (playing) { if (level > playing.level + 1) { hush(); } else { if (!next || level >= next.level) next = job; return; } } start(job);
}
async function start(job) {
  playing = job; const c = job.pundit ? [`P.${job.pundit}`, PUNDIT[job.pundit.split('.')[0]][+job.pundit.split('.')[1]]] : choose(job.what, job.name), b = c && await sound(c[0]).catch(() => null); if (playing !== job) return; if (!b) return done(job);
  caption(c[1], !!job.pundit); job.stop = snd.voice(b, PITCH * (job.pundit ? .98 : 1), () => done(job)); job.end = setTimeout(() => done(job), b.duration * 1000 + 1500);
}
function done(job) {
  if (playing !== job) return; clearTimeout(job.end); playing = null; idleAt = performance.now(); caption('');
  const q = next; next = null; if (q && performance.now() - q.at < 2600) return void start(q);
  if (job.then) { const i = pick(PUNDIT, job.then); if (i >= 0) setTimeout(() => { if (!playing) start({ pundit: `${job.then}.${i}`, level: 1 }); }, 220); }
}
export function expert(key) { if (on && snd.awake() && !playing) { const i = pick(PUNDIT, key); if (i >= 0) start({ pundit: `${key}.${i}`, level: 1 }); } }
export const silence = () => playing ? 0 : performance.now() - idleAt;
export function hush() { const p = playing; playing = next = null; if (p) { clearTimeout(p.end); p.stop?.(); caption(''); } }
export const prime = () => { idleAt = performance.now(); if (on) stock(); };
