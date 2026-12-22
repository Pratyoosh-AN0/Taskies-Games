export interface Vec2 {
  x: number;
  z: number;
}

export interface WallSegment {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  thickness?: number;
  minY?: number;
  maxY?: number;
}

export interface BumperDef {
  x: number;
  z: number;
  radius: number;
  restitution?: number;
  kind: 'mug';
  minY?: number;
  maxY?: number;
}

export interface RectZone {
  kind: 'sticky' | 'ink' | 'bridge' | 'ramp' | 'boost';
  x: number;
  z: number;
  width: number;
  depth: number;
  dirX?: number;
  dirZ?: number;
  strength?: number;
  minY?: number;
  maxY?: number;
  launch?: boolean;
  launchVy?: number;
}

export interface RotatingGateDef {
  cx: number;
  cz: number;
  halfLength: number;
  thickness?: number;
  omega: number;
  phase0: number;
  minY?: number;
  maxY?: number;
}

export interface SurfaceDef {
  x: number;
  z: number;
  width: number;
  depth: number;
  y: number;
  slopeX?: number;
  slopeZ?: number;
}

export interface HoleDef {
  id: number;
  name: string;
  par: number;
  halfWidth: number;
  halfDepth: number;
  footprint?: 'box' | 'compound';
  tee: Vec2;
  cup: Vec2;
  surfaces?: readonly SurfaceDef[];
  walls: readonly WallSegment[];
  bumpers: readonly BumperDef[];
  zones: readonly RectZone[];
  gates?: readonly RotatingGateDef[];
}

export interface SampledSurface {
  y: number;
  slopeX: number;
  slopeZ: number;
}

export function sampleHoleSurface(
  hole: HoleDef,
  px: number,
  pz: number,
  currentY?: number,
): SampledSurface {
  const surfaces = hole.surfaces;
  if (!surfaces || surfaces.length === 0) {
    return { y: 0, slopeX: 0, slopeZ: 0 };
  }

  let best: SampledSurface | null = null;
  let fallbackLowest: SampledSurface | null = null;

  for (let i = 0; i < surfaces.length; i++) {
    const s = surfaces[i];
    const hw = s.width * 0.5 + 1e-4;
    const hd = s.depth * 0.5 + 1e-4;
    if (px < s.x - hw || px > s.x + hw || pz < s.z - hd || pz > s.z + hd) continue;

    const sx = s.slopeX ?? 0;
    const sz = s.slopeZ ?? 0;
    const h = s.y + (px - s.x) * sx + (pz - s.z) * sz;
    const candidate: SampledSurface = { y: h, slopeX: sx, slopeZ: sz };

    if (!fallbackLowest || h < fallbackLowest.y) {
      fallbackLowest = candidate;
    }

    if (currentY !== undefined && h > currentY + 0.22) {
      continue;
    }

    if (!best || h > best.y) {
      best = candidate;
    }
  }

  return best ?? fallbackLowest ?? { y: 0, slopeX: 0, slopeZ: 0 };
}

// Helper for sloped ramp connecting z0 (height y0) to z1 (height y1)
function zRamp(
  x: number,
  width: number,
  zFrom: number,
  yFrom: number,
  zTo: number,
  yTo: number,
): SurfaceDef {
  const cz = (zFrom + zTo) * 0.5;
  const depth = Math.abs(zTo - zFrom);
  const cy = (yFrom + yTo) * 0.5;
  const slopeZ = (yTo - yFrom) / (zTo - zFrom);
  return { x, z: cz, width, depth, y: cy, slopeX: 0, slopeZ };
}

// Helper for sloped ramp connecting x0 (height y0) to x1 (height y1)
function xRamp(
  z: number,
  depth: number,
  xFrom: number,
  yFrom: number,
  xTo: number,
  yTo: number,
): SurfaceDef {
  const cx = (xFrom + xTo) * 0.5;
  const width = Math.abs(xTo - xFrom);
  const cy = (yFrom + yTo) * 0.5;
  const slopeX = (yTo - yFrom) / (xTo - xFrom);
  return { x: cx, z, width, depth, y: cy, slopeX, slopeZ: 0 };
}

