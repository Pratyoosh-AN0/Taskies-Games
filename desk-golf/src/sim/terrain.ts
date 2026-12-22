import type { HoleDef, SurfaceDef } from '../data/holes';

export type SurfaceKind = 'fairway' | 'ramp' | 'bridge' | 'sticky' | 'ink' | 'boost';

export interface TerrainSample {
  y: number;
  slopeX: number;
  slopeZ: number;
  nx: number;
  ny: number;
  nz: number;
  surfaceKind: SurfaceKind;
}

export interface SurfaceCorners {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  yNW: number;
  yNE: number;
  ySW: number;
  ySE: number;
}

/**
 * Exact corner heights of a SurfaceDef so visual meshes match physics 1:1.
 */
export function getSurfaceCorners(s: SurfaceDef): SurfaceCorners {
  const hw = s.width * 0.5;
  const hd = s.depth * 0.5;
  const sx = s.slopeX ?? 0;
  const sz = s.slopeZ ?? 0;
  return {
    x0: s.x - hw,
    x1: s.x + hw,
    z0: s.z - hd,
    z1: s.z + hd,
    yNW: s.y - hw * sx - hd * sz,
    yNE: s.y + hw * sx - hd * sz,
    ySW: s.y - hw * sx + hd * sz,
    ySE: s.y + hw * sx + hd * sz,
  };
}

/**
 * Single source of truth for surface height, normal, and kind at (px, pz).
 * Pure headless (zero three/DOM imports).
 */
export function sampleSurface(
  hole: HoleDef,
  px: number,
  pz: number,
  currentY?: number,
): TerrainSample {
  const surfaces = hole.surfaces;
  let y = 0;
  let slopeX = 0;
  let slopeZ = 0;
  let found = false;

  if (surfaces && surfaces.length > 0) {
    let bestY = -Infinity;
    let lowestY = Infinity;
    let lowestSx = 0;
    let lowestSz = 0;

    for (let i = 0; i < surfaces.length; i++) {
      const s = surfaces[i];
      const hw = s.width * 0.5 + 1e-4;
      const hd = s.depth * 0.5 + 1e-4;
      if (px < s.x - hw || px > s.x + hw || pz < s.z - hd || pz > s.z + hd) continue;

      const sx = s.slopeX ?? 0;
      const sz = s.slopeZ ?? 0;
      const h = s.y + (px - s.x) * sx + (pz - s.z) * sz;

      if (h < lowestY) {
        lowestY = h;
        lowestSx = sx;
        lowestSz = sz;
      }

      if (currentY !== undefined && h > currentY + 0.22) continue;

      if (h > bestY) {
        bestY = h;
        slopeX = sx;
        slopeZ = sz;
        found = true;
      }
    }

    if (found) {
      y = bestY;
    } else if (lowestY < Infinity) {
      y = lowestY;
      slopeX = lowestSx;
      slopeZ = lowestSz;
    }
  }

  // Unit surface normal from heightfield y = f(x, z): n = normalize(-df/dx, 1, -df/dz)
  const nLen = Math.hypot(-slopeX, 1, -slopeZ) || 1;
  const nx = -slopeX / nLen;
  const ny = 1 / nLen;
  const nz = -slopeZ / nLen;

  let surfaceKind: SurfaceKind = Math.abs(slopeX) > 1e-4 || Math.abs(slopeZ) > 1e-4 ? 'ramp' : 'fairway';
  const zones = hole.zones;
  for (let i = 0; i < zones.length; i++) {
    const z = zones[i];
    const hw = z.width * 0.5;
    const hd = z.depth * 0.5;
    if (px >= z.x - hw && px <= z.x + hw && pz >= z.z - hd && pz <= z.z + hd) {
      if (z.kind === 'bridge') {
        surfaceKind = 'bridge';
        break;
      }
      if (z.kind === 'ink') surfaceKind = 'ink';
      else if (z.kind === 'sticky') surfaceKind = 'sticky';
      else if (z.kind === 'boost') surfaceKind = 'boost';
      else if (z.kind === 'ramp') surfaceKind = 'ramp';
    }
  }

  return { y, slopeX, slopeZ, nx, ny, nz, surfaceKind };
}
