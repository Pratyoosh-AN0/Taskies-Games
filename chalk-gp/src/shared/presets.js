// Ready-made circuits, so nobody has to draw before the first race.
import { CIRCUITS } from './circuits.js';
const curve = p => { const o = [], n = p.length; for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => p[(i + k + n) % n]); for (let t = 0; t < 1; t += .1) o.push([0, 1].map(k => Math.round(.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)))); } return o; };
export const PRESETS = [
  { id: 'p1', name: 'Kite Bay', env: 'coast', desc: 'Fast sweeps along the sea', pts: curve([[120, 420], [420, 430], [720, 420], [880, 330], [860, 180], [700, 110], [560, 190], [420, 230], [280, 120], [120, 140], [50, 280]]) },
  { id: 'p2', name: 'Shoelace', env: 'country', desc: 'Crosses over itself on a bridge', pts: curve([[80, 470], [300, 400], [520, 270], [740, 120], [900, 110], [950, 260], [860, 420], [700, 430], [520, 270], [330, 110], [130, 90], [40, 250]]) },
  { id: 'p3', name: 'Paperclip', env: 'forest', desc: 'Long straights, slow hairpins', pts: curve([[80, 500], [500, 505], [860, 490], [930, 400], [830, 330], [500, 335], [250, 320], [200, 240], [290, 170], [600, 180], [840, 160], [890, 80], [780, 20], [400, 25], [90, 40], [20, 240]]) },
  { id: 'p4', name: 'Bell Street', env: 'town', desc: 'Tight corners between houses', pts: curve([[100, 480], [420, 500], [640, 400], [800, 480], [940, 400], [900, 260], [760, 210], [840, 90], [700, 20], [520, 90], [470, 240], [340, 280], [240, 160], [100, 190], [40, 340]]) },
  { id: 'p5', name: 'Goat Pass', env: 'hills', desc: 'Mountain switchbacks', pts: curve([[60, 520], [500, 530], [900, 510], [960, 420], [860, 350], [640, 400], [520, 330], [640, 240], [860, 250], [930, 150], [820, 60], [600, 110], [430, 60], [330, 160], [380, 300], [240, 390], [110, 300], [40, 400]]) },
  { id: 'p6', name: 'The Dish', env: 'country', desc: 'Two bends, nowhere to hide', pts: curve([[220, 100], [500, 90], [780, 100], [930, 200], [930, 330], [780, 430], [500, 440], [220, 430], [70, 330], [70, 200]]) },
  ...CIRCUITS,
];
