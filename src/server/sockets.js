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

// Visitors in the same city, by the host's own guess. Only used to list open rooms, never people.
const nearOf = q => { if (!vercel) return ''; const c = q.headers['x-vercel-ip-city'], k = q.headers['x-vercel-ip-country']; return c && k ? `${k}:${c}` : ''; };

/* ---------- sockets ---------- */
const wss = new WebSocketServer({ noServer: true, maxPayload: 65536, perMessageDeflate: false });
server.on('upgrade', (q, s, h) => {
  if (!/^\/(api\/)?ws$/.test(q.url.split('?')[0]) || wss.clients.size >= 2000) return s.destroy();
  s.setNoDelay(true);
  wss.handleUpgrade(q, s, h, ws => {
    const c = join({ send: d => ws.send(d), close: () => ws.close(), get open() { return ws.readyState === 1; }, get queued() { return ws.bufferedAmount; } }, groupOf(q), nearOf(q));
    ws.on('message', (d, bin) => c.message(bin ? d : d.toString(), bin)); ws.on('close', c.close); ws.on('error', () => {});
  });
});
/* ---------- plain web requests, for networks that block WebSockets ---------- */
// GET /ws?s=ID holds a stream open for everything the server says. POST /ws?s=ID carries what the player says.
const pipes = new Map();
function http(q, r) {
  const u = new URL(q.url, 'http://x'), id = u.searchParams.get('s') || ''; if (!/^\/(api\/)?ws$/.test(u.pathname) || !/^[\w-]{16,60}$/.test(id)) return false;
  if (q.method === 'GET') {
    if (pipes.has(id) || pipes.size > 1000) { r.writeHead(409); r.end(); return true; }
    r.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no' }); r.write(':' + ' '.repeat(2048) + '\n\n'); let open = true;
    const c = join({ send: d => { if (open) r.write(typeof d === 'string' ? `data: ${d}\n\n` : `event: b\ndata: ${Buffer.from(d.buffer, d.byteOffset, d.byteLength).toString('base64')}\n\n`); }, close: () => r.end(), get open() { return open; }, get queued() { return r.writableLength; } }, groupOf(q), nearOf(q));
    pipes.set(id, c); const end = () => { if (!open) return; open = false; pipes.delete(id); c.close(); }; r.on('close', end); return true;
  }
  if (q.method === 'POST') {
    const c = pipes.get(id); if (!c) { r.writeHead(410); r.end(); return true; } let b = ''; q.setEncoding('utf8'); q.on('data', d => { b += d; if (b.length > 65536) q.destroy(); });
    q.on('end', () => { for (const l of b.split('\n')) if (l) l[0] === '{' ? c.message(l, false) : c.message(Buffer.from(l, 'base64'), true); r.writeHead(204); r.end(); }); return true;
  }
  return false;
}
return { PUBLIC, http };
}
