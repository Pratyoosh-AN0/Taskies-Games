import { HOLES, type BumperDef, type HoleDef, type RectZone } from '../data/holes';
import { computeHoleFingerprint, isGeometrySafe, makeRng, mirrorHole, type GeneratedHole } from './HoleGenerator';
import { solveHoleWithinPar } from './ParSolver';
import { sampleSurface } from './terrain';

/**
 * Random 9: the nine designed holes, remixed from a fresh seed every time.
 *
 * Each hole keeps its designed shape (decks, ramps, rails, water), so it always plays like a real
 * hole. On top of that the seed decides: mirror image, where the cup sits on its green, where you
 * tee off, where the sand, boost pads and mugs are, how the gate spins, and sometimes one extra
 * bunker or mug. Every remix is checked by the par solver; if none pass, the designed hole is used.
 */

const round2 = (n: number) => Math.round(n * 100) / 100;

function distToSegment(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
  const ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9;
  const t = Math.max(0, Math.min(1, ((px - ax) * ex + (pz - az) * ez) / L2));
  return Math.hypot(px - (ax + ex * t), pz - (az + ez * t));
}

function inZone(z: RectZone, x: number, zz: number, pad: number): boolean {
  return Math.abs(x - z.x) < z.width * 0.5 + pad && Math.abs(zz - z.z) < z.depth * 0.5 + pad;
}

/** A spot the ball can rest on: flat, on the same deck height, clear of everything. */
function clearSpot(h: HoleDef, x: number, z: number, y: number, pad: number): boolean {
  if (Math.abs(x) > h.halfWidth - 0.7 || Math.abs(z) > h.halfDepth - 0.7) return false;
  if (h.footprint === 'compound' && h.surfaces && !h.surfaces.some((s) => Math.abs(x - s.x) < s.width * 0.5 - 0.5 && Math.abs(z - s.z) < s.depth * 0.5 - 0.5)) return false;
  for (const dx of [-0.35, 0, 0.35]) {
    for (const dz of [-0.35, 0, 0.35]) {
      const s = sampleSurface(h, x + dx, z + dz);
      if (Math.abs(s.y - y) > 0.01 || Math.abs(s.slopeX) > 1e-3 || Math.abs(s.slopeZ) > 1e-3) return false;
    }
  }
  if (h.zones.some((k) => inZone(k, x, z, pad))) return false;
  if (h.bumpers.some((b) => Math.hypot(x - b.x, z - b.z) < b.radius + pad + 0.2)) return false;
  if (h.walls.some((w) => distToSegment(x, z, w.ax, w.az, w.bx, w.bz) < pad + 0.15)) return false;
  if (h.gates?.some((g) => Math.hypot(x - g.cx, z - g.cz) < g.halfLength + pad)) return false;
  return true;
}

