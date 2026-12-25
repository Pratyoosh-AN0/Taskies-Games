// Runs whole bot races through the real room code and prints the stewards' book.
import { createRoom } from '../src/shared/room.js'; import { clock } from '../src/shared/clock.js'; import { PRESETS } from '../src/shared/presets.js';
let T = 0; clock.now = () => T; let bad = 0;
for (const [k, p] of PRESETS.entries()) {
  const log = [], ev = {}; let offs = 0, res = null; const seat = { token: 'me', name: 'Tester', color: 1, player: null, ws: { open: true, queued: 0, send: d => { if (typeof d !== 'string') { const v = new DataView(d.buffer, d.byteOffset); for (let o = 6; o < d.byteLength; o += 27) if (v.getUint8(o + 24) & 4) offs += 1 / 30; return; } const m = JSON.parse(d); ev[m.t] = (ev[m.t] || 0) + 1; if (m.t === 'pen') log.push(`${m.id}:+${m.sec} ${m.why}`); if (m.t === 'results') res = m; } } };
  const r = createRoom({ code: 'T', name: '' }, { urls: () => [], onKick() {}, onChange() {}, rules: { laps: 5, grid: 10, pace: ['easy', 'quick', 'fierce'][k % 3] } }); r.enter(seat); r.message(seat, { t: 'vote', id: p.id }); r.message(seat, { t: 'start' }); r.message(seat, { t: 'loaded' });
  const t0 = T; while (!res && T - t0 < 900000) { T += 16; r.tick(); }
  if (!res) { console.log('NO RESULT', p.name); bad++; continue; } const seen = new Set(res.rows.map(r => r.pos)); if (seen.size !== 10 || res.rows.some((q, i, a) => i && q.total && a[i - 1].total > q.total)) bad++;
  console.log(p.name.padEnd(12), `${((T - t0) / 1000) | 0}s`, 'hits', ev.hit || 0, 'warnings', ev.warn || 0, 'penalties', log.join(', ') || 'none', '| off time', offs.toFixed(0) + 's', 'finished', res.rows.filter(q => q.total).length);
}
console.log(bad ? bad + ' problems' : 'ok'); process.exit(bad ? 1 : 0);
