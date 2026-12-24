# Renders every race sound from maths, no recordings. Usage: python3 render.py <outdir>
# Loops are built to repeat exactly, so they have no seam. The engine is a turbo V6: three
# firings per crank turn, so 12,000 rpm sings at 600 Hz.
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

def engine(F, load, secs=2.0):
    cyc = F / 6; nc = round(secs * cyc); n = round(nc / cyc * SR); t = np.arange(n) / n * nc   # t counts engine cycles
    t = t + .0022 * wobble(n, 14); amp = np.array([1, .5, 1.3, .66, 1.15, .46]); off = np.array([0, .012, -.008, .01, -.012, .006]) * .55
    x = np.zeros(n); env = np.zeros(n); flutter = 1 + .10 * wobble(n, 90)
    for c in range(6):
        p = (t * 1 - (c + off[c]) / 6) % 1 * 6                                    # firing intervals since this cylinder fired
        s = np.minimum(p / .05, 1); d = np.exp(-p * (6.5 if load else 7)); x += amp[c] * s * d * (1 - 1.5 * np.exp(-((p - .3) / .1) ** 2)); env += amp[c] * s * np.exp(-p * 2.4)
    x -= x.mean(); x *= flutter; x = np.tanh(x * (2.6 if load else 1.2) + .25)  - .24; x -= x.mean()
    noise = R.normal(size=n); noise = shape(noise, lambda h: bell(h, 1700, 1.1) + .5 * bell(h, 520, .6)) ; noise *= (env / env.max()) ** 1.4; noise /= np.sqrt((noise ** 2).mean())
    x /= np.sqrt((x ** 2).mean()); x = x + noise * (.34 if load else .62)
    # pipe and bodywork: the notes that stay put while the revs climb
    x = shape(x, lambda h: hp(h, 110) * lp(h, 5200 if load else 2600, 1) * (.5 + 1.9 * bell(h, 600, .6) + 1.0 * bell(h, 1150, .45) + .9 * bell(h, 2050, .35) + .6 * bell(h, 3500, .35)))
    x /= np.sqrt((x ** 2).mean()); x = np.tanh(x * (1.25 if load else .8))
    rev = cyc * 2; whine = 0
    for mult, a in ((11, .035), (17, .02), (23.5, .014)): m = round(mult * 2 * nc) ; whine = whine + a * np.sin(2 * np.pi * (m / nc) * t + .8 * wobble(n, 30))
    x = x + whine * (1 if load else 1.5)
    if not load:                       # unburnt fuel popping in the exhaust
        for _ in range(int(secs * 9)): i = R.integers(n); m = int(SR * .035); b = R.normal(size=m) * np.exp(-np.arange(m) / SR * 130); x[(i + np.arange(m)) % n] += b * R.uniform(.6, 1.6)
    return norm(x, .17 if load else .11), n / nc and nc * 6 / (n / SR)

def add(name, x, loop=False, **k): clips[name] = (np.asarray(x, float), loop, k)
for i, F in enumerate((150, 250, 360, 470, 590, 740)): x, f = engine(F, True); add(f'on{i}', x, True, f=round(f, 3))
for i, F in enumerate((190, 380, 640)): x, f = engine(F, False); add(f'off{i}', x, True, f=round(f, 3))