function remix(template: HoleDef, rng: () => number, strength: number): HoleDef {
  let h = mirrorHole(structuredClone(template), rng() < 0.5 ? -1 : 1, rng() < 0.5 ? -1 : 1);
  const jit = (r: number) => (rng() * 2 - 1) * r * strength;

  // Sand and boost pads slide about; water, bridges and launch ramps belong to the terrain and stay
  const zones = h.zones.map((k) => {
    if (k.kind !== 'sticky' && !(k.kind === 'boost' && !k.launch)) return k;
    for (let t = 0; t < 8; t++) {
      const moved = { ...k, x: round2(k.x + jit(1.4)), z: round2(k.z + jit(1.2)) };
      const y = sampleSurface(h, k.x, k.z).y;
      if ([[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([sx, sz]) => {
        const px = moved.x + sx * moved.width * 0.5, pz = moved.z + sz * moved.depth * 0.5;
        return Math.abs(px) < h.halfWidth - 0.3 && Math.abs(pz) < h.halfDepth - 0.3 && Math.abs(sampleSurface(h, px, pz).y - y) < 0.01;
      })) return moved;
    }
    return k;
  });
  const bumpers: BumperDef[] = h.bumpers.map((b) => {
    for (let t = 0; t < 8; t++) {
      const x = round2(b.x + jit(1.2)), z = round2(b.z + jit(1.2));
      if (Math.abs(x) < h.halfWidth - b.radius - 0.3 && Math.abs(z) < h.halfDepth - b.radius - 0.3 &&
        Math.abs(sampleSurface(h, x, z).y - sampleSurface(h, b.x, b.z).y) < 0.01) return { ...b, x, z };
    }
    return b;
  });
  h = { ...h, zones, bumpers, gates: h.gates?.map((g) => ({ ...g, omega: round2(g.omega * (0.8 + rng() * 0.45)), phase0: round2(rng() * Math.PI * 2) })) };

  // The cup moves around its green; the tee moves a little
  const cupY = sampleSurface(h, h.cup.x, h.cup.z).y;
  const teeY = sampleSurface(h, h.tee.x, h.tee.z).y;
  const length = Math.hypot(h.cup.x - h.tee.x, h.cup.z - h.tee.z);
  for (let t = 0; t < 40; t++) {
    const x = round2(h.cup.x + jit(2.4)), z = round2(h.cup.z + jit(2.0));
    const d = Math.hypot(x - h.tee.x, z - h.tee.z);
    if (d > Math.max(4.2, length * 0.75) && clearSpot(h, x, z, cupY, 0.45)) { h = { ...h, cup: { x, z } }; break; }
  }
  for (let t = 0; t < 30; t++) {
    const x = round2(h.tee.x + jit(1.0)), z = round2(h.tee.z + jit(1.0));
    if (Math.hypot(x - h.cup.x, z - h.cup.z) > 4.2 && clearSpot(h, x, z, teeY, 0.35)) { h = { ...h, tee: { x, z } }; break; }
  }

  // Sometimes one more thing in the way: a bunker or a mug, near the line but never on the tee or cup
  if (rng() < 0.55 * strength) {
    const sand = rng() < 0.6;
    for (let t = 0; t < 30; t++) {
      const f = 0.3 + rng() * 0.4;
      const x = round2(h.tee.x + (h.cup.x - h.tee.x) * f + jit(1.8)), z = round2(h.tee.z + (h.cup.z - h.tee.z) * f + jit(1.8));
      const y = sampleSurface(h, x, z).y;
      if (Math.hypot(x - h.cup.x, z - h.cup.z) < 2.0 || Math.hypot(x - h.tee.x, z - h.tee.z) < 1.8) continue;
      if (!clearSpot(h, x, z, y, sand ? 0.8 : 0.75)) continue;
      h = sand
        ? { ...h, zones: [...h.zones, { kind: 'sticky', x, z, width: round2(1.2 + rng() * 0.6), depth: round2(1.0 + rng() * 0.5) }] }
        : { ...h, bumpers: [...h.bumpers, { kind: 'mug', x, z, radius: 0.62, minY: y, maxY: y + 0.78 }] };
      break;
    }
  }
  return h;
}

/**
 * Builds hole `slot` (0-8) of a round. `order` is the round's shuffled list of template indexes.
 * The seed should come from crypto.getRandomValues.
 */
export function remixHole(seed: number, slot: number, order: readonly number[]): GeneratedHole {
  const template = HOLES[order[slot]];
  const rng = makeRng((seed ^ Math.imul(slot + 1, 0x9e3779b1)) >>> 0);
  const archetype = `remix-${template.id}` as const;
  const tag = `#${((seed >>> 0) & 0xffff).toString(16).toUpperCase().padStart(4, '0')}`;
  for (let attempt = 0; attempt < 8; attempt++) {
    // Later attempts remix more gently, so a hard template still gets something new
    const hole: HoleDef = { ...remix(template, rng, 1 - attempt * 0.1), id: 2000 + slot + 1 };
    if (!isGeometrySafe(hole)) continue;
    const sol = solveHoleWithinPar(hole);
    if (sol.solvable && sol.strokes <= hole.par) {
      return { hole, archetype, seed, seedTag: tag, fingerprint: computeHoleFingerprint(hole, archetype), usedFallback: false };
    }
  }
  const hole: HoleDef = { ...structuredClone(template), id: 2000 + slot + 1 };
  return { hole, archetype, seed, seedTag: tag, fingerprint: computeHoleFingerprint(hole, archetype), usedFallback: true };
}

/** Crypto-shuffled order of the nine templates, never opening with the same hole as last round. */
export function shuffleRound(seed: number, avoidFirst = -1): number[] {
  const rng = makeRng(seed);
  const order = HOLES.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order[0] === avoidFirst) [order[0], order[1]] = [order[1], order[0]];
  return order;
}
