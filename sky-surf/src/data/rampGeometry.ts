export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Aabb3 {
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
}

export interface RampDef {
  id: string;
  start: Vec3;
  end: Vec3;
  height: number;
  slopeDeg: number;
  /** Optional single-side surfability ('both' | 'left' | 'right'), defaults to 'both' */
  side?: 'both' | 'left' | 'right';
}

export interface PhysicsTri {
  a: Vec3;
  b: Vec3;
  c: Vec3;
  normal: Vec3;
  isSurfFace: boolean;
  spineTangent: Vec3;
}

export interface ConvexPlane {
  nx: number;
  ny: number;
  nz: number;
  d: number;
  isSurfFace: boolean;
  spineTangent: Vec3;
}

export interface RampMeshBuffers {
  surfPositions: number[];
  surfNormals: number[];
  surfUvs: number[];
  capPositions: number[];
  capNormals: number[];
  capUvs: number[];
  trimStart: Vec3;
  trimEnd: Vec3;
}

export interface BuiltRamp {
  id: string;
  spineStart: Vec3;
  spineEnd: Vec3;
  spineTangent: Vec3;
  halfWidth: number;
  height: number;
  slopeDeg: number;
  length: number;
  aabb: Aabb3;
  physicsTris: PhysicsTri[];
  planes: ConvexPlane[];
  mesh: RampMeshBuffers;
}

const CHEVRON_TILE_METERS = 6.0;

