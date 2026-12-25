package com.chalkgp.host;

import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.*;
import java.util.zip.GZIPOutputStream;

/** Small web + WebSocket server. Plain Java, no Android classes, so it can be tested on a PC. */
public class Relay {
    public interface Files { InputStream open(String name) throws IOException; }

    static final int OPEN = 1, TEXT = 2, BIN = 3, CLOSE = 4, URLS = 5, MAX_CONNS = 40;
    private final Files files;
    private final Map<String, byte[][]> cache = new ConcurrentHashMap<String, byte[][]>();
    private final Map<Integer, Conn> guests = new ConcurrentHashMap<Integer, Conn>();
    private volatile Conn host;
    private volatile ServerSocket server;
    private int nextId = 1;
    public volatile int port;

    public Relay(Files files) { this.files = files; }

    public void start(int want) throws IOException {
        IOException last = null;
        for (int p = want; p < want + 10; p++) {
            try { ServerSocket s = new ServerSocket(); s.setReuseAddress(true); s.bind(new InetSocketAddress(p)); server = s; port = p; break; } catch (IOException e) { last = e; }
        }
        if (server == null) throw last;
        final ServerSocket s = server;
        new Thread("accept") { public void run() {
            while (!s.isClosed()) try { final Socket c = s.accept(); new Thread("conn") { public void run() { serve(c); } }.start(); } catch (IOException e) { if (s.isClosed()) return; }
        } }.start();
        // Addresses change when a hotspot is switched on, so keep checking.
        new Thread("addresses") { public void run() {
            String was = null; Conn to = null;
            while (!s.isClosed()) { String u = urls(); Conn h = host; if (h != null && (h != to || !u.equals(was))) { h.push(frame(URLS, 0, utf(u), 0, utf(u).length), false); was = u; to = h; } try { Thread.sleep(1500); } catch (InterruptedException e) { return; } }
        } }.start();
    }
    public void stop() { try { server.close(); } catch (Exception e) { } for (Conn c : guests.values()) c.close(); Conn h = host; if (h != null) h.close(); }

