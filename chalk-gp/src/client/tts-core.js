// Text to speech with Kitten TTS nano (24 MB, Apache 2.0). Shared by the page's voice worker
// and by tools/voice, which pre-records the stock lines.
import { phonemize } from 'phonemizer';
const SYM = '$;:,.!?¡¿—…"«»“” ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzɑɐɒæɓʙβɔɕçɗɖðʤəɘɚɛɜɝɞɟʄɡɠɢʛɦɧħɥʜɨɪʝɭɬɫɮʟɱɯɰŋɳɲɴøɵɸθœɶʘɹɺɾɻʀʁɽʂʃʈʧʉʊʋⱱʌɣɤʍχʎʏʑʐʒʔʡʕʢǀǁǂǃˈˌːˑʼʴʰʱʲʷˠˤ˞↓↑→↗↘’̩‘ᵻ';
const ID = new Map([...SYM].map((c, i) => [c, i]));
export const RATE = 24000;
// Words the model says better when spelled another way.
const SAY = [[/chequered/gi, 'checkered'], [/tyre/gi, 'tire'], [/Okafor/g, 'Oh-kahfor'], [/Haddad/g, 'Hadad'], [/Moreau/g, 'Moroe'], [/Lindqvist/g, 'Lind-quist']];
export async function toIds(text) {
  for (const [a, b] of SAY) text = text.replace(a, b);
  let out = ''; for (const part of text.match(/[^,.!?;:]+|[,.!?;:]+/g) || []) out += /^[,.!?;:]/.test(part) ? part[0] + ' ' : (await phonemize(part.trim(), 'en-us')).join(' ');
  return [0, ...[...out.trim()].map(c => ID.get(c)).filter(v => v !== undefined), 0];
}
// Trims the silence the model leaves at both ends and levels the loudness.
export function tidy(x) {
  let a = 0, b = x.length - 1; while (a < b && Math.abs(x[a]) < .012) a++; while (b > a && Math.abs(x[b]) < .012) b--; const y = x.slice(Math.max(0, a - 480), Math.min(x.length, b + 1400));
  let e = 0, m = 0; for (const v of y) { e += v * v; m = Math.max(m, Math.abs(v)); } const k = Math.min(.17 / (Math.sqrt(e / y.length) || 1), 3 / (m || 1)); for (let i = 0; i < y.length; i++) y[i] = Math.tanh(y[i] * k * 1.15) * .92; for (let i = 0; i < 240 && i < y.length; i++) { y[i] *= i / 240; y[y.length - 1 - i] *= i / 240; } return y;
}
export async function speak(ort, session, style, text, speed) {
  const ids = await toIds(text), r = await session.run({ input_ids: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]), style: new ort.Tensor('float32', style, [1, 256]), speed: new ort.Tensor('float32', [speed], [1]) });
  return tidy(r.waveform.data);
}
