// Ten fake players race over real sockets. Usage: node test/lan.mjs [port] [lagMs]
import WebSocket from 'ws';
import { hydrate } from '../src/shared/track.js';
import * as S from '../src/shared/sim.js';
import { F_AUTO } from '../src/shared/const.js';
const port = +process.argv[2] || 4455, LAG = +process.argv[3] || 0, log = (...a) => console.log(...a), after = (o, k, f) => { if (!LAG) return f(); const at = Math.max(o[k] || 0, performance.now() + LAG * (.5 + Math.random())); o[k] = at + .01; setTimeout(f, at - performance.now()); };
const errs = []; let sum = 0, cnt = 0, big = 0;
class P {
  constructor(k) { this.k = k; this.token = 'test' + k; this.connect(); }
  connect() { const ws = this.ws = new WebSocket(`ws://127.0.0.1:${port}/ws`); ws.binaryType = 'nodebuffer'; ws.on('open', () => { this.tx({ t: 'hello', token: this.token, name: 'P' + this.k }); this.rtt = 1e9; for (let i = 0; i < 8; i++) setTimeout(() => this.tx({ t: 'ping', c: performance.now() }), i * 60); }); ws.on('message', (d, b) => after(this, 'inQ', () => b ? this.snap(d) : this.msg(JSON.parse(d)))); ws.on('error', () => {}); }
  tx(o) { after(this, 'outQ', () => this.ws.readyState === 1 && this.ws.send(typeof o === 'object' && !Buffer.isBuffer(o) ? JSON.stringify(o) : o)); }
  now() { return performance.now() + this.off; }
  msg(m) {
    if (m.t === 'pong') { const n = performance.now(); if (n - m.c < this.rtt) { this.rtt = n - m.c; this.off = m.s - (n + m.c) / 2; } } if (m.t === 'welcome') { this.id = m.id; this.color = m.color; } if (m.t === 'full') this.full = true; if (m.t === 'lobby') this.room = m;
    if (m.t === 'race') { this.lastRace = m; this.t = hydrate(m.track); this.c = S.newCar(this.id); const me = m.cars.find(c => c.id === this.id); S.placeOnGrid(this.t, this.c, me.slot); this.goAt = 0; this.auto = false; this.res = null; this.laps = 0; this.others = new Map(m.cars.map(c => [c.id, S.newCar(c.id)])); this.bot = { pace: .85 + this.k * .012, lane: 0 }; setTimeout(() => this.tx({ t: 'loaded' }), 100 + Math.random() * 400); }
    if (m.t === 'go') this.goAt = m.at; if (m.t === 'control') { Object.assign(this.c, m); S.locate(this.t, this.c); this.auto = false; this.back = (this.back || 0) + 1; } if (m.t === 'lap' && m.id === this.id) { this.laps = m.lap; if (m.lap >= 1) this.total = m.total; } if (m.t === 'results') this.res = m; for (const k of ['sec', 'cut', 'record']) if (m.t === k) (this.n ||= {})[k] = (this.n[k] || 0) + 1; if (m.t === 'record') this.tx({ t: 'ghost', id: m.id, ms: m.ms, d: [1, 2, 3] });
  }
  snap(b) {
    if (!this.t) return; let o = 6; for (let k = b[5]; k--; o += 27) { const c = this.others.get(b[o]); if (!c) continue; const st = b.readUInt32LE(o + 1), a = Math.min(.25, Math.max(0, (this.now() - st) / 1000)); const n = { x: b.readFloatLE(o + 5), z: b.readFloatLE(o + 9), yaw: b.readFloatLE(o + 13), vx: b.readInt16LE(o + 17) / 100, vz: b.readInt16LE(o + 19) / 100 };
      Object.assign(c, n); c.x += n.vx * a; c.z += n.vz * a; c.i = b.readUInt16LE(o + 25); c.speed = Math.hypot(n.vx, n.vz); S.locate(this.t, c);
      const real = players.find(p => p.id === c.id && p !== this && !p.auto); if (real && this.goAt && this.now() > this.goAt + 3000 && !real.mute) { const e = Math.hypot(real.c.x + real.c.vx * (real.acc || 0) - c.x, real.c.z + real.c.vz * (real.acc || 0) - c.z); sum += e; cnt++; if (e > 3) big++; }
      if (c.id === this.id) { this.auto = !!(b[o + 24] & F_AUTO); if (this.auto && !this.done && !this.mute && this.now() - (this.ask || 0) > 600) { this.ask = this.now(); this.tx({ t: 'back' }); } } }
  }
  step(dt) {
    if (!this.t || this.auto || this.mute || !this.goAt || this.now() < this.goAt || this.ws.readyState !== 1) return; this.acc = (this.acc || 0) + dt; const oth = [...this.others.values()].filter(c => c.id !== this.id);
    while (this.acc > 1 / 60) { this.acc -= 1 / 60; S.stepCar(this.t, this.c, S.botInput(this.t, this.c, this.bot, oth), 1 / 60, S.towFrom(this.c, oth)); for (const o of oth) { const T = performance.now(), fresh = T - (o.met || -9e9) < 240, h = S.collide(this.c, o, true, false, fresh); if (h && !fresh && h.v > 1.2) { o.met = T; const k = S.touch(this.c, o); this.tx({ t: 'touch', id: o.id, v: k?.v || 0, f: k?.f || 0, along: k?.along || 0, jx: h.jx, jz: h.jz, x: h.x, z: h.z }); } } }
    if (this.now() - (this.sent || 0) > 30) { this.sent = this.now(); const p = Buffer.alloc(31), c = this.c; p[0] = 1; p.writeUInt32LE(Math.round(this.now()), 1);[c.x, c.z, c.yaw, c.vx, c.vz, c.r].forEach((v, i) => p.writeFloatLE(v, 5 + i * 4)); p.writeInt8(Math.round(c.steer * 100), 29); p[30] = c.flags; this.tx(p); }
  }
}
const wait = ms => new Promise(r => setTimeout(r, ms)), players = []; for (let k = 0; k < 10; k++) { players.push(new P(k)); await wait(30); }
await wait(500); const eleven = new P(99); await wait(400); log('11th player refused:', !!eleven.full, '| unique colours:', new Set(players.map(p => p.color)).size, '| leader ok:', players[0].room.leader === players[0].id);
players[3].tx({ t: 'start' }); await wait(200); log('non-leader cannot start:', players[0].room.phase === 'lobby');
players[0].tx({ t: 'set', laps: 1 }); players[2].ws.send('{bad json'); players[2].ws.send(Buffer.alloc(3)); players[2].tx({ t: 'draw', pts: [[0, 0], [1, 1]] }); players[5].tx({ t: 'vote', id: 'p1' }); await wait(200); players[0].tx({ t: 'start' });
let last = performance.now(), t0 = last; const iv = setInterval(() => { const n = performance.now(); for (const p of players) p.step((n - last) / 1000); last = n; }, 5);
while (!players[0].goAt) await wait(50); await wait(8200 + 6000);
log('P4 phone locks'); players[4].mute = true; players[6].ws.terminate(); log('P6 loses Wi-Fi'); await wait(4000); log('P4 on autopilot:', players[4].auto); players[4].mute = false; players[6].connect(); await wait(2500); log('P4 back in control:', !players[4].auto && players[4].back >= 1, '| P6 rejoined same seat, driving:', !players[6].auto && players[6].back >= 1);
while (!players[1].res && performance.now() - t0 < 160000) await wait(200); clearInterval(iv);
const r = players[1].res; log('results:', r?.rows.map(x => `${x.pos}.${x.name} ${x.total ? (x.total / 1000).toFixed(2) : 'lap ' + (x.lap + 1)}`).join('  '));
log(`remote car position error: mean ${(sum / cnt).toFixed(2)} m, over 3 m ${(big / cnt * 100).toFixed(2)}% of ${cnt}`); await wait(300); log('sector msgs', players[1].n, 'row', JSON.stringify(r.rows[0])); log('winner tally:', players[1].room.players.map(p => p.name + ':' + p.wins).filter(s => !s.endsWith(':0')).join());
players[0].tx({ t: 'start', again: true }); await wait(400); { const q = players[1].lastRace; log('record carried into the next race:', q.rec?.name, q.rec?.ms === Math.min(...r.rows.filter(x => x.best && !x.bot).map(x => x.best)), '| ghost points:', q.rec?.ghost?.length); } players[0].tx({ t: 'lobby' }); await wait(300); log('back in lobby:', players[1].room.phase === 'lobby'); players[0].ws.terminate(); await wait(300); log('leader handed over:', players[1].room.leader === players[1].id); process.exit(0);
