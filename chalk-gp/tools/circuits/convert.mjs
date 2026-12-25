// Turns real circuit outlines into src/shared/circuits.js. Run once by hand, commit the result:
//   git clone --depth 1 https://github.com/bacinger/f1-circuits.git ../f1-circuits-data
//   node tools/circuits/convert.mjs ../f1-circuits-data/circuits
// Outlines: bacinger/f1-circuits, MIT, (c) Tomislav Bacinger. Our names are invented.
import fs from 'fs'; import path from 'path'; import { buildTrack } from '../../src/shared/track.js';
// source id: [our name, country, setting, street circuit?, one line, optional enlargement]
const LIST = {
  'be-1925': ['Ardenne Forest', 'Belgium', 'forest', 0, 'Long, fast and up through the trees'],
  'it-1922': ['Royal Park', 'Italy', 'forest', 0, 'Flat out between chicanes'],
  'gb-1948': ['Bomber Field', 'United Kingdom', 'country', 0, 'An old airfield, all fast sweeps'],
  'mc-1929': ['Harbour Steps', 'Monaco', 'town', 1, 'Walls, a famous hairpin, no room', 1.34],
  'jp-1962': ['Figure of Eight', 'Japan', 'hills', 0, 'Crosses over itself on a bridge'],
  'de-1927': ['Castle Ring', 'Germany', 'forest', 0, 'Hairpin, sweeps and a last chicane'],
  'de-1932': ['Pine Stadium', 'Germany', 'forest', 0, 'Long blast, then a tight stadium'],
  'nl-1948': ['Dune Run', 'Netherlands', 'coast', 0, 'Narrow and quick through the dunes'],
  'br-1940': ['Two Lakes', 'Brazil', 'hills', 0, 'Short, busy and backwards'],
  'br-1977': ['Lagoon Park', 'Brazil', 'coast', 0, 'Hot, flat and hard on brakes'],
  'ar-1952': ['Pampas Park', 'Argentina', 'country', 0, 'A tight infield and one big straight'],
  'at-1969': ['Alpine Bowl', 'Austria', 'hills', 0, 'Few corners, all of them matter'],
  'hu-1986': ['Goulash Bowl', 'Hungary', 'hills', 0, 'Corner after corner, nowhere to pass'],
  'es-1991': ['Montana Catalana', 'Spain', 'country', 0, 'A bit of everything'],
  'es-2026': ['Capital Fair', 'Spain', 'town', 1, 'Half street, half banked bowl'],
  'fr-1960': ['Loire Copy', 'France', 'country', 0, 'Smooth, wide and full of tricks'],
  'fr-1969': ['Mistral Plain', 'France', 'coast', 0, 'One long windy straight'],
  'it-1914': ['Tuscan Rollers', 'Italy', 'hills', 0, 'Fast left-rights over the hills'],
  'it-1953': ['Old River', 'Italy', 'country', 0, 'Narrow, historic, unforgiving'],
  'pt-1972': ['Atlantic Bend', 'Portugal', 'coast', 0, 'A long last corner onto the straight'],
  'pt-2008': ['Rollercoaster Bay', 'Portugal', 'hills', 0, 'Blind corners everywhere'],
  'tr-2005': ['Bosphorus Eight', 'Turkey', 'hills', 0, 'One endless left hander'],
  'mx-1962': ['Thin Air Park', 'Mexico', 'town', 0, 'Huge straight, stadium finish'],
  'ca-1978': ['Island Wall', 'Canada', 'coast', 1, 'Straights, chicanes and a hairpin'],
  'us-1956': ['Finger Lakes', 'United States', 'forest', 0, 'Fast esses in autumn woods'],
  'us-1909': ['Brickyard Infield', 'United States', 'town', 0, 'Half an oval, half a maze'],
  'us-2012': ['Lone Star Climb', 'United States', 'country', 0, 'Big first corner, long back straight'],
  'us-2022': ['Stadium Marina', 'United States', 'town', 1, 'Fast sweeps round a car park'],
  'us-2023': ['Neon Boulevard', 'United States', 'town', 1, 'Two kilometres flat out at night'],
  'au-1953': ['Black Swan Lake', 'Australia', 'coast', 1, 'Park roads round a lake'],
  'za-1961': ['Highveld Ring', 'South Africa', 'country', 0, 'High, dry and flowing'],
  'my-1999': ['Monsoon Park', 'Malaysia', 'forest', 0, 'Two straights joined by a hairpin'],
  'cn-2004': ['Snail Shell', 'China', 'town', 0, 'The first corner never ends'],
  'sg-2008': ['Lantern Bay', 'Singapore', 'town', 1, 'Right angles between towers'],
  'az-2016': ['Old Wall City', 'Azerbaijan', 'town', 1, 'A castle, then two kilometres flat'],
  'ru-2014': ['Medal Park', 'Russia', 'coast', 1, 'Right angles round a plaza'],
  'sa-2021': ['Corniche Sprint', 'Saudi Arabia', 'coast', 1, 'The fastest street circuit here'],
  'bh-2002': ['Desert Lights', 'Bahrain', 'coast', 0, 'Heavy braking, heavy traction'],
  'qa-2004': ['Pearl Sweep', 'Qatar', 'coast', 0, 'Quick corners one after another'],
  'ae-2009': ['Twilight Marina', 'United Arab Emirates', 'coast', 0, 'Marina, hotel and a long chase'],
};
const BACKWARDS = ['sg-2008', 'fr-1969'];   // the source lists these two against race direction
const dir = process.argv[2], out = []; let bad = 0;
// Joins survey points with a curve that does not overshoot, one point every 12 m.
function smoothOutline(q) { const P = [], n = q.length, D = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6; for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => q[(i + k + n) % n]), l = D(b, c), l0 = D(a, b), l1 = D(c, d), T = (x, y, z, u, v) => [0, 1].map(k => ((y[k] - x[k]) / u * v + (z[k] - y[k]) / v * u) / (u + v) * l), s = T(a, b, c, l0, l), e = T(b, c, d, l, l1), m = Math.max(1, Math.round(l / 12)); for (let k = 0; k < m; k++) { const t = k / m, h = [2 * t ** 3 - 3 * t * t + 1, t ** 3 - 2 * t * t + t, 3 * t * t - 2 * t ** 3, t ** 3 - t * t]; P.push([0, 1].map(z => h[0] * b[z] + h[1] * s[z] + h[2] * c[z] + h[3] * e[z])); } } return P; }
function thin(p, tol) { const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]]; while (st.length) { const [a, b] = st.pop(), [x, y] = p[a], dx = p[b][0] - x, dy = p[b][1] - y, l = Math.hypot(dx, dy) || 1; let m = tol, k = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs((p[i][0] - x) * dy - (p[i][1] - y) * dx) / l; if (d > m) { m = d; k = i; } } if (k > 0) { keep[k] = 1; st.push([a, k], [k, b]); } } return p.filter((_, i) => keep[i]); }
for (const [src, [name, country, env, street, desc, big = 1]] of Object.entries(LIST)) {
  const f = JSON.parse(fs.readFileSync(path.join(dir, src + '.geojson'))).features[0], c = f.geometry.coordinates.slice(0, -1), _ = BACKWARDS.includes(src) && c.reverse(), la = c[0][1] * Math.PI / 180, p = c.map(([x, y]) => [x * 111320 * Math.cos(la), -y * 110574]);
  let L = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); }); const k = f.properties.length / L * big, mid = z => (Math.min(...p.map(a => a[z])) + Math.max(...p.map(a => a[z]))) / 2, mx = mid(0), my = mid(1), q = p.map(a => [(a[0] - mx) * k, (a[1] - my) * k]);
  const pts = thin(smoothOutline(q), .7).map(a => a.map(Math.round)), b = buildTrack(pts, false, 0, 1); if (!b.ok) { console.log('REFUSED', src, b.msg); bad++; continue; }
  const t = b.track, R = Array.from({ length: t.n }, (_, i) => b.map(t.x[i], t.z[i])), off = Math.max(...q.map(a => Math.min(...R.map(z => Math.hypot(z[0] - a[0], z[1] - a[1]))))), want = f.properties.length * big, ok = off < 9 && Math.abs(t.len - want) / want < .02 && !b.notes.untangled.length; if (!ok) bad++;
  console.log(ok ? 'ok ' : 'BAD', src, name.padEnd(20), `${t.len | 0} m of ${want | 0}`, `worst gap ${off.toFixed(1)} m`, `points ${pts.length}`);
  out.push({ id: 'g-' + src, name, country, env, street: street || undefined, desc, m: 1, pts, len: Math.round(t.len), corners: t.corners, bridges: t.bridges, straight: t.straight });
}
fs.writeFileSync(new URL('../../src/shared/circuits.js', import.meta.url), '// Made by tools/circuits/convert.mjs. Do not edit by hand.\n// Outlines from bacinger/f1-circuits, MIT, (c) 2019-2025 Tomislav Bacinger. Names are ours.\nexport const CIRCUITS = [\n' + out.map(o => '  ' + JSON.stringify(o)).join(',\n') + '\n];\n');
console.log(out.length, 'circuits,', bad, 'problems'); process.exit(bad ? 1 : 0);
