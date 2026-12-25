// Turns the recorded lines into public/voice.bin (small MP3s back to back) and voice.json (where each one is).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; const [, , dir, out] = process.argv, idx = {}, parts = []; let at = 0;
const text = { ...JSON.parse(fs.readFileSync(dir + '/lead.json')), ...JSON.parse(fs.readFileSync(dir + '/pundit.json')) };
for (const id of Object.keys(text)) { const m = execFileSync('ffmpeg', ['-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', `${dir}/${id}.f32`, '-c:a', 'libmp3lame', '-b:a', '40k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], { maxBuffer: 1e8 }); idx[id] = [at, m.length]; at += m.length; parts.push(m); }
fs.writeFileSync(out + '/voice.bin', Buffer.concat(parts)); fs.writeFileSync(out + '/voice.json', JSON.stringify(idx)); console.log(Object.keys(idx).length, 'clips', (at / 1024 | 0) + ' KB');