export const HOLES: readonly HoleDef[] = [
  // Hole 1: Alpine Straight — Elevated upper tee rolling down a smooth 3D ramp to lower cup green
  {
    id: 1,
    name: 'Alpine Straight',
    par: 2,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: 0, z: 3.5 },
    cup: { x: 0, z: -3.5 },
    surfaces: [
      { x: 0, z: 3.15, width: 12, depth: 2.7, y: 1.6 },
      zRamp(0, 12, 1.8, 1.6, -1.2, 0.0),
      { x: 0, z: -2.85, width: 12, depth: 3.3, y: 0.0 },
    ],
    walls: [],
    bumpers: [],
    zones: [],
  },
  // Hole 2: Terrace Dogleg — Upper tee -> right-side ramp -> mid terrace -> L-baffle -> lower cup green
  {
    id: 2,
    name: 'Terrace Dogleg',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.2, z: 3.0 },
    cup: { x: 4.0, z: -3.0 },
    surfaces: [
      { x: 0, z: 2.35, width: 12, depth: 4.3, y: 1.6 },
      zRamp(3.8, 4.4, 0.2, 1.6, -2.0, 0.0),
      { x: 0, z: -3.25, width: 12, depth: 2.5, y: 0.0 },
      { x: -2.2, z: -0.9, width: 7.6, depth: 2.2, y: 0.8 },
    ],
    walls: [
      { ax: -6.0, az: 0.2, bx: 1.6, bz: 0.2 },
      { ax: 1.6, az: 0.2, bx: 1.6, bz: -2.0 },
    ],
    bumpers: [],
    zones: [],
  },
  // Hole 3: Mug Terrace — Upper tee -> downhill ramp -> lower terrace with Mug, Sticky, and Ink
  {
    id: 3,
    name: 'Mug Terrace',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.2, z: 3.0 },
    cup: { x: 4.0, z: -3.0 },
    surfaces: [
      { x: -3.8, z: 3.0, width: 4.4, depth: 3.0, y: 1.6 },
      xRamp(3.0, 3.0, -1.6, 1.6, 0.2, 0.0),
      { x: 0, z: 0, width: 12, depth: 9.0, y: 0.0 },
    ],
    walls: [],
    bumpers: [{ kind: 'mug', x: 0, z: 0, radius: 0.72 }],
    zones: [
      { kind: 'sticky', x: -1.8, z: -2.3, width: 2.4, depth: 1.8 },
      { kind: 'ink', x: 2.3, z: 2.2, width: 2.4, depth: 1.8 },
    ],
  },
  // Hole 4: Sticky Slopes — Upper tee -> sloped mid terrace with staggered sticky bunkers -> lower green
  {
    id: 4,
    name: 'Sticky Slopes',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.4, z: 3.0 },
    cup: { x: 4.4, z: -3.0 },
    surfaces: [
      { x: 0, z: 3.25, width: 12, depth: 2.5, y: 1.8 },
      zRamp(0, 12, 2.0, 1.8, -2.0, 0.0),
      { x: 0, z: -3.25, width: 12, depth: 2.5, y: 0.0 },
    ],
    walls: [],
    bumpers: [],
    zones: [
      { kind: 'sticky', x: -1.6, z: 1.0, width: 2.4, depth: 2.0 },
      { kind: 'sticky', x: 1.6, z: -1.0, width: 2.4, depth: 2.0 },
    ],
  },
  // Hole 5: Stapler Ridge — Upper tee -> mid basin -> uphill Stapler Ramp -> lower green
  {
    id: 5,
    name: 'Stapler Ridge',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.4, z: 2.8 },
    cup: { x: 4.2, z: -2.8 },
    surfaces: [
      { x: -3.5, z: 3.0, width: 5.0, depth: 3.0, y: 1.8 },
      zRamp(-3.5, 5.0, 1.5, 1.8, -1.2, 0.6),
      { x: 0, z: 0, width: 12, depth: 9.0, y: 0.0 },
    ],
    walls: [{ ax: -1.0, az: 4.5, bx: -1.0, bz: -0.8 }],
    bumpers: [],
    zones: [
      { kind: 'ramp', x: -2.8, z: 0.4, width: 2.2, depth: 3.2, dirX: 0, dirZ: 1, strength: 4.0 },
    ],
  },
  // Hole 6: Pencil Gate Drop — Upper tee -> ramp to central Spinning Pencil Gate terrace -> ramp to green
  {
    id: 6,
    name: 'Pencil Gate',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.4, z: 0.0 },
    cup: { x: 4.4, z: 0.0 },
    surfaces: [
      { x: -4.4, z: 0, width: 3.2, depth: 9.0, y: 1.8 },
      xRamp(0, 9.0, -2.8, 1.8, -1.0, 0.8),
      { x: 0.0, z: 0, width: 2.0, depth: 9.0, y: 0.8 },
      xRamp(0, 9.0, 1.0, 0.8, 2.8, 0.0),
      { x: 4.4, z: 0, width: 3.2, depth: 9.0, y: 0.0 },
    ],
    walls: [
      { ax: 0.0, az: -4.5, bx: 0.0, bz: -1.9 },
      { ax: 0.0, az: 1.9, bx: 0.0, bz: 4.5 },
    ],
    bumpers: [],
    zones: [],
    gates: [{ cx: 0, cz: 0, halfLength: 1.65, omega: 1.15, phase0: 0, minY: 0.8, maxY: 1.25 }],
  },
  // Hole 7: Ink Moat Bridge — Upper tee -> ramp down to Recessed Ink Moat with raised wooden bridge -> green
  {
    id: 7,
    name: 'Ink Moat',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.4, z: 2.6 },
    cup: { x: 4.4, z: -2.6 },
    surfaces: [
      { x: -4.2, z: 0, width: 3.6, depth: 9.0, y: 1.6 },
      xRamp(0, 9.0, -2.4, 1.6, -1.2, 0.0),
      { x: 0, z: 0, width: 2.8, depth: 1.6, y: 0.25 },
      { x: 0, z: 0, width: 12, depth: 9.0, y: 0.0 },
    ],
    walls: [],
    bumpers: [],
    zones: [
      { kind: 'ink', x: 0, z: 0, width: 2.4, depth: 8.8 },
      { kind: 'bridge', x: 0, z: 0, width: 2.8, depth: 1.6 },
    ],
  },
  // Hole 8: Boost Cascade — Upper tee -> Rubber-Band Boost -> ramp & angled bank -> lower green
  {
    id: 8,
    name: 'Rubber-Band Boost',
    par: 3,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.4, z: 3.0 },
    cup: { x: 4.2, z: -3.0 },
    surfaces: [
      { x: 0, z: 2.25, width: 12, depth: 4.5, y: 1.8 },
      zRamp(3.9, 4.2, 0.0, 1.8, -2.0, 0.0),
      { x: 0, z: -2.25, width: 12, depth: 4.5, y: 0.0 },
    ],
    walls: [{ ax: -6.0, az: 0.0, bx: 1.8, bz: 0.0 }],
    bumpers: [],
    zones: [
      { kind: 'boost', x: -0.5, z: 2.6, width: 2.2, depth: 1.4, dirX: 1, dirZ: 0 },
    ],
  },
  // Hole 9: Desk Finale — Smooth, rewarding multi-tier finale with wide bridge + jump ramp shortcut
  {
    id: 9,
    name: 'Desk Finale',
    par: 4,
    halfWidth: 6,
    halfDepth: 4.5,
    tee: { x: -4.6, z: 2.8 },
    cup: { x: 4.6, z: -2.8 },
    surfaces: [
      { x: -4.2, z: 0, width: 3.6, depth: 9.0, y: 1.6 },
      xRamp(0, 9.0, -2.4, 1.6, -1.6, 0.0),
      { x: 0, z: 0, width: 2.6, depth: 1.8, y: 0.26 },
      { x: 0, z: 0, width: 12, depth: 9.0, y: 0.0 },
    ],
    walls: [],
    bumpers: [{ kind: 'mug', x: 3.2, z: 2.2, radius: 0.65, minY: 0, maxY: 0.78 }],
    zones: [
      { kind: 'ink', x: 0, z: 0, width: 2.0, depth: 8.6 },
      { kind: 'bridge', x: 0, z: 0, width: 2.6, depth: 1.8 },
      {
        kind: 'ramp',
        x: -1.3,
        z: 2.4,
        width: 0.9,
        depth: 1.8,
        dirX: 1,
        dirZ: 0,
        strength: 5.5,
        launch: true,
        launchVy: 6.2,
      },
      { kind: 'sticky', x: 2.2, z: 2.8, width: 1.5, depth: 1.2 },
      { kind: 'boost', x: 1.8, z: -0.2, width: 1.5, depth: 1.2, dirX: 1, dirZ: -0.95, strength: 9.5 },
    ],
    gates: [{ cx: 2.1, cz: -2.0, halfLength: 1.15, omega: 0.95, phase0: 0.4, minY: 0, maxY: 0.45 }],
  },
];

export function computeStars(strokes: number, par: number): 0 | 1 | 2 | 3 {
  if (strokes <= 0) return 0;
  if (strokes < par) return 3;
  if (strokes === par) return 2;
  if (strokes === par + 1) return 1;
  return 0;
}
