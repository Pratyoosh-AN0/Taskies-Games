// Stands in for a WebSocket on networks that block them: a held-open download for what the host
// says, small uploads for what we say. Slower, but it gets through.
class Pipe {
  constructor(url) {
    this.url = url + '?s=' + Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); this.readyState = 0; this.out = []; this.state = null; this.busy = 0; this.bufferedAmount = 0;
    const e = this.es = new EventSource(this.url); e.onopen = () => { if (this.readyState) return; this.readyState = 1; this.onopen?.(); }; e.onmessage = m => this.onmessage?.({ data: m.data }); e.addEventListener('b', m => { const s = atob(m.data), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); this.onmessage?.({ data: b.buffer }); }); e.onerror = () => this.close();
  }
  send(d) { if (this.readyState !== 1) return; if (typeof d === 'string') this.out.push(d); else this.state = btoa(String.fromCharCode(...new Uint8Array(d))); this.t ||= setTimeout(() => this.flush(), typeof d === 'string' ? 8 : 40); }
  async flush() { this.t = 0; if (this.busy > 2) { this.t = setTimeout(() => this.flush(), 30); return; } const b = [...this.out, this.state].filter(Boolean).join('\n'); this.out = []; this.state = null; if (!b) return; this.busy++; try { const r = await fetch(this.url, { method: 'POST', body: b }); if (r.status === 410) this.close(); } catch { this.close(); } this.busy--; }
  close() { if (this.readyState === 3) return; this.readyState = 3; clearTimeout(this.t); this.es.close(); setTimeout(() => this.onclose?.({}), 0); }
}
// One WebSocket to the host: JSON for the lobby, tiny binary packets for cars.
export class Net {
  constructor(on) { this.on = on; this.samples = []; this.offset = 0; this.rtt = 0; this.open = false; this.stop = false; this.slow = false; this.fails = 0; this.hold = null; }
  connect(hello) {
    this.hello = hello; this.stop = false; clearTimeout(this.swapT); const ws = this.ws = this.dial(); let up = false;
    ws.onopen = () => { clearTimeout(giveUp); this.fails = 0; up = true; this.open = true; this.hold = null; this.samples = []; this.send({ t: 'hello', ...this.hello() }); this.sync(); this.on({ t: 'open' }); };
    // Blocked networks either refuse at once or never answer. Two failures, or six silent seconds, and we go the other way round.
    const giveUp = setTimeout(() => { if (!up && this.ws === ws) { this.slow = !this.slow; ws.onclose = null; ws.close(); this.lost(ws, false); } }, 6000);
    this.listen(ws); ws.onclose = () => { clearTimeout(giveUp); if (!up && ++this.fails >= 2) { this.fails = 0; this.slow = !this.slow; } this.lost(ws, up); };
    clearInterval(this.timer); this.timer = setInterval(() => this.ping(), 1000);
  }
  dial() { const base = (document.querySelector('meta[name=chalk-server]')?.content || `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}`) + '/ws'; if (this.slow) return new Pipe(base.replace(/^ws/, 'http')); const ws = new WebSocket(base); ws.binaryType = 'arraybuffer'; return ws; }
  sync() { for (let i = 0; i < 6; i++) setTimeout(() => this.ping(), i * 90); }
  lost(ws, wasUp) { if (this.ws !== ws) return; this.open = false; if (!this.stop) { this.on({ t: 'down' }); setTimeout(() => { if (this.ws === ws && !this.stop) this.connect(this.hello); }, wasUp ? 150 : 500); } }
  listen(ws) {
    ws.onmessage = e => {
      if (this.ws !== ws) return;
      if (typeof e.data !== 'string') return this.on({ t: 'snap', v: new DataView(e.data) });
      const m = JSON.parse(e.data);
      if (m.t === 'pong') { if (this.hold !== null) return; const now = performance.now(), rtt = now - m.c; this.samples.push({ rtt, off: m.s - (now - rtt / 2) }); if (this.samples.length > 12) this.samples.shift(); const b = this.samples.reduce((a, s) => s.rtt < a.rtt ? s : a); this.offset = b.off; this.rtt = rtt; return; }
      if (m.t === 'hi') { this.inst = m.inst; if (m.life) this.plan(m.life * 1000 - 35000); }
      this.on(m);
    };
  }
  // Some hosts cut every connection after a few minutes. Open the next one first and switch
  // over only if it reached the same server, so a race never notices.
  plan(ms) { clearTimeout(this.swapT); this.swapT = setTimeout(() => this.swap(), ms); }
  swap() {
    const old = this.ws; if (this.stop || old?.readyState !== 1) return; const ws = this.dial(), again = () => { if (this.ws === old) { ws.onmessage = ws.onclose = null; ws.close(); this.plan(4000); } };
    const t = setTimeout(again, 6000); ws.onclose = () => { clearTimeout(t); again(); };
    // `probe` asks which server this is before giving up the working connection.
    ws.onopen = () => ws.send('{"t":"probe"}');
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } if (m.t !== 'inst') return; clearTimeout(t); if (m.inst !== this.inst || this.ws !== old) return again();
      old.onclose = null; this.ws = ws; this.listen(ws); ws.onclose = () => this.lost(ws, true); this.send({ t: 'hello', swap: true, ...this.hello() }); };
  }
  retry() { const ws = this.ws; this.ws = null; ws.onclose = null; ws.close(); this.open = false; setTimeout(() => { if (!this.stop && !this.ws) this.connect(this.hello); }, 400); }
  ping() { if (this.ws?.readyState === 1) this.ws.send(`{"t":"ping","c":${performance.now()}}`); }
  send(o) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(o)); }
  raw(b) { if (this.ws?.readyState === 1 && this.ws.bufferedAmount < 4000) this.ws.send(b); }
  // The host's clock. It stands still while the race is paused, and starts again from what the host says.
  now() { return this.hold ?? performance.now() + this.offset; }
  freeze(on, at) { if (on) this.hold = this.now(); else { this.hold = null; this.samples = []; this.offset = at - performance.now(); this.sync(); } }
}
