import { mapSignature, type GridCoord, type ParsedMap } from '../data/maps';

export interface WorldPoint2D {
  x: number;
  z: number;
}

export interface PathSample {
  x: number;
  z: number;
  dirX: number;
  dirZ: number;
}

export interface RankedTile {
  c: number;
  r: number;
  coverage: number;
}

export class SimBoard {
  readonly cols: number;
  readonly rows: number;
  readonly map: ParsedMap;
  readonly signature: string;
  readonly pathWorldPoints: readonly WorldPoint2D[];
  readonly pathCumDist: readonly number[];
  readonly totalPathLength: number;
  readonly airStart: WorldPoint2D;
  readonly airEnd: WorldPoint2D;
  readonly airLength: number;
  readonly airDirX: number;
  readonly airDirZ: number;
  readonly airYaw: number;

  constructor(map: ParsedMap, readonly fallback: boolean) {
    this.map = map;
    this.cols = map.cols;
    this.rows = map.rows;
    this.signature = mapSignature(map);

    const pts: WorldPoint2D[] = map.path.map((cell) => this.tileCenter(cell.c, cell.r));
    const cum: number[] = [0];
    let total = 0;
    for (let i = 1; i < pts.length; i += 1) {
      const dx = pts[i].x - pts[i - 1].x;
      const dz = pts[i].z - pts[i - 1].z;
      total += Math.hypot(dx, dz);
      cum.push(total);
    }
    this.pathWorldPoints = pts;
    this.pathCumDist = cum;
    this.totalPathLength = total;

    this.airStart = this.tileCenter(map.spawn.c, map.spawn.r);
    this.airEnd = this.tileCenter(map.end.c, map.end.r);
    const adx = this.airEnd.x - this.airStart.x;
    const adz = this.airEnd.z - this.airStart.z;
    this.airLength = Math.max(1e-6, Math.hypot(adx, adz));
    this.airDirX = adx / this.airLength;
    this.airDirZ = adz / this.airLength;
    this.airYaw = Math.atan2(this.airDirX, this.airDirZ);
  }

  tileCenter(c: number, r: number): WorldPoint2D {
    return {
      x: c - (this.cols - 1) / 2,
      z: r - (this.rows - 1) / 2,
    };
  }

  isBuildable(c: number, r: number): boolean {
    if (c < 0 || c >= this.cols || r < 0 || r >= this.rows) return false;
    return this.map.tiles[r][c] === 'buildable';
  }

  tileAtWorld(x: number, z: number): GridCoord | null {
    const c = Math.round(x + (this.cols - 1) / 2);
    const r = Math.round(z + (this.rows - 1) / 2);
    if (c < 0 || c >= this.cols || r < 0 || r >= this.rows) return null;
    return { c, r };
  }

  samplePath(dist: number, out: PathSample): void {
    const clamped = Math.max(0, Math.min(this.totalPathLength, dist));
    const pts = this.pathWorldPoints;
    const cum = this.pathCumDist;

    let seg = 0;
    while (seg < cum.length - 2 && cum[seg + 1] < clamped) {
      seg += 1;
    }

    const segStart = cum[seg];
    const segEnd = cum[seg + 1];
    const segLen = Math.max(1e-6, segEnd - segStart);
    const alpha = (clamped - segStart) / segLen;

    const p0 = pts[seg];
    const p1 = pts[seg + 1];
    out.x = p0.x + (p1.x - p0.x) * alpha;
    out.z = p0.z + (p1.z - p0.z) * alpha;
    const dx = p1.x - p0.x;
    const dz = p1.z - p0.z;
    const len = Math.max(1e-6, Math.hypot(dx, dz));
    out.dirX = dx / len;
    out.dirZ = dz / len;
  }

  sampleAir(dist: number, out: PathSample): void {
    const t = Math.max(0, Math.min(1, dist / this.airLength));
    out.x = this.airStart.x + (this.airEnd.x - this.airStart.x) * t;
    out.z = this.airStart.z + (this.airEnd.z - this.airStart.z) * t;
    out.dirX = this.airDirX;
    out.dirZ = this.airDirZ;
  }

  coverage(c: number, r: number, range: number): number {
    const center = this.tileCenter(c, r);
    const rSq = range * range;
    let count = 0;
    for (const p of this.pathWorldPoints) {
      const dx = p.x - center.x;
      const dz = p.z - center.z;
      if (dx * dx + dz * dz <= rSq) {
        count += 1;
      }
    }
    return count;
  }

  airCorridorDistance(c: number, r: number): number {
    const center = this.tileCenter(c, r);
    const ax = this.airStart.x;
    const az = this.airStart.z;
    const abx = this.airEnd.x - ax;
    const abz = this.airEnd.z - az;
    const lenSq = abx * abx + abz * abz;
    if (lenSq <= 1e-6) return Math.hypot(center.x - ax, center.z - az);
    const t = Math.max(0, Math.min(1, ((center.x - ax) * abx + (center.z - az) * abz) / lenSq));
    const px = ax + abx * t;
    const pz = az + abz * t;
    return Math.hypot(center.x - px, center.z - pz);
  }

  rankedAntiAirTiles(range = 2.5): RankedTile[] {
    const list: RankedTile[] = [];
    for (let r = 0; r < this.rows; r += 1) {
      for (let c = 0; c < this.cols; c += 1) {
        if (!this.isBuildable(c, r)) continue;
        const distAir = this.airCorridorDistance(c, r);
        const airScore = distAir <= range ? (range - distAir) * 3.0 + 4 : 0;
        const pathScore = this.coverage(c, r, range);
        list.push({ c, r, coverage: airScore + pathScore });
      }
    }
    list.sort((a, b) => b.coverage - a.coverage || a.r - b.r || a.c - b.c);
    return list;
  }

  rankedBuildableTiles(range = 2.5): RankedTile[] {
    const list: RankedTile[] = [];
    for (let r = 0; r < this.rows; r += 1) {
      for (let c = 0; c < this.cols; c += 1) {
        if (!this.isBuildable(c, r)) continue;
        list.push({ c, r, coverage: this.coverage(c, r, range) });
      }
    }
    list.sort((a, b) => b.coverage - a.coverage || a.r - b.r || a.c - b.c);
    return list;
  }
}
