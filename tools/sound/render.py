# Renders every race sound from maths, no recordings. Usage: python3 render.py <outdir>
# Loops are built to repeat exactly, so they have no seam. The engine is a V10,
# so 18,000 rpm screams at 1,500 Hz. Everything is stereo.
import json, subprocess, sys, numpy as np
SR = 44100; R = np.random.default_rng(5); clips = {}
def shape(x, f):                       # circular filter: f(hz) -> gain
    return np.fft.irfft(np.fft.rfft(x) * f(np.fft.rfftfreq(len(x), 1 / SR)), len(x))
def bell(h, c, w): return np.exp(-(np.log2(np.maximum(h, 1) / c) / w) ** 2)
def lp(h, c, o=2): return 1 / np.sqrt(1 + (h / c) ** (2 * o))
def hp(h, c, o=2): return 1 - lp(h, c, o) if o == 1 else 1 / np.sqrt(1 + (c / np.maximum(h, .1)) ** (2 * o))
def norm(x, rms=.16): x = x * rms / np.sqrt((x ** 2).mean()); return np.tanh(x * 1.1) / 1.1
def wobble(n, k):                      # slow random curve that joins up with itself
    f = np.zeros(n // 2 + 1, complex); f[1:k] = R.normal(size=k - 1) + 1j * R.normal(size=k - 1); y = np.fft.irfft(f, n); return y / np.abs(y).max()

def engine(rev, load, secs=2.0):
    # A screaming V10: five firings per crank turn. Ten cylinders that never fire quite alike give the
    # growl under the scream, and the two banks sit left and right of you.
    cyc = rev / 2; nc = round(secs * cyc); n = round(nc / cyc * SR); base = np.arange(n) / n * nc; base = base + .0016 * wobble(n, 12)
    amp = np.array([1, .62, 1.22, .5, 1.12, .74, 1.3, .56, .94, .7]); late = R.normal(size=10) * .035; k = np.floor(base).astype(int) % nc; jit = 1 + R.normal(size=(nc, 10)) * (.045 if load else .1); chans = []
    for side in (0, 1):
        x = np.zeros(n); env = np.zeros(n)
        for c in range(10):
            g = 1 if c % 2 == side else .42; p = (base - (c + late[c]) / 10) % 1 * 10; a = amp[c] * g * jit[np.floor(base - (c + late[c]) / 10).astype(int) % nc, c]
            rise = np.minimum(p / .06, 1); x += a * rise * np.exp(-p * (4.2 if load else 5.5)) * (1 - 1.7 * np.exp(-((p - .42) / .13) ** 2)); env += a * rise * np.exp(-p * 1.6)
        x -= x.mean(); x /= x.std(); x = np.tanh(x * (3.4 if load else 1.5) + .35) - .33; x -= x.mean()
        roar = R.normal(size=n); roar = shape(roar, lambda h: bell(h, 950, 1.0) + .8 * bell(h, 2700, .7) + .4 * bell(h, 5200, .5)); roar *= np.clip(env / env.max(), 0, None) ** 1.7; roar /= roar.std(); x = x / x.std() + roar * (.1 if load else .16)
        f0 = 1 + .05 * (side - .5)                                                  # each exhaust has its own note
        x = shape(x, lambda h: hp(h, 70) * (lp(h, 7800, 1) if load else lp(h, 3000, 1)) * (.42 + 1.1 * bell(h, 210 * f0, .7) + 1.5 * bell(h, 640 * f0, .5) + 1.5 * bell(h, 1380 * f0, .42) + 1.55 * bell(h, 2900 * f0, .4) + .8 * bell(h, 4700 * f0, .35)))
        x /= x.std(); x = np.tanh(x * (1.9 if load else 1.0))                       # the pipe itself overloads
        for mult, a in ((1, .30), (2, .14)): x = x + a * np.sin(2 * np.pi * 2 * mult * base + side * .9) * (1 if load else .6)   # the block shaking at crank speed
        for mult, a in ((21, .035), (33.5, .02)): x = x + a * np.sin(2 * np.pi * (round(mult * 2 * nc) / nc) * base + .7 * wobble(n, 26) + side)
        chans.append(x)
    if not load:                       # fuel going off in the exhaust on the overrun
        for _ in range(int(secs * 3)): i = R.integers(n); m = int(SR * .045); b = R.normal(size=m) * np.exp(-np.arange(m) / SR * 95) + 1.2 * np.sin(2 * np.pi * 120 * np.arange(m) / SR) * np.exp(-np.arange(m) / SR * 60); g = R.uniform(.5, 1.3); w = R.uniform(.5, 1); chans[0][(i + np.arange(m)) % n] += b * g * w; chans[1][(i + np.arange(m)) % n] += b * g * (1.5 - w)
    x = np.stack(chans); x = x * (.24 if load else .15) / np.sqrt((x ** 2).mean()); return np.tanh(x * 1.15) / 1.15, 2 * nc / (n / SR)

def add(name, x, loop=False, **k):
    x = np.asarray(x, float)
    if x.ndim == 1: x = np.stack([x, np.roll(x, len(x) // 2 + 137) if loop and name != 'kerb' else x])
    clips[name] = (x, loop, k)
for i, F in enumerate((88, 122, 160, 202, 248, 300)): x, f = engine(F, True); add(f'on{i}', x, True, f=round(f, 3))
for i, F in enumerate((100, 180, 280)): x, f = engine(F, False); add(f'off{i}', x, True, f=round(f, 3))

def loop(secs, f): n = int(secs * SR); return shape(R.normal(size=n), f)
T = lambda s: np.arange(int(s * SR)) / SR
# tyres: a howl made of a few wandering tones plus rubber hiss
n = int(2 * SR); t = np.arange(n) / n; sq = sum(a * np.sin(2 * np.pi * round(f * 2) * t + 9 * w * wobble(n, 60)) for f, a, w in ((742, 1, 1), (1118, .7, 1.3), (1487, .4, 1.6), (2230, .2, 2))); hiss = loop(2, lambda h: bell(h, 2600, .8)); add('squeal', norm(sq * (1 + .35 * wobble(n, 120)) + hiss / hiss.std() * .45, .15), True)
# kerb: ribs hitting the tyre, rate follows speed
n = int(1 * SR); k = np.zeros(n); per = n // 24
for i in range(24): m = per; k[i * per:(i + 1) * per] += np.exp(-np.arange(m) / SR * 95) * np.sin(2 * np.pi * 88 * np.arange(m) / SR) * R.uniform(.85, 1.15) + np.exp(-np.arange(m) / SR * 220) * R.normal(size=m) * .35
add('kerb', norm(shape(k, lambda h: hp(h, 45) * lp(h, 2400)), .2), True)
g = loop(2, lambda h: bell(h, 900, 1.3)); g *= .5 + np.abs(loop(2, lambda h: bell(h, 38, .6)) * 60 / 1); add('dirt', norm(g, .17), True)
add('wind', norm(loop(3, lambda h: bell(h, 420, 1.1) + .25 * bell(h, 1500, 1)) * (1 + .25 * wobble(3 * SR, 12)), .12), True)
r = loop(3, lambda h: bell(h, 5200, .9) + .35 * bell(h, 900, 1.2)) ; d = np.zeros(3 * SR)
for _ in range(700): i = R.integers(len(d)); m = 300; d[(i + np.arange(m)) % len(d)] += np.sin(2 * np.pi * R.uniform(1400, 5200) * np.arange(m) / SR) * np.exp(-np.arange(m) / 45) * R.uniform(.2, 1)
add('rain', norm(r / r.std() + d * 2.2, .1), True); add('spray', norm(loop(2, lambda h: bell(h, 2300, 1) + .5 * bell(h, 6000, .8)) * (1 + .3 * wobble(2 * SR, 80)), .12), True)
# crowd: many voices blurred together
n = 4 * SR; cr = np.zeros(n)
for _ in range(60): f0 = R.uniform(190, 520); a = np.clip(wobble(n, 14), 0, None); ph = np.arange(n) / n * round(f0 * 4) * 2 * np.pi + 5 * wobble(n, 20); cr += a * sum(np.sin(ph * h) / h ** 1.1 for h in (1, 2, 3, 4))
b = loop(4, lambda h: bell(h, 850, .9)); add('crowd', norm(shape(cr / cr.std(), lambda h: bell(h, 900, 1.2)) * 2 + b / b.std() * .55, .12), True)

# one-shots
def hit(secs, parts): t = T(secs); return sum(a * np.sin(2 * np.pi * (f * t + b * (1 - np.exp(-t * 30)))) * np.exp(-t * d) for f, b, d, a in parts)
def burst(secs, f, d): x = R.normal(size=int(secs * SR)); x = shape(x, f); return x / x.std() * np.exp(-T(secs) * d)
fade = lambda x: x * np.minimum(1, np.minimum(np.arange(len(x)) / 60, np.arange(len(x))[::-1] / 400))
add('up', fade(np.tanh(1.8 * (burst(.16, lambda h: bell(h, 700, 1), 42) + hit(.16, ((130, 1.2, 34, 1.3),)))) * .75))
add('down', fade(np.tanh(1.6 * (burst(.2, lambda h: bell(h, 420, .9), 30) + hit(.2, ((95, 1.5, 26, 1.1),)))) * .6))
for i in range(3): x = np.zeros(int(.42 * SR)); [x.__setitem__(slice(j, j + 1800), x[j:j + 1800] + (burst(.05, lambda h: bell(h, 620 + 260 * i, 1), 95)[:1800] * R.uniform(.5, 1.2))) for j in (R.integers(0, int(.36 * SR) - 1800, 5 + i))]; add(f'pop{i}', fade(np.tanh(x * 1.6) * .6))
def crash(secs, low, bright, bits):     # the thump, the carbon tearing, then the pieces landing
    n = int(secs * SR); x = hit(secs, ((low, 3, 9, 1.7), (low * 1.9, 2, 14, .9), (311, 0, 16, .35), (743, 0, 21, .3), (1730, 0, 18, .22))) + burst(secs, lambda h: bell(h, bright, 1.3), 9) * .9
    for _ in range(bits): i = int(R.uniform(.03, .85) ** 1.4 * (n - 3000)); m = 2600; x[i:i + m] += burst(m / SR, lambda h: bell(h, R.uniform(1800, 5200), .5), 130)[:m] * R.uniform(.2, .9) * (1 - i / n)
    return fade(np.tanh(2.6 * x) * .85)
add('crunch', crash(.9, 58, 1500, 14)); add('bump', crash(.35, 74, 900, 2) * .8); add('smash', crash(1.5, 46, 1900, 34))
n = 2 * SR; m = np.arange(n) / n; sc = loop(2, lambda h: bell(h, 3300, .7) + .6 * bell(h, 1150, .5)); sc = sc / sc.std() * (.6 + .8 * np.abs(wobble(n, 300))) + sum(a * np.sin(2 * np.pi * round(f * 2) * m + 6 * wobble(n, 90)) for f, a in ((1840, .5), (2710, .4), (4150, .25))); add('scrape', norm(sc, .19), True)
def tone(fs, secs, d): t = T(secs); return fade(sum(np.sin(2 * np.pi * f * t) * a for f, a in fs) * np.exp(-t * d) * np.minimum(1, t * 250))
add('light', tone(((440, .5), (880, .16), (1320, .05)), .34, 7)); add('green', tone(((880, .42), (1320, .16), (1760, .12)), .9, 3.4))
add('good', np.concatenate([tone(((f, .4), (2 * f, .1)), .13, 9) for f in (784, 988, 1175)] + [tone(((1568, .4), (3136, .08)), .5, 6)])); add('bad', np.concatenate([tone(((330, .45), (660, .14)), .16, 7), tone(((247, .5), (494, .15)), .4, 6)])); add('tick', tone(((1250, .3), (2500, .1)), .06, 60))
t = T(1.4); ir = R.normal(size=len(t)) * np.exp(-t * 4.6); ir[:int(.012 * SR)] *= .2
for d, a in ((.021, 5), (.047, 3.4), (.083, 2.4), (.131, 1.5)): ir[int(d * SR)] += a
add('room', fade(shape(ir, lambda h: hp(h, 200) * lp(h, 3800, 1)) * .25))

PAD = .12; out, idx, at = [], {}, 0.0
for k, (x, lp_, extra) in clips.items():
    p = int(PAD * SR); z = np.zeros((2, p)); y = np.concatenate([x[:, -p:], x, x[:, :p]] if lp_ else [z, x, z], 1); out.append(y); idx[k] = [round(at + PAD, 6), round(x.shape[1] / SR, 6)] + ([extra['f']] if 'f' in extra else []); at += y.shape[1] / SR
y = np.concatenate(out, 1); print(f'{len(clips)} sounds, {at:.1f} s, peak {np.abs(y).max():.2f}'); D = sys.argv[1]
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '160k', D + '/sounds.mp3'], input=np.clip(y, -1, 1).T.astype('float32').tobytes(), check=True); json.dump(idx, open(D + '/sounds.json', 'w'))
if len(sys.argv) > 2:                  # report, to compare against a reference
    for k in idx:
        x, l, _ = clips[k]; x = x[0]; h = np.fft.rfftfreq(len(x), 1 / SR); P = np.abs(np.fft.rfft(x)) ** 2; b = [P[(h >= a) & (h < c)].sum() / P.sum() for a, c in ((0, 150), (150, 500), (500, 1500), (1500, 5000), (5000, 3e4))]; seam = abs(x[0] - x[-1]) / (np.abs(np.diff(x)).max() + 1e-9)
        pk = sorted(range(1, len(P) - 1), key=lambda i: -P[i])[:1]; print(f'{k:7} {len(x)/SR:.2f}s centroid {int((P*h).sum()/P.sum()):5} peak {int(h[pk[0]]):5}', '/'.join(f'{int(v*100):2}' for v in b), f'seam {seam:.2f}' if l else '', 'max %.2f' % np.abs(x).max())
    for k in idx:
        if k.startswith('on'): x, _, e = clips[k]; x = x[0]; P = np.abs(np.fft.rfft(x)); q = lambda f: 20 * np.log10(P[max(0, round((f - 4) * len(x) / SR)):round((f + 4) * len(x) / SR) + 1].max()); print(k, 'harmonics dB from crank note:', [round(q(e['f'] * m) - q(e['f'])) for m in (.5, 1, 2.5, 5, 7.5, 10, 15, 20)])
