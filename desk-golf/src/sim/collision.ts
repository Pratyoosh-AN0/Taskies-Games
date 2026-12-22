export interface SweepHit {
  t: number;
  nx: number;
  nz: number;
}

const EPS = 1e-8;

/**
 * Swept intersection between a moving circle (origin ox, oz; displacement dx, dz;
 * combined radius r) and a stationary point/circle at (cx, cz).
 * Returns true if an impact occurs in t in [0, 1] while moving inward.
 */
export function sweepCircleCircle(
  ox: number,
  oz: number,
  dx: number,
  dz: number,
  combinedRadius: number,
  cx: number,
  cz: number,
  out: SweepHit,
): boolean {
  const rx = ox - cx;
  const rz = oz - cz;
  const r2 = combinedRadius * combinedRadius;
  const c = rx * rx + rz * rz - r2;

  // Already overlapping: return t = 0 with outward normal if moving inward
  if (c < 0) {
    const dist = Math.hypot(rx, rz);
    let nx = 1;
    let nz = 0;
    if (dist > EPS) {
      nx = rx / dist;
      nz = rz / dist;
    } else {
      const moveLen = Math.hypot(dx, dz);
      if (moveLen > EPS) {
        nx = -dx / moveLen;
        nz = -dz / moveLen;
      }
    }
    if (dx * nx + dz * nz < 0) {
      out.t = 0;
      out.nx = nx;
      out.nz = nz;
      return true;
    }
    return false;
  }

  const a = dx * dx + dz * dz;
  if (a < EPS * EPS) return false;

  const b = rx * dx + rz * dz;
  if (b >= 0) return false; // Moving away from center

  const disc = b * b - a * c;
  if (disc < 0) return false;

  const t = (-b - Math.sqrt(disc)) / a;
  if (t < 0 || t > 1) return false;

  const hx = ox + dx * t - cx;
  const hz = oz + dz * t - cz;
  const hLen = Math.hypot(hx, hz);
  if (hLen <= EPS) return false;

  out.t = t;
  out.nx = hx / hLen;
  out.nz = hz / hLen;
  return true;
}

/**
 * Swept intersection between a moving circle of radius `combinedRadius`
 * (origin ox, oz; displacement dx, dz) and a line segment A -> B.
 * Checks both parallel offset faces and circular endpoint caps.
 */
export function sweepCircleSegment(
  ox: number,
  oz: number,
  dx: number,
  dz: number,
  combinedRadius: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
  out: SweepHit,
): boolean {
  const abx = bx - ax;
  const abz = bz - az;
  const segLen = Math.hypot(abx, abz);
  if (segLen < 1e-6) {
    return sweepCircleCircle(ox, oz, dx, dz, combinedRadius, ax, az, out);
  }

  const ux = abx / segLen;
  const uz = abz / segLen;
  // Unit normal perpendicular to segment
  const pnx = -uz;
  const pnz = ux;

  let bestT = 2;
  let bestNx = 0;
  let bestNz = 0;

  // Check initial overlap with the capsule
  const relAx = ox - ax;
  const relAz = oz - az;
  const proj = relAx * ux + relAz * uz;
  const clampedProj = Math.max(0, Math.min(segLen, proj));
  const closestX = ax + ux * clampedProj;
  const closestZ = az + uz * clampedProj;
  const diffX = ox - closestX;
  const diffZ = oz - closestZ;
  const distSq = diffX * diffX + diffZ * diffZ;

  if (distSq < combinedRadius * combinedRadius) {
    const dist = Math.sqrt(distSq);
    let nx = pnx;
    let nz = pnz;
    if (dist > EPS) {
      nx = diffX / dist;
      nz = diffZ / dist;
    } else if (dx * pnx + dz * pnz > 0) {
      nx = -pnx;
      nz = -pnz;
    }
    if (dx * nx + dz * nz < 0) {
      out.t = 0;
      out.nx = nx;
      out.nz = nz;
      return true;
    }
  }

  // Check both offset faces (+n and -n)
  for (let side = -1; side <= 1; side += 2) {
    const nx = pnx * side;
    const nz = pnz * side;
    const vDotN = dx * nx + dz * nz;
    if (vDotN >= -EPS) continue;

    const startDist = (ox - ax) * nx + (oz - az) * nz;
    const t = (combinedRadius - startDist) / vDotN;
    if (t < 0 || t > 1 || t >= bestT) continue;

    const hx = ox + dx * t;
    const hz = oz + dz * t;
    const s = (hx - ax) * ux + (hz - az) * uz;
    if (s >= -EPS && s <= segLen + EPS) {
      bestT = t;
      bestNx = nx;
      bestNz = nz;
    }
  }

  // Check circular endpoint caps at A and B
  const capHit: SweepHit = { t: 2, nx: 0, nz: 0 };
  if (sweepCircleCircle(ox, oz, dx, dz, combinedRadius, ax, az, capHit) && capHit.t < bestT) {
    bestT = capHit.t;
    bestNx = capHit.nx;
    bestNz = capHit.nz;
  }
  if (sweepCircleCircle(ox, oz, dx, dz, combinedRadius, bx, bz, capHit) && capHit.t < bestT) {
    bestT = capHit.t;
    bestNx = capHit.nx;
    bestNz = capHit.nz;
  }

  if (bestT <= 1) {
    out.t = bestT;
    out.nx = bestNx;
    out.nz = bestNz;
    return true;
  }
  return false;
}

export function isPointInRect(
  x: number,
  z: number,
  rectX: number,
  rectZ: number,
  width: number,
  depth: number,
): boolean {
  const hw = width * 0.5;
  const hd = depth * 0.5;
  return x >= rectX - hw && x <= rectX + hw && z >= rectZ - hd && z <= rectZ + hd;
}
