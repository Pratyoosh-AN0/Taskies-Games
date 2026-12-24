// One WebSocket to the host: JSON for the lobby, tiny binary packets for cars.
export class Net {
  constructor(on) { this.on = on; this.samples = []; this.offset = 0; this.rtt = 0; this.open = false; this.stop = false; }
  connect(hello) {
    this.hello = hello; this.stop = false; clearTimeout(this.swapT); const ws = this.ws = this.dial(); let up = false;
    ws.onopen = () => { up = true; this.open = true; this.samples = []; this.send({ t: 'hello', ...this.hello() }); this.sync(); this.on({ t: 'open' }); };
    this.listen(ws); ws.onclose = () => this.lost(ws, up);
    clearInterval(this.timer); this.timer = setInterval(() => this.ping(), 1000);
  }
  dial() { const ws = new WebSocket((document.querySelector('meta[name=chalk-server]')?.content || `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}`) + '/ws'); ws.binaryType = 'arraybuffer'; return ws; }
  sync() { for (let i = 0; i < 6; i++) setTimeout(() => this.ping(), i * 90); }
  lost(ws, wasUp) { if (this.ws !== ws) return; this.open = false; if (!this.stop) { this.on({ t: 'down' }); setTimeout(() => { if (this.ws === ws && !this.stop) this.connect(this.hello); }, wasUp ? 150 : 1200); } }
  listen(ws) {
    ws.onmessage = e => {
      if (this.ws !== ws) return;
      if (typeof e.data !== 'string') return this.on({ t: 'snap', v: new DataView(e.data) });
      const m = JSON.parse(e.data);
      if (m.t === 'pong') { const now = performance.now(), rtt = now - m.c; this.samples.push({ rtt, off: m.s - (now - rtt / 2) }); if (this.samples.length > 12) this.samples.shift(); const b = this.samples.reduce((a, s) => s.rtt < a.rtt ? s : a); this.offset = b.off; this.rtt = rtt; return; }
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
  now() { return performance.now() + this.offset; }     // the host's clock
}