    /** Every address friends could use, best guess first. */
    public String urls() {
        final List<Object[]> out = new ArrayList<Object[]>();
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!n.isUp() || n.isLoopback()) continue; String name = n.getName().toLowerCase(Locale.ROOT);
                if (name.matches("(rmnet|ccmni|pdp|tun|ppp|clat|v4-|dummy|p2p|usb_rmnet).*")) continue;   // mobile data and VPNs
                for (InetAddress a : Collections.list(n.getInetAddresses())) if (a instanceof Inet4Address && !a.isLinkLocalAddress()) {
                    int score = name.matches("(ap|swlan|softap|wlan1|wlan2|bridge).*") ? 9 : name.startsWith("wlan") ? 5 : 0; if (a.getHostAddress().startsWith("192.168.")) score += 1;
                    out.add(new Object[]{score, "http://" + a.getHostAddress() + ":" + port});
                }
            }
        } catch (Exception e) { }
        Collections.sort(out, new Comparator<Object[]>() { public int compare(Object[] a, Object[] b) { return (Integer) b[0] - (Integer) a[0]; } });
        StringBuilder s = new StringBuilder(); for (Object[] o : out) { if (s.length() > 0) s.append(' '); s.append(o[1]); } return s.toString();
    }

    private void serve(Socket c) {
        try {
            c.setTcpNoDelay(true); c.setSoTimeout(30000);
            InputStream in = new BufferedInputStream(c.getInputStream(), 16384);
            while (true) {
                String req = line(in); if (req == null) break; if (req.isEmpty()) continue;
                Map<String, String> h = new HashMap<String, String>(); String l; int n = 0;
                while ((l = line(in)) != null && !l.isEmpty()) { if (++n > 80) return; int k = l.indexOf(':'); if (k > 0) h.put(l.substring(0, k).trim().toLowerCase(Locale.ROOT), l.substring(k + 1).trim()); }
                String[] p = req.split(" "); if (p.length < 2) return; String path = p[1].split("\\?")[0];
                if ("websocket".equalsIgnoreCase(h.get("upgrade"))) { upgrade(c, in, path, h); return; }
                if (!respond(c.getOutputStream(), path, h)) return;
            }
        } catch (Exception e) { } finally { try { c.close(); } catch (IOException e) { } }
    }
    private boolean respond(OutputStream out, String path, Map<String, String> h) throws IOException {
        String name = path.equals("/") ? "index.html" : path.substring(1); byte[][] f = name.matches("[A-Za-z0-9_-]+\\.[a-z0-9]+") ? file(name) : null;
        if (f == null) { out.write(utf("HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\n\r\n")); out.flush(); return true; }
        boolean gz = f[1] != null && String.valueOf(h.get("accept-encoding")).contains("gzip"); byte[] b = gz ? f[1] : f[0];
        String type = name.endsWith(".html") ? "text/html; charset=utf-8" : name.endsWith(".js") ? "text/javascript; charset=utf-8" : name.endsWith(".css") ? "text/css; charset=utf-8" : name.endsWith(".svg") ? "image/svg+xml" : name.endsWith(".woff2") ? "font/woff2" : name.endsWith(".mp3") ? "audio/mpeg" : name.endsWith(".wasm") ? "application/wasm" : name.endsWith(".json") ? "application/json" : "application/octet-stream";
        out.write(utf("HTTP/1.1 200 OK\r\nContent-Type: " + type + "\r\nCache-Control: no-cache\r\nContent-Length: " + b.length + (gz ? "\r\nContent-Encoding: gzip" : "") + "\r\n\r\n")); out.write(b); out.flush(); return true;
    }
    private byte[][] file(String name) {
        byte[][] f = cache.get(name); if (f != null) return f;
        try {
            InputStream in = files.open(name); ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n; while ((n = in.read(b)) > 0) o.write(b, 0, n); in.close();
            byte[] raw = o.toByteArray(), zip = null; if (!name.matches(".*(woff2|mp3|onnx|bin)")) { ByteArrayOutputStream z = new ByteArrayOutputStream(); GZIPOutputStream g = new GZIPOutputStream(z); g.write(raw); g.close(); zip = z.toByteArray(); }
            f = new byte[][]{raw, zip}; if (raw.length < 20000000) cache.put(name, f); return f;
        } catch (IOException e) { return null; }
    }
    private void upgrade(Socket c, InputStream in, String path, Map<String, String> h) throws Exception {
        boolean isHost = path.equals("/host"); String key = h.get("sec-websocket-key");
        if (key == null || !(isHost ? c.getInetAddress().isLoopbackAddress() : path.equals("/ws"))) return;
        String acc = b64(MessageDigest.getInstance("SHA-1").digest(utf(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")));
        OutputStream out = new BufferedOutputStream(c.getOutputStream(), 8192); out.write(utf("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + acc + "\r\n\r\n")); out.flush();
        c.setSoTimeout(isHost ? 0 : 60000); Conn me = new Conn(c, out);
        if (isHost) { Conn old = host; if (old != null) old.close(); host = me; for (Conn g : guests.values()) me.push(frame(OPEN, g.id, null, 0, 0), false); }
        else synchronized (this) { if (guests.size() >= MAX_CONNS) { me.close(); return; } do { nextId = nextId % 65535 + 1; } while (guests.containsKey(nextId)); me.id = nextId; guests.put(me.id, me); toHost(OPEN, me.id, null); }
        try { read(in, me, isHost); } finally { me.close(); if (isHost) { if (host == me) host = null; } else { guests.remove(me.id); toHost(CLOSE, me.id, null); } }
    }
    private void toHost(int kind, int id, byte[] body) { Conn h = host; if (h != null) h.push(frame(kind, id, body, 0, body == null ? 0 : body.length), false); }

    private void read(InputStream raw, Conn me, boolean isHost) throws IOException {
        DataInputStream in = new DataInputStream(raw); ByteArrayOutputStream part = null; int partOp = 0, max = isHost ? 1 << 20 : 1 << 16;
        while (true) {
            int a = in.readUnsignedByte(), b = in.readUnsignedByte(), op = a & 15; boolean fin = (a & 128) != 0; long len = b & 127;
            if (len == 126) len = in.readUnsignedShort(); else if (len == 127) len = in.readLong(); if (len < 0 || len > max || (b & 128) == 0) return;
            byte[] mask = new byte[4], d = new byte[(int) len]; in.readFully(mask); in.readFully(d); for (int i = 0; i < d.length; i++) d[i] ^= mask[i & 3];
            if (op == 8) return; if (op == 9) { me.push(ws(10, d, 0, d.length), true); continue; } if (op == 10) continue;
            if (op != 0) { if (!fin) { part = new ByteArrayOutputStream(); part.write(d); partOp = op; continue; } }
            else { if (part == null || part.size() + d.length > max) return; part.write(d); if (!fin) continue; d = part.toByteArray(); op = partOp; part = null; }
            if (!isHost) { toHost(op == 1 ? TEXT : BIN, me.id, d); continue; }
            if (d.length < 3) continue; Conn g = guests.get((d[1] & 255) | (d[2] & 255) << 8); if (g == null) continue;
            if (d[0] == CLOSE) g.end(); else g.push(ws(d[0] == TEXT ? 1 : 2, d, 3, d.length - 3), d[0] == BIN);
        }
    }
    static byte[] frame(int kind, int id, byte[] body, int off, int len) { byte[] p = new byte[3 + len]; p[0] = (byte) kind; p[1] = (byte) id; p[2] = (byte) (id >> 8); if (len > 0) System.arraycopy(body, off, p, 3, len); return ws(2, p, 0, p.length); }
    static byte[] ws(int op, byte[] d, int off, int len) {
        int h = len < 126 ? 2 : len < 65536 ? 4 : 10; byte[] o = new byte[h + len]; o[0] = (byte) (128 | op);
        if (h == 2) o[1] = (byte) len; else if (h == 4) { o[1] = 126; o[2] = (byte) (len >> 8); o[3] = (byte) len; } else { o[1] = 127; for (int i = 0; i < 4; i++) o[6 + i] = (byte) (len >> (24 - 8 * i)); }
        System.arraycopy(d, off, o, h, len); return o;
    }

    /** One socket with its own writer thread, so a phone with bad signal never holds up the others. */
    static final class Conn {
        final Socket s; final OutputStream out; final LinkedBlockingQueue<byte[]> q = new LinkedBlockingQueue<byte[]>(600); volatile boolean dead; int id; static final byte[] END = new byte[0];
        Conn(Socket s, OutputStream o) { this.s = s; this.out = o; Thread t = new Thread("write") { public void run() { try { while (!dead) { byte[] b = q.take(); if (b == END) break; out.write(b); if (q.isEmpty()) out.flush(); } out.flush(); } catch (Exception e) { } close(); } }; t.start(); }
        void push(byte[] b, boolean canDrop) { if (dead || (canDrop && q.size() > 6)) return; if (!q.offer(b)) close(); }
        void end() { if (!q.offer(END)) close(); }
        void close() { if (dead) return; dead = true; q.clear(); q.offer(END); try { s.close(); } catch (IOException e) { } }
    }
    private static String line(InputStream in) throws IOException { StringBuilder s = new StringBuilder(); int c; while ((c = in.read()) >= 0) { if (c == '\n') return s.toString(); if (c != '\r') s.append((char) c); if (s.length() > 8192) return null; } return null; }
    static byte[] utf(String s) { try { return s.getBytes("UTF-8"); } catch (UnsupportedEncodingException e) { throw new RuntimeException(e); } }
    static String b64(byte[] d) { String t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"; StringBuilder s = new StringBuilder(); for (int i = 0; i < d.length; i += 3) { int v = (d[i] & 255) << 16 | (i + 1 < d.length ? (d[i + 1] & 255) << 8 : 0) | (i + 2 < d.length ? d[i + 2] & 255 : 0); s.append(t.charAt(v >> 18)).append(t.charAt(v >> 12 & 63)).append(i + 1 < d.length ? t.charAt(v >> 6 & 63) : '=').append(i + 2 < d.length ? t.charAt(v & 63) : '='); } return s.toString(); }
}
