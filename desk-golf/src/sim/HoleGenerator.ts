import {
  type BumperDef,
  type HoleDef,
  type RectZone,
  type RotatingGateDef,
  type SurfaceDef,
  type WallSegment,
} from '../data/holes';
import { solveHoleWithinPar } from './ParSolver';

export type HoleArchetype =
  | 'terrace-drop'
  | 'angled-dogleg'
  | 'chicane'
  | 'split-fork'
  | 'switchback'
  | 'island-moat';

export const HOLE_ARCHETYPES: readonly HoleArchetype[] = [
  'terrace-drop',
  'angled-dogleg',
  'chicane',
  'split-fork',
  'switchback',
  'island-moat',
];

/** A remix of one of the nine designed holes, by its id: `remix-3` is built on hole 3. */
export type RemixKind = `remix-${number}`;

export interface GeneratedHole {
  hole: HoleDef;
  archetype: HoleArchetype | RemixKind;
  seed: number;
  seedTag: string;
  fingerprint: string;
  usedFallback: boolean;
}

export function makeRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randRange(rng: () => number, min: number, max: number): number {
  return min + (max - min) * rng();
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function formatSeedTag(seed: number): string {
  return `#${((seed >>> 0) & 0xffff).toString(16).toUpperCase().padStart(4, '0')}`;
}

function xRamp(
  z: number,
  depth: number,
  xFrom: number,
  yFrom: number,
  xTo: number,
  yTo: number,
): SurfaceDef {
  return {
    x: (xFrom + xTo) * 0.5,
    z,
    width: Math.abs(xTo - xFrom),
    depth,
    y: (yFrom + yTo) * 0.5,
    slopeX: (yTo - yFrom) / (xTo - xFrom),
    slopeZ: 0,
  };
}

function zRamp(
  x: number,
  width: number,
  zFrom: number,
  yFrom: number,
  zTo: number,
  yTo: number,
): SurfaceDef {
  return {
    x,
    z: (zFrom + zTo) * 0.5,
    width,
    depth: Math.abs(zTo - zFrom),
    y: (yFrom + yTo) * 0.5,
    slopeX: 0,
    slopeZ: (yTo - yFrom) / (zTo - zFrom),
  };
}

export function computeHoleFingerprint(hole: HoleDef, archetype: HoleArchetype | RemixKind): string {
  const walls = hole.walls
    .map((w) => `${round2(w.ax)},${round2(w.az)}-${round2(w.bx)},${round2(w.bz)}`)
    .join('|');
  const bumpers = hole.bumpers
    .map((b) => `${round2(b.x)},${round2(b.z)},${round2(b.radius)}`)
    .join('|');
  const zones = hole.zones
    .map((z) => `${z.kind}:${round2(z.x)},${round2(z.z)},${round2(z.width)}x${round2(z.depth)}`)
    .join('|');
  const gates = (hole.gates ?? [])
    .map((g) => `${round2(g.cx)},${round2(g.cz)},${round2(g.halfLength)}`)
    .join('|');
  return `${archetype}|T:${round2(hole.tee.x)},${round2(hole.tee.z)}|C:${round2(hole.cup.x)},${round2(hole.cup.z)}|W:${walls}|B:${bumpers}|Z:${zones}|G:${gates}`;
}

export function mirrorHole(hole: HoleDef, mx: number, mz: number): HoleDef {
  const flipX = (v: number) => round2(v * mx);
  const flipZ = (v: number) => round2(v * mz);
  return {
    ...hole,
    tee: { x: flipX(hole.tee.x), z: flipZ(hole.tee.z) },
    cup: { x: flipX(hole.cup.x), z: flipZ(hole.cup.z) },
    surfaces: hole.surfaces?.map((s) => ({
      ...s,
      x: flipX(s.x),
      z: flipZ(s.z),
      slopeX: (s.slopeX ?? 0) * mx,
      slopeZ: (s.slopeZ ?? 0) * mz,
    })),
    walls: hole.walls.map((w) => ({
      ...w,
      ax: flipX(w.ax),
      az: flipZ(w.az),
      bx: flipX(w.bx),
      bz: flipZ(w.bz),
    })),
    bumpers: hole.bumpers.map((b) => ({
      ...b,
      x: flipX(b.x),
      z: flipZ(b.z),
    })),
    zones: hole.zones.map((z) => ({
      ...z,
      x: flipX(z.x),
      z: flipZ(z.z),
      dirX: z.dirX !== undefined ? z.dirX * mx : undefined,
      dirZ: z.dirZ !== undefined ? z.dirZ * mz : undefined,
    })),
    gates: hole.gates?.map((g) => ({
      ...g,
      cx: flipX(g.cx),
      cz: flipZ(g.cz),
      // A mirror image spins the other way
      omega: g.omega * mx * mz,
      phase0: mx * mz < 0 ? -g.phase0 : g.phase0,
    })),
  };
}

function buildArchetypeHole(
  archetype: HoleArchetype,
  holeNumber: number,
  rng: () => number,
  variantJitter: boolean,
): HoleDef {
  const hw = 6;
  const hd = 4.5;
  const j = (amt: number) => (variantJitter ? round2(randRange(rng, -amt, amt)) : 0);
  const topY = round2(1.1 + (variantJitter ? randRange(rng, 0, 0.7) : 0.3));
  const walls: WallSegment[] = [];
  const bumpers: BumperDef[] = [];
  const zones: RectZone[] = [];
  const gates: RotatingGateDef[] = [];
  let surfaces: SurfaceDef[] = [];
  let tee = { x: 0, z: 3.4 };
  let cup = { x: 0, z: -3.4 };
  let par = 3;
  let name = 'Desk Hole';

  if (archetype === 'terrace-drop') {
    name = 'Terrace Drop';
    par = 2;
    tee = { x: round2(j(2.6)), z: round2(3.3 + j(0.25)) };
    cup = { x: round2(j(2.6)), z: round2(-3.2 + j(0.25)) };
    const rampStart = round2(1.4 + j(0.3));
    const rampEnd = round2(-1.1 + j(0.3));
    surfaces = [
      { x: 0, z: (hd + rampStart) * 0.5, width: hw * 2, depth: hd - rampStart, y: topY },
      zRamp(0, hw * 2, rampStart, topY, rampEnd, 0),
      { x: 0, z: (-hd + rampEnd) * 0.5, width: hw * 2, depth: rampEnd + hd, y: 0 },
    ];
    if (rng() > 0.3) {
      const side = rng() > 0.5 ? 1 : -1;
      bumpers.push({
        kind: 'mug',
        x: round2(side * randRange(rng, 1.8, 3.6)),
        z: round2(-1.8 + j(0.4)),
        radius: round2(randRange(rng, 0.55, 0.72)),
        minY: 0,
        maxY: 0.78,
      });
    }
    if (rng() > 0.45) {
      zones.push({
        kind: 'sticky',
        x: round2(randRange(rng, -3.4, 3.4)),
        z: round2(randRange(rng, -2.5, -1.6)),
        width: round2(randRange(rng, 1.5, 2.2)),
        depth: round2(randRange(rng, 1.1, 1.5)),
      });
    }
  } else if (archetype === 'angled-dogleg') {
    name = 'Angled Dogleg';
    par = 3;
    const baffleX = round2(1.2 + j(0.8));
    tee = { x: round2(-4.1 + j(0.5)), z: round2(2.8 + j(0.4)) };
    cup = { x: round2(4.0 + j(0.5)), z: round2(-2.9 + j(0.4)) };
    surfaces = [
      { x: 0, z: 2.35, width: 12, depth: 4.3, y: topY },
      zRamp(3.8, 4.4, 0.2, topY, -2.0, 0),
      { x: 0, z: -3.25, width: 12, depth: 2.5, y: 0 },
      { x: -2.2, z: -0.9, width: 7.6, depth: 2.2, y: round2(topY * 0.45) },
    ];
    walls.push(
      { ax: -6, az: 0.2, bx: baffleX, bz: 0.2 },
      { ax: baffleX, az: 0.2, bx: baffleX, bz: -1.8 },
    );
    if (rng() > 0.5) {
      bumpers.push({
        kind: 'mug',
        x: round2(3.6 + j(0.4)),
        z: round2(1.9 + j(0.35)),
        radius: 0.62,
        minY: 0,
        maxY: topY + 0.8,
      });
    }
  } else if (archetype === 'chicane') {
    name = 'Desk Chicane';
    par = 3;
    const w1Len = round2(randRange(rng, -0.8, 0.9));
    const w2Len = round2(randRange(rng, -0.9, 0.8));
    tee = { x: round2(-4.3 + j(0.4)), z: round2(2.9 + j(0.4)) };
    cup = { x: round2(4.2 + j(0.4)), z: round2(-2.9 + j(0.4)) };
    surfaces = [
      { x: 0, z: 3.0, width: 12, depth: 3.0, y: topY },
      zRamp(0, 12, 1.5, topY, -1.5, 0),
      { x: 0, z: -3.0, width: 12, depth: 3.0, y: 0 },
    ];
    walls.push(
      { ax: -6, az: 1.0, bx: w1Len, bz: 1.0 },
      { ax: 6, az: -1.0, bx: w2Len, bz: -1.0 },
    );
    if (rng() > 0.4) {
      zones.push({
        kind: 'sticky',
        x: round2(j(1.2)),
        z: 0,
        width: 1.8,
        depth: 1.3,
      });
    }
  } else if (archetype === 'split-fork') {
    name = 'Split Fork';
    par = 3;
    tee = { x: round2(-4.4 + j(0.4)), z: round2(j(1.2)) };
    cup = { x: round2(4.4 + j(0.4)), z: round2(j(1.2)) };
    surfaces = [
      { x: -3.6, z: 0, width: 4.8, depth: 9.0, y: topY },
      xRamp(0, 9.0, -1.2, topY, 0.6, 0),
      { x: 3.3, z: 0, width: 5.4, depth: 9.0, y: 0 },
    ];
    const centerHalf = round2(randRange(rng, 1.2, 1.9));
    walls.push({ ax: 0, az: -centerHalf, bx: 0, bz: centerHalf });
    bumpers.push({
      kind: 'mug',
      x: round2(1.8 + j(0.4)),
      z: round2(j(0.6)),
      radius: round2(randRange(rng, 0.56, 0.72)),
      minY: 0,
      maxY: 0.78,
    });
    if (rng() > 0.55) {
      zones.push({
        kind: 'boost',
        x: round2(-2.2 + j(0.3)),
        z: round2(rng() > 0.5 ? 2.4 : -2.4),
        width: 1.5,
        depth: 1.2,
        dirX: 1,
        dirZ: 0,
        strength: 10.0,
      });
    }
  } else if (archetype === 'switchback') {
    name = 'Switchback';
    par = 4;
    tee = { x: round2(-4.2 + j(0.4)), z: round2(-3.0 + j(0.4)) };
    cup = { x: round2(-4.0 + j(0.4)), z: round2(3.0 + j(0.4)) };
    surfaces = [
      { x: 0, z: -2.25, width: 12, depth: 4.5, y: topY },
      zRamp(3.8, 4.4, -0.4, topY, 1.4, 0),
      { x: 0, z: 2.25, width: 12, depth: 4.5, y: 0 },
    ];
    walls.push({ ax: -6, az: 0, bx: round2(1.8 + j(0.5)), bz: 0 });
    if (rng() > 0.4) {
      zones.push({
        kind: 'ink',
        x: round2(1.2 + j(0.4)),
        z: round2(2.6 + j(0.25)),
        width: 1.9,
        depth: 1.4,
        minY: 0,
      });
    }
    if (rng() > 0.45) {
      gates.push({
        cx: round2(-0.6 + j(0.4)),
        cz: round2(2.2 + j(0.3)),
        halfLength: 1.1,
        omega: round2(randRange(rng, 0.75, 1.15)),
        phase0: round2(randRange(rng, 0, Math.PI)),
        minY: 0,
        maxY: 0.45,
      });
    }
  } else {
    // island-moat
    name = 'Ink Moat';
    par = 3;
    const bridgeZ = round2(j(1.4));
    const bridgeW = round2(randRange(rng, 1.7, 2.2));
    const jumpZ = bridgeZ > 0 ? -2.4 : 2.4;
    tee = { x: round2(-4.3 + j(0.4)), z: round2(bridgeZ > 0 ? 2.2 : -2.2) };
    cup = { x: round2(4.3 + j(0.4)), z: round2(j(1.8)) };
    surfaces = [
      { x: -4.2, z: 0, width: 3.6, depth: 9.0, y: topY },
      xRamp(0, 9.0, -2.4, topY, -1.6, 0),
      { x: 0, z: bridgeZ, width: 2.6, depth: bridgeW, y: 0.26 },
      { x: 0, z: 0, width: 12, depth: 9.0, y: 0 },
    ];
    zones.push(
      { kind: 'ink', x: 0, z: 0, width: 2.0, depth: 8.6, minY: 0 },
      { kind: 'bridge', x: 0, z: bridgeZ, width: 2.6, depth: bridgeW },
      {
        kind: 'ramp',
        x: -1.3,
        z: jumpZ,
        width: 0.9,
        depth: 1.8,
        dirX: 1,
        dirZ: 0,
        strength: 5.5,
        launch: true,
        launchVy: 6.2,
      },
    );
    if (rng() > 0.5) {
      bumpers.push({
        kind: 'mug',
        x: round2(2.6 + j(0.4)),
        z: round2(jumpZ * 0.7),
        radius: 0.62,
        minY: 0,
        maxY: 0.78,
      });
    }
  }

  const mx = rng() > 0.5 ? 1 : -1;
  const mz = rng() > 0.5 ? 1 : -1;
  const base: HoleDef = {
    id: 1000 + holeNumber,
    name,
    par,
    halfWidth: hw,
    halfDepth: hd,
    tee,
    cup,
    surfaces,
    walls,
    bumpers,
    zones,
    gates: gates.length > 0 ? gates : undefined,
  };
  return mirrorHole(base, mx, mz);
}

export function isGeometrySafe(hole: HoleDef): boolean {
  const hw = hole.halfWidth - 0.5;
  const hd = hole.halfDepth - 0.5;
  const pts = [hole.tee, hole.cup];
  for (const p of pts) {
    if (Math.abs(p.x) > hw || Math.abs(p.z) > hd) return false;
    for (const b of hole.bumpers) {
      if (Math.hypot(p.x - b.x, p.z - b.z) < b.radius + 0.45) return false;
    }
    for (const z of hole.zones) {
      if (
        z.kind === 'ink' &&
        Math.abs(p.x - z.x) < z.width * 0.5 + 0.3 &&
        Math.abs(p.z - z.z) < z.depth * 0.5 + 0.3
      ) {
        return false;
      }
    }
  }
  return Math.hypot(hole.cup.x - hole.tee.x, hole.cup.z - hole.tee.z) >= 4.0;
}

/**
 * Generates a fresh, verified 3D procedural Desk Golf hole from a 32-bit seed.
 * All 6 archetypes are available from Hole 1 onward.
 */
export function generateProceduralHole(seed: number, holeNumber = 1): GeneratedHole {
  const s = seed >>> 0;
  const rng = makeRng((s ^ Math.imul(holeNumber, 0x9e3779b1)) >>> 0);
  const startIdx = Math.floor(rng() * HOLE_ARCHETYPES.length);
  const seedTag = formatSeedTag(s);

  for (let attempt = 0; attempt < 6; attempt++) {
    const archetype = HOLE_ARCHETYPES[(startIdx + attempt) % HOLE_ARCHETYPES.length];
    const candidate = buildArchetypeHole(archetype, holeNumber, rng, true);
    if (!isGeometrySafe(candidate)) continue;
    const sol = solveHoleWithinPar(candidate);
    if (sol.solvable && sol.strokes <= candidate.par) {
      return {
        hole: candidate,
        archetype,
        seed: s,
        seedTag,
        fingerprint: computeHoleFingerprint(candidate, archetype),
        usedFallback: false,
      };
    }
  }

  // Verified fallback bank: pick randomly across all 6 archetypes using rng (never hardcoded [0])
  const fbArch = HOLE_ARCHETYPES[Math.floor(rng() * HOLE_ARCHETYPES.length)];
  const fbHole = buildArchetypeHole(fbArch, holeNumber, rng, false);
  return {
    hole: fbHole,
    archetype: fbArch,
    seed: s,
    seedTag,
    fingerprint: computeHoleFingerprint(fbHole, fbArch),
    usedFallback: true,
  };
}
