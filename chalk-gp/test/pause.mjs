// A room leader's pause stops the race for everyone. Needs a server: PUBLIC=1 PROXY_HOPS=1 PORT=4490 node server.js
import WebSocket from 'ws'; import assert from 'node:assert';
const wait = ms => new Promise(r => setTimeout(r, ms)), ok = (s, v) => { assert(v, s); console.log('ok  ' + s); }; let n = 0;
const C = async (name, o = {}) => { const c = { log: [], cars: [], snaps: 0 }; c.ws = new WebSocket('ws://127.0.0.1:' + (process.argv[2] || 4490) + '/ws', { headers: { 'x-forwarded-for': '7.7.7.7' } }); c.tx = m => c.ws.send(JSON.stringify(m)); c.last = t => c.log.filter(m => m.t === t).pop();
  c.ws.on('message', (d, bin) => { if (bin) { c.snaps++; c.t = d.readUInt32LE(1); c.cars = Array.from({ length: d[5] }, (_, i) => d.readFloatLE(6 + i * 27 + 5)); } else c.log.push(JSON.parse(d)); }); await new Promise(r => c.ws.on('open', r)); c.tx({ t: 'hello', name, token: 'pz' + n++, ...o }); await wait(80); return c; };
const a = await C('Asha'), b = await C('Bilal'); a.tx({ t: 'open' }); await wait(100); const code = a.last('welcome').room.code; b.tx({ t: 'enter', code }); await wait(100);
a.tx({ t: 'set', grid: 6 }); a.tx({ t: 'start' }); await wait(400); a.tx({ t: 'pause', on: true }); a.tx({ t: 'loaded' }); b.tx({ t: 'loaded' }); await wait(200); ok('cannot pause before the lights', !a.last('paused'));
await wait(11000); const still = async c => { await wait(200); const s = c.snaps, x = c.cars.join(), o = c.log.filter(m => m.t === 'ord').length; await wait(1500); return s === c.snaps && x === c.cars.join() && o === c.log.filter(m => m.t === 'ord').length; };
ok('cars are moving', !await still(b)); b.tx({ t: 'pause', on: true }); await wait(100); ok('only the leader can pause', !b.last('paused'));
a.tx({ t: 'pause', on: true }); await wait(100); ok('everyone is told who paused', b.last('paused').on && b.last('paused').name === 'Asha'); const at = b.t; ok('race stands still for everyone', await still(b));
b.tx({ t: 'pause', on: false }); await wait(100); ok('others cannot resume it', b.last('paused').on); const c = await C('Chen', { room: code }); ok('someone joining is told too', c.last('paused')?.on);
a.tx({ t: 'ping', c: 0 }); await wait(60); ok('host clock stands still', Math.abs(a.last('pong').s - a.last('paused').now) < 2);
a.tx({ t: 'pause', on: false }); await wait(150); ok('race clock did not jump', !b.last('paused').on && b.t - at < 400); ok('cars move again', !await still(b));
a.tx({ t: 'pause', on: true }); await wait(100); a.ws.terminate(); await wait(200); ok('race goes on if the one who paused drops out', !b.last('paused').on && !await still(b)); process.exit(0);
