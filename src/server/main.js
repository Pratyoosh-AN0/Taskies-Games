// Chalk GP host. Serves the game to every device on the Wi-Fi, runs the lobby,
// the bots and the stopwatch, and relays car positions 30 times a second.
//
// Two ways to run it:
//   LAN (default)  everyone who can reach this computer is on the same network.
//   PUBLIC=1       on a website. People are grouped by the public address their
//                  network uses, so a school or college sees its own people.
//     PROXY_HOPS=n        how many trusted proxies sit in front (usually 1)
//     CLIENT_IP_HEADER=h  or the single-value header your platform sets,
//                         e.g. fly-client-ip or cf-connecting-ip
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import net from 'node:net';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { WebSocketServer } from 'ws';
import qrcode from 'qrcode-generator';
import { join, startHub } from '../shared/hub.js';

// `__EMBED__` is filled in by the exe build, which has no public folder beside it.
const PACKED = typeof __EMBED__ === 'undefined' ? null : __EMBED__;
const ROOT = PACKED ? '' : path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const WANT = +(process.env.PORT || process.argv[2]) || 4455;

/* ---------- web server ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const files = new Map();
for (const f of PACKED ? Object.keys(PACKED) : fs.readdirSync(ROOT)) {
  const body = PACKED ? Buffer.from(PACKED[f], 'base64') : fs.readFileSync(path.join(ROOT, f)), ext = path.extname(f);
  files.set('/' + f, { body, type: MIME[ext] || 'application/octet-stream', gz: /\.(js|css|html|svg)$/.test(f) ? zlib.gzipSync(body, { level: 9 }) : null });
}
files.set('/', files.get('/index.html'));
const server = http.createServer((q, r) => {
  const f = files.get(q.url.split('?')[0]);
  if (!f) { r.writeHead(404); return r.end('Not found'); }
  const h = { 'Content-Type': f.type, 'Cache-Control': f.type === 'font/woff2' ? 'max-age=604800' : 'no-cache' };
  if (f.gz && /gzip/.test(q.headers['accept-encoding'] || '')) { h['Content-Encoding'] = 'gzip'; r.writeHead(200, h); r.end(f.gz); } else { r.writeHead(200, h); r.end(f.body); }
});

/* ---------- which address do friends type? ---------- */
function addresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const a of list) {
    if (a.family !== 'IPv4' || a.internal || a.address.startsWith('169.254.')) continue;
    let score = 0;
    if (/virtual|vmware|vethernet|wsl|docker|hyper-v|tailscale|zerotier|vpn|^br-|^veth|^utun|^tun/i.test(name) || /^192\.168\.56\./.test(a.address)) score -= 10;
    if (/wi-?fi|wlan|wireless|^en0/i.test(name)) score += 5;
    if (/hotspot|local area connection\*/i.test(name) || a.address === '192.168.137.1') score += 6;
    if (/^192\.168\./.test(a.address)) score += 2;
    out.push({ ip: a.address, score });
  }
  return out.sort((a, b) => b.score - a.score).map(a => a.ip);
}
let port = WANT;
const urls = () => { const a = addresses(); return (a.length ? a : ['localhost']).map(ip => `http://${ip}:${port}`); };

/* ---------- who is on whose network ---------- */
const PUBLIC = process.env.PUBLIC === '1', HOPS = +process.env.PROXY_HOPS || 0, IPH = (process.env.CLIENT_IP_HEADER || '').toLowerCase();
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
  if (q.url.split('?')[0] !== '/ws' || wss.clients.size >= 2000) return s.destroy();
  s.setNoDelay(true);
  wss.handleUpgrade(q, s, h, ws => {
    const c = join({ send: d => ws.send(d), close: () => ws.close(), get open() { return ws.readyState === 1; }, get queued() { return ws.bufferedAmount; } }, groupOf(q));
    ws.on('message', (d, bin) => c.message(bin ? d : d.toString(), bin)); ws.on('close', c.close); ws.on('error', () => {});
  });
});

/* ---------- go ---------- */
function banner() {
  const u = urls(), q = qrcode(0, 'L'); q.addData(u[0]); q.make();
  const n = q.getModuleCount(), dark = (r, c) => r >= 0 && c >= 0 && r < n && c < n && q.isDark(r, c); let s = '';
  for (let r = -2; r < n + 2; r += 2) { s += '   '; for (let c = -2; c < n + 2; c++) { const a = dark(r, c), b = dark(r + 1, c); s += a && b ? ' ' : a ? '\u2584' : b ? '\u2580' : '\u2588'; } s += '\n'; }
  console.log(`\n  CHALK GP is running.\n\n  Everyone on this Wi-Fi: scan the code, or open\n\n     ${u[0]}\n\n${s}`);
  if (u.length > 1) console.log('  If that address does not load, try:\n' + u.slice(1).map(x => '     ' + x).join('\n') + '\n');
  console.log('  Playing on this computer too? Open the same address here.\n  Keep this window open while you play. Ctrl+C stops the game.\n');
}
server.on('error', e => { if (e.code === 'EADDRINUSE' && !PUBLIC && port < WANT + 10) server.listen(++port, '0.0.0.0'); else { console.error('\n  Could not start: ' + e.message + '\n  Press Enter to close.'); process.stdin.resume(); process.stdin.once('data', () => process.exit(1)); } });
// Opens the game on the host computer too. Not fatal if it can't.
function openBrowser() {
  const u = `http://localhost:${port}`, [cmd, args] = process.platform === 'win32' ? [path.join(process.env.SystemRoot || 'C:\\Windows', 'explorer.exe'), [u]] : process.platform === 'darwin' ? ['open', [u]] : ['xdg-open', [u]];
  try { const c = spawn(cmd, args, { stdio: 'ignore', detached: true }); c.on('error', () => {}); c.unref(); } catch {}
}
server.on('listening', () => { startHub({ urls: PUBLIC ? () => [] : urls, main: !PUBLIC }); if (PUBLIC) return console.log(`Chalk GP is running in website mode on port ${port}.`); banner(); if (!process.env.NO_OPEN) openBrowser(); });
server.listen(port, '0.0.0.0');