export function computeRampHalfWidth(height: number, slopeDeg: number): number {
  const rad = (slopeDeg * Math.PI) / 180;
  return height / Math.tan(rad);
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function scale(v: Vec3, s: number): Vec3 {
  return { x: v.x * s, y: v.y * s, z: v.z * s };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z);
  if (len < 1e-8) return { x: 0, y: 0, z: -1 };
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function pushTri(
  positions: number[],
  normals: number[],
  uvs: number[],
  a: Vec3,
  b: Vec3,
  c: Vec3,
  n: Vec3,
  uva: [number, number],
  uvb: [number, number],
  uvc: [number, number],
): void {
  positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  normals.push(n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z);
  uvs.push(uva[0], uva[1], uvb[0], uvb[1], uvc[0], uvc[1]);
}

/**
 * Single-source wedge ramp generator shared by headless SurfSim and Three.js WorldView.
 * Guarantees 100% parity between physics triangles and rendered wedge meshes.
 */
export function buildWedgeRamp(def: RampDef): BuiltRamp {
  const delta = sub(def.end, def.start);
  const length = Math.hypot(delta.x, delta.y, delta.z);
  const spineTangent = normalize(delta);

  // Horizontal right vector perpendicular to spine
  const horizDir = normalize({ x: delta.x, y: 0, z: delta.z });
  const up: Vec3 = { x: 0, y: 1, z: 0 };
  const right = normalize(cross(horizDir, up));

  const halfWidth = computeRampHalfWidth(def.height, def.slopeDeg);
  const side = def.side ?? 'both';

  const sT = { ...def.start };
  const eT = { ...def.end };
  const offsetLeft = add(scale(right, -halfWidth), scale(up, -def.height));
  const offsetRight = add(scale(right, halfWidth), scale(up, -def.height));

  const sL = add(sT, offsetLeft);
  const sR = add(sT, offsetRight);
  const eL = add(eT, offsetLeft);
  const eR = add(eT, offsetRight);

  const uMax = Math.max(1, length / CHEVRON_TILE_METERS);

  const surfPositions: number[] = [];
  const surfNormals: number[] = [];
  const surfUvs: number[] = [];
  const capPositions: number[] = [];
  const capNormals: number[] = [];
  const capUvs: number[] = [];
  const physicsTris: PhysicsTri[] = [];

  const addPhysicsTri = (a: Vec3, b: Vec3, c: Vec3, isSurfFace: boolean) => {
    const n = normalize(cross(sub(b, a), sub(c, a)));
    physicsTris.push({ a, b, c, normal: n, isSurfFace, spineTangent });
    return n;
  };

  // Left surf face: (sT, eT, sL) & (eT, eL, sL)
  const leftSurf = side === 'both' || side === 'left';
  const nL = addPhysicsTri(sT, eT, sL, leftSurf);
  addPhysicsTri(eT, eL, sL, leftSurf);
  if (leftSurf) {
    pushTri(surfPositions, surfNormals, surfUvs, sT, eT, sL, nL, [0, 1], [uMax, 1], [0, 0]);
    pushTri(surfPositions, surfNormals, surfUvs, eT, eL, sL, nL, [uMax, 1], [uMax, 0], [0, 0]);
  } else {
    pushTri(capPositions, capNormals, capUvs, sT, eT, sL, nL, [0, 1], [1, 1], [0, 0]);
    pushTri(capPositions, capNormals, capUvs, eT, eL, sL, nL, [1, 1], [1, 0], [0, 0]);
  }

  // Right surf face: (sT, sR, eT) & (sR, eR, eT)
  const rightSurf = side === 'both' || side === 'right';
  const nR = addPhysicsTri(sT, sR, eT, rightSurf);
  addPhysicsTri(sR, eR, eT, rightSurf);
  if (rightSurf) {
    pushTri(surfPositions, surfNormals, surfUvs, sT, sR, eT, nR, [0, 1], [0, 0], [uMax, 1]);
    pushTri(surfPositions, surfNormals, surfUvs, sR, eR, eT, nR, [0, 0], [uMax, 0], [uMax, 1]);
  } else {
    pushTri(capPositions, capNormals, capUvs, sT, sR, eT, nR, [0, 1], [0, 0], [1, 1]);
    pushTri(capPositions, capNormals, capUvs, sR, eR, eT, nR, [0, 0], [1, 0], [1, 1]);
  }

  // Bottom face: (sR, sL, eR) & (sL, eL, eR)
  const nBot = addPhysicsTri(sR, sL, eR, false);
  addPhysicsTri(sL, eL, eR, false);
  pushTri(capPositions, capNormals, capUvs, sR, sL, eR, nBot, [0, 0], [1, 0], [0, 1]);
  pushTri(capPositions, capNormals, capUvs, sL, eL, eR, nBot, [1, 0], [1, 1], [0, 1]);

  // Start cap: (sT, sL, sR)
  const nStart = addPhysicsTri(sT, sL, sR, false);
  pushTri(capPositions, capNormals, capUvs, sT, sL, sR, nStart, [0.5, 1], [0, 0], [1, 0]);

  // End cap: (eT, eR, eL)
  const nEnd = addPhysicsTri(eT, eR, eL, false);
  pushTri(capPositions, capNormals, capUvs, eT, eR, eL, nEnd, [0.5, 1], [1, 0], [0, 0]);

  const makePlane = (n: Vec3, p0: Vec3, isSurfFace: boolean): ConvexPlane => ({
    nx: n.x,
    ny: n.y,
    nz: n.z,
    d: n.x * p0.x + n.y * p0.y + n.z * p0.z,
    isSurfFace,
    spineTangent,
  });

  const planes: ConvexPlane[] = [
    makePlane(nL, sT, leftSurf),
    makePlane(nR, sT, rightSurf),
    makePlane(nBot, sL, false),
    makePlane(nStart, sT, false),
    makePlane(nEnd, eT, false),
  ];

  const pts = [sT, sL, sR, eT, eL, eR];
  const aabb: Aabb3 = {
    minX: Math.min(...pts.map((p) => p.x)),
    minY: Math.min(...pts.map((p) => p.y)),
    minZ: Math.min(...pts.map((p) => p.z)),
    maxX: Math.max(...pts.map((p) => p.x)),
    maxY: Math.max(...pts.map((p) => p.y)),
    maxZ: Math.max(...pts.map((p) => p.z)),
  };

  return {
    id: def.id,
    spineStart: sT,
    spineEnd: eT,
    spineTangent,
    halfWidth,
    height: def.height,
    slopeDeg: def.slopeDeg,
    length,
    aabb,
    physicsTris,
    planes,
    mesh: {
      surfPositions,
      surfNormals,
      surfUvs,
      capPositions,
      capNormals,
      capUvs,
      trimStart: sT,
      trimEnd: eT,
    },
  };
}
