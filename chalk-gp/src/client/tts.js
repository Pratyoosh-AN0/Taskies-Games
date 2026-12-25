// Voice worker: loads the small speech model once and speaks lines with a player's name in them.
import * as ort from 'onnxruntime-web/wasm';
import { speak } from './tts-core.js';
let ready = null, style; const queue = []; let busy = false;
const get = async (u, label) => {
  const r = await fetch(u); if (!r.ok) throw Error(u); const size = +r.headers.get('content-length') || 0; if (!r.body || !size || r.headers.get('content-encoding')) return new Uint8Array(await r.arrayBuffer());
  const out = new Uint8Array(size), rd = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; if (n + value.length > size) throw Error('size'); out.set(value, n); n += value.length; self.postMessage({ t: 'load', label, p: n / size }); } return out;
};
const boot = () => ready ||= (async () => {
  const [wasm, model, voice] = await Promise.all([get('ort.wasm', 'engine'), get('kitten.onnx', 'model'), get('kitten-voice.bin', 'voice')]);
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = wasm; ort.env.logLevel = 'error'; style = new Float32Array(voice.buffer, 0, 256); return ort.InferenceSession.create(model);
})();
async function run() {
  if (busy) return; busy = true;
  try { const s = await boot(); self.postMessage({ t: 'ready' }); while (queue.length) { const j = queue.shift(), x = await speak(ort, s, style, j.text, 1.08); self.postMessage({ t: 'clip', id: j.id, x }, [x.buffer]); await new Promise(r => setTimeout(r, 15)); } } catch (e) { queue.length = 0; self.postMessage({ t: 'fail', msg: String(e?.message || e) }); }
  busy = false;
}
self.onmessage = e => { if (e.data.clear) queue.length = 0; if (e.data.jobs) queue.push(...e.data.jobs); run(); };
