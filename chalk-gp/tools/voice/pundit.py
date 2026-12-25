# Pre-records the second voice with Kokoro. Usage: python3 pundit.py lines.json kokoro.onnx voices.bin outdir
import json, sys, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro(sys.argv[2], sys.argv[3]); out = sys.argv[4]; text = {}
for key, lines in json.load(open(sys.argv[1])).items():
    for i, t in enumerate(lines):
        x, sr = k.create(t, voice='bm_george', speed=1.05, lang='en-gb'); assert sr == 24000
        r = np.sqrt((x ** 2).mean()); x = np.tanh(x * min(.15 / r, 6) * 1.1) * .92; a = np.nonzero(np.abs(x) > .012)[0]; x = x[max(0, a[0] - 480):a[-1] + 1800]
        x.astype('float32').tofile(f'{out}/P.{key}.{i}.f32'); text[f'P.{key}.{i}'] = t
json.dump(text, open(out + '/pundit.json', 'w')); print(len(text), 'lines')
