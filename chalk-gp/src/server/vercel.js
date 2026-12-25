// Website mode as a Vercel Function. Static files come from public/, this only serves /ws.
// Vercel cuts every connection at the function's time limit, so `life` tells the page to
// move to a fresh connection shortly before that. Rooms live in this instance's memory:
// fine for a playtest, but under load Vercel may start a second instance with its own rooms.
import http from 'node:http';
import { startHub } from '../shared/hub.js';
import { attach } from './sockets.js';
const server = http.createServer((q, r) => { if (!on.http(q, r)) { r.writeHead(426); r.end('WebSocket only'); } });
const on = attach(server, { vercel: true }); startHub({ urls: () => [], main: false, life: 300 });
export default server;