def loop(secs, f): n = int(secs * SR); return shape(R.normal(size=n), f)
T = lambda s: np.arange(int(s * SR)) / SR
# tyres: a howl made of a few wandering tones plus rubber hiss
n = int(2 * SR); t = np.arange(n) / n; sq = sum(a * np.sin(2 * np.pi * round(f * 2) * t + 9 * w * wobble(n, 60)) for f, a, w in ((742, 1, 1), (1118, .7, 1.3), (1487, .4, 1.6), (2230, .2, 2))); hiss = loop(2, lambda h: bell(h, 2600, .8)); add('squeal', norm(sq * (1 + .35 * wobble(n, 120)) + hiss / hiss.std() * .7, .13), True)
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
add('crunch', fade(np.tanh(2.2 * (burst(.7, lambda h: bell(h, 1500, 1.2), 11) * .7 + hit(.7, ((62, 2, 13, 1.6), (311, 0, 17, .4), (523, 0, 21, .3), (1217, 0, 15, .2))))) * .8))
gun = np.zeros(int(.9 * SR)); m = int(.55 * SR); tt = T(.55); gun[:m] = np.sign(np.sin(2 * np.pi * np.cumsum(150 + 90 * np.minimum(1, tt * 6)) / SR)) * .5 * np.minimum(1, tt * 40); gun += burst(.9, lambda h: bell(h, 3100, .8), .1) * .5 * (np.arange(len(gun)) < m); gun[m:m + 4000] += burst(4000 / SR, lambda h: bell(h, 1900, .7), 60)[:4000] * 1.4; add('gun', fade(norm(shape(gun, lambda h: hp(h, 180) * lp(h, 6500)), .16)))
def tone(fs, secs, d): t = T(secs); return fade(sum(np.sin(2 * np.pi * f * t) * a for f, a in fs) * np.exp(-t * d) * np.minimum(1, t * 250))
add('light', tone(((440, .5), (880, .16), (1320, .05)), .34, 7)); add('green', tone(((880, .42), (1320, .16), (1760, .12)), .9, 3.4))
add('good', np.concatenate([tone(((f, .4), (2 * f, .1)), .13, 9) for f in (784, 988, 1175)] + [tone(((1568, .4), (3136, .08)), .5, 6)])); add('bad', np.concatenate([tone(((330, .45), (660, .14)), .16, 7), tone(((247, .5), (494, .15)), .4, 6)])); add('tick', tone(((1250, .3), (2500, .1)), .06, 60))
t = T(1.4); ir = R.normal(size=len(t)) * np.exp(-t * 4.6); ir[:int(.012 * SR)] *= .2
for d, a in ((.021, 5), (.047, 3.4), (.083, 2.4), (.131, 1.5)): ir[int(d * SR)] += a
add('room', fade(shape(ir, lambda h: hp(h, 200) * lp(h, 3800, 1)) * .25))

PAD = .12; out, idx, at = [], {}, 0.0
for k, (x, lp_, extra) in clips.items():
    p = int(PAD * SR); y = np.concatenate([x[-p:], x, x[:p]]) if lp_ else np.concatenate([np.zeros(p), x, np.zeros(p)]); out.append(y); idx[k] = [round(at + PAD, 6), round(len(x) / SR, 6)] + ([extra['f']] if 'f' in extra else []); at += len(y) / SR
y = np.concatenate(out); print(f'{len(clips)} sounds, {at:.1f} s, peak {np.abs(y).max():.2f}'); D = sys.argv[1]
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '112k', D + '/sounds.mp3'], input=np.clip(y, -1, 1).astype('float32').tobytes(), check=True); json.dump(idx, open(D + '/sounds.json', 'w'))
if len(sys.argv) > 2:                  # report, to compare against a reference
    for k in idx:
        x, l, _ = clips[k]; h = np.fft.rfftfreq(len(x), 1 / SR); P = np.abs(np.fft.rfft(x)) ** 2; b = [P[(h >= a) & (h < c)].sum() / P.sum() for a, c in ((0, 150), (150, 500), (500, 1500), (1500, 5000), (5000, 3e4))]; seam = abs(x[0] - x[-1]) / (np.abs(np.diff(x)).max() + 1e-9)
        pk = sorted(range(1, len(P) - 1), key=lambda i: -P[i])[:1]; print(f'{k:7} {len(x)/SR:.2f}s centroid {int((P*h).sum()/P.sum()):5} peak {int(h[pk[0]]):5}', '/'.join(f'{int(v*100):2}' for v in b), f'seam {seam:.2f}' if l else '', 'max %.2f' % np.abs(x).max())
    for k in idx:
        if k.startswith('on'): x, _, e = clips[k]; P = np.abs(np.fft.rfft(x)); q = lambda f: 20 * np.log10(P[max(0, round((f - 4) * len(x) / SR)):round((f + 4) * len(x) / SR) + 1].max()); print(k, 'harmonics dB from firing note:', [round(q(e['f'] * m) - q(e['f'])) for m in (1 / 3, .5, 1, 1.5, 2, 3, 4, 5)])
