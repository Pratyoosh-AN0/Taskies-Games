// Solo play: the same room code the server runs, but inside this page. Looks like Net to the game.
import { createRoom } from '../shared/room.js';
import { clock } from '../shared/clock.js';
export class Solo {
  constructor(on) { this.on = on; this.rtt = 0; this.open = false; this.run = 0; }
  begin(player, options = {}) {
    this.end(); const run = ++this.run; this.open = true; clock.resume();
    this.room = createRoom({ code: 'SOLO', name: '', group: '', main: false }, { urls: () => [], onKick() {}, onChange() {}, ...options });
    const deliver = d => queueMicrotask(() => { if (run === this.run) this.on(typeof d === 'string' ? JSON.parse(d) : { t: 'snap', v: new DataView(d.buffer, d.byteOffset, d.byteLength) }); });
    this.seat = { token: 'me', name: player.name, color: player.color, player: null, ws: { open: true, queued: 0, send: deliver } };
    this.room.enter(this.seat); this.timer = setInterval(() => { if (!clock.paused) this.room.tick(); }, 4);
  }
  end() { this.run++; clearInterval(this.timer); this.room?.close(); this.room = null; this.open = false; clock.resume(); }
  send(m) { this.room?.message(this.seat, m); }
  raw(b) { this.room?.state(this.seat, new Uint8Array(b)); }
  now() { return clock.now(); }
}
