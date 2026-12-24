#!/usr/bin/env python3
"""Renders the theme to src/client/theme-calm.mp3 and theme-drive.mp3, plus dist/chalk-gp-theme.mp3 to listen to.
Needs: npm install, playwright with chromium, numpy, ffmpeg."""
import base64, os, subprocess, tempfile, wave
import numpy as np
from playwright.sync_api import sync_playwright
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); RATE = 44100; tmp = tempfile.mkdtemp(); js = tmp + '/t.js'
entry = f"import {{render,LENGTH}} from '{root}/tools/theme/theme.js';window.len=LENGTH;window.go=async l=>{{const b=await render(l,{RATE},2),o=[];for(let c=0;c<2;c++){{const u=new Uint8Array(b.getChannelData(c).slice(0,Math.round(LENGTH*{RATE})).buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(0,u.subarray(i,i+32768));o.push(btoa(s))}}return o}}"
subprocess.run([root + '/node_modules/.bin/esbuild', '--bundle', '--outfile=' + js], input=entry.encode(), cwd=root, check=True, stderr=subprocess.DEVNULL)
S = {}
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('about:blank'); g.add_script_tag(path=js)
    for k in ('calm', 'drive'): S[k] = np.stack([np.frombuffer(base64.b64decode(x), '<f4') for x in g.evaluate('l=>go(l)', k)], 1)
    b.close()
k = .62 / np.percentile(abs(S['calm'] + S['drive']), 99.7); soft = lambda x: np.tanh(x * 1.25) / 1.25
S = {n: soft(x * k * 1.15) for n, x in S.items()}
def save(name, x, rate='96k', *extra):
    f = wave.open(tmp + '/a.wav', 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(RATE); f.writeframes((np.clip(x, -1, 1) * 32700).astype('<i2').tobytes()); f.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp + '/a.wav', *extra, '-b:a', rate, name], check=True); print(os.path.relpath(name, root), os.path.getsize(name) // 1024, 'KB')
# Encoders pad files by unknown amounts, so each layer carries extra music on both sides and
# the game loops an exact length inside it: wherever the cut lands, the seam is inaudible.
pad = RATE // 2
for n, x in S.items(): save(f'{root}/src/client/theme-{n}.mp3', np.concatenate([x[-pad:], x, x[:pad]]))
q = len(S['calm']) // 4; full = np.concatenate([S['calm'][:q], S['calm'] + S['drive'], (S['calm'] + S['drive'])[:q * 3], S['calm'][q*3:q*3+q//2]]); full[-RATE * 3:] *= np.linspace(1, 0, RATE * 3)[:, None]
os.makedirs(root + '/dist', exist_ok=True); save(root + '/dist/chalk-gp-theme.mp3', soft(full) , '192k', '-metadata', 'title=Chalk GP Theme')
m = S['calm'] + S['drive']
for n, x in (('calm', S['calm']), ('drive', S['drive']), ('race', m)):
    f = abs(np.fft.rfft(x.mean(1))) ** 2; fr = np.fft.rfftfreq(len(x), 1 / RATE); print(n, 'peak %.2f' % abs(x).max(), 'sections', [round(float(np.sqrt((q ** 2).mean())), 3) for q in np.array_split(x, 4)], {a: round(float(f[(fr >= a) & (fr < z)].sum() / f.sum()), 2) for a, z in ((20, 80), (80, 250), (250, 2000), (2000, 6000), (6000, 16000))}, 'seam %.4f vs %.4f' % (abs(x[0] - x[-1]).max(), abs(np.diff(x[:4410], axis=0)).max()))
