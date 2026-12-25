// Pre-records the lead commentator. Usage: node tools/voice/lead.mjs <kitten-dir> <outdir>
import * as ort from 'onnxruntime-web/wasm'; import fs from 'node:fs';
import { speak } from '../../src/client/tts-core.js'; import { NAMED, LEAD, BOT_NAMES } from '../../src/client/lines.js';
const [, , dir, out] = process.argv; fs.mkdirSync(out, { recursive: true }); ort.env.wasm.numThreads = 1;
const s = await ort.InferenceSession.create(fs.readFileSync(dir + '/model.fp16.onnx')), b = fs.readFileSync(dir + '/voices.bin'), style = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + 1024));
const jobs = []; for (const k in LEAD) LEAD[k].forEach((t, i) => jobs.push([`L.${k}.${i}`, t])); for (const k in NAMED) NAMED[k].forEach((t, i) => BOT_NAMES.forEach(n => jobs.push([`N.${k}.${i}.${n}`, t.replaceAll('{n}', n)])));
const text = {}; for (const [id, t] of jobs) { text[id] = t; if (fs.existsSync(`${out}/${id}.f32`)) continue; const x = await speak(ort, s, style, t, 1.08); fs.writeFileSync(`${out}/${id}.f32`, Buffer.from(x.buffer, x.byteOffset, x.length * 4)); }
fs.writeFileSync(out + '/lead.json', JSON.stringify(text)); console.log(jobs.length, 'lines');
