// WebSocket side of the host, shared by the normal server and the Vercel function.
import net from 'node:net';
import { WebSocketServer } from 'ws';
import { join } from '../shared/hub.js';

export function attach(server, { vercel = false } = {}) {
/* ---------- who is on whose network ---------- */
const PUBLIC = process.env.PUBLIC === '1' || vercel, HOPS = +process.env.PROXY_HOPS || 0, IPH = (process.env.CLIENT_IP_HEADER || (vercel ? 'x-real-ip' : '')).toLowerCase();
function groupOf(q) {
  if (!PUBLIC) return 'lan';
  let ip = q.socket.remoteAddress || '';
  // Only headers written by our own proxy count; anything a visitor sends is ignored.
  if (IPH && q.headers[IPH]) ip = String(q.headers[IPH]);
  else if (HOPS) { const l = String(q.headers['x-forwarded-for'] || '').split(',').map(s => s.trim()).filter(Boolean); ip = l[l.length - HOPS] || ip; }
  ip = ip.trim().replace(/^::ffff:/i, '');
  if (net.isIPv6(ip)) { const [a, b = ''] = ip.split('%')[0].split('::'), h = a ? a.split(':') : [], t = b ? b.split(':') : []; ip = [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t].slice(0, 4).map(x => parseInt(x, 16).toString(16)).join(':'); }   // one home or campus subnet
  return 'net:' + ip;
}

/* ---------- sockets ---------- */
const wss = new WebSocketServer({ noServer: true, maxPayload: 65536, perMessageDeflate: false });
server.on('upgrade', (q, s, h) => {
  if (!/^\/(api\/)?ws$/.test(q.url.split('?')[0]) || wss.clients.size >= 2000) return s.destroy();
  s.setNoDelay(true);
  wss.handleUpgrade(q, s, h, ws => {
    const c = join({ send: d => ws.send(d), close: () => ws.close(), get open() { return ws.readyState === 1; }, get queued() { return ws.bufferedAmount; } }, groupOf(q));
    ws.on('message', (d, bin) => c.message(bin ? d : d.toString(), bin)); ws.on('close', c.close); ws.on('error', () => {});
  });
});
return { PUBLIC };
}
