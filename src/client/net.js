// One WebSocket to the host: JSON for the lobby, tiny binary packets for cars.
export class Net {
  constructor(on) { this.on = on; this.samples = []; this.offset = 0; this.rtt = 0; this.open = false; this.stop = false; }
  connect(hello) {
    this.hello = hello; this.stop = false; const ws = this.ws = new WebSocket((document.querySelector('meta[name=chalk-server]')?.content || `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}`) + '/ws'); ws.binaryType = 'arraybuffer';
    ws.onopen = () => { this.open = true; this.samples = []; this.send({ t: 'hello', ...this.hello() }); for (let i = 0; i < 6; i++) setTimeout(() => this.ping(), i * 90); this.on({ t: 'open' }); };
    ws.onmessage = e => {
      if (typeof e.data !== 'string') return this.on({ t: 'snap', v: new DataView(e.data) });
      const m = JSON.parse(e.data);
      if (m.t === 'pong') { const now = performance.now(), rtt = now - m.c; this.samples.push({ rtt, off: m.s - (now - rtt / 2) }); if (this.samples.length > 12) this.samples.shift(); const b = this.samples.reduce((a, s) => s.rtt < a.rtt ? s : a); this.offset = b.off; this.rtt = rtt; return; }
      this.on(m);
    };
    ws.onclose = () => { if (this.ws !== ws) return; this.open = false; if (!this.stop) { this.on({ t: 'down' }); setTimeout(() => this.connect(this.hello), 900); } };
    clearInterval(this.timer); this.timer = setInterval(() => this.ping(), 1000);
  }
  ping() { if (this.ws?.readyState === 1) this.ws.send(`{"t":"ping","c":${performance.now()}}`); }
  send(o) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(o)); }
  raw(b) { if (this.ws?.readyState === 1 && this.ws.bufferedAmount < 4000) this.ws.send(b); }
  now() { return performance.now() + this.offset; }     // the host's clock
}
