// Runs the room inside the Android app. The app's Java side only moves bytes: it
// accepts phones and laptops on the Wi-Fi and forwards their traffic here over one
// local socket. Frame: [kind, idLow, idHigh, ...payload].
import { join, startHub } from '../shared/hub.js';
const OPEN = 1, TEXT = 2, BIN = 3, CLOSE = 4, URLS = 5, conns = new Map(), enc = new TextEncoder(), dec = new TextDecoder(); let urls = [], started = false;
function link() {
  const s = new WebSocket(`ws://${self.location.host}/host`); s.binaryType = 'arraybuffer';
  const tx = (kind, id, body) => { if (s.readyState !== 1) return; const b = new Uint8Array(3 + (body?.length || 0)); b[0] = kind; b[1] = id & 255; b[2] = id >> 8; if (body) b.set(body, 3); s.send(b); };
  s.onmessage = e => {
    const b = new Uint8Array(e.data), id = b[1] | b[2] << 8, body = b.subarray(3);
    if (b[0] === URLS) { urls = dec.decode(body).split(' ').filter(Boolean); if (!started) { started = true; startHub({ urls: () => urls, main: /[?&]main/.test(self.location.search) }); } }
    else if (b[0] === OPEN) { const c = { open: true, queued: 0, send: d => typeof d === 'string' ? tx(TEXT, id, enc.encode(d)) : tx(BIN, id, d), close: () => tx(CLOSE, id) }; conns.set(id, { c, h: join(c, 'lan') }); }
    else if (b[0] === CLOSE) { const k = conns.get(id); if (k) { conns.delete(id); k.c.open = false; k.h.close(); } }
    else { const k = conns.get(id); if (k) k.h.message(b[0] === TEXT ? dec.decode(body) : body, b[0] === BIN); }
  };
  s.onclose = () => { for (const k of conns.values()) { k.c.open = false; k.h.close(); } conns.clear(); setTimeout(link, 500); };
}
link();
