import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { BranchKey, TowerId } from '../data/towers';

export interface TowerGeoPair {
  baseGeo: THREE.BufferGeometry;
  headGeo: THREE.BufferGeometry;
}

const PAL = {
  woodDark: 0x6f4329,
  woodMed: 0x9c6644,
  woodLight: 0xdcb98a,
  dartBlue: 0x3f6e9a,
  dartNavy: 0x26466b,
  mortarSlate: 0x5c677d,
  mortarIron: 0x373c4d,
  frostBlue: 0x4cc9f0,
  frostIce: 0xa8e8fa,
  teslaPurple: 0x7209b7,
  copper: 0xd97736,
  ink: 0x2b2d42,
  gold: 0xffc857,
  napalm: 0xff6b35,
  cream: 0xfdf6e7,
};

function part(
  source: THREE.BufferGeometry,
  hex: number,
  tx = 0,
  ty = 0,
  tz = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.BufferGeometry {
  const geo = source.index ? source.toNonIndexed() : source.clone();
  source.dispose();
  if (geo.getAttribute('uv')) geo.deleteAttribute('uv');
  geo.scale(sx, sy, sz);
  if (rx !== 0) geo.rotateX(rx);
  if (ry !== 0) geo.rotateY(ry);
  if (rz !== 0) geo.rotateZ(rz);
  geo.translate(tx, ty, tz);
  geo.computeVertexNormals();

  const count = geo.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(hex);
  for (let i = 0; i < count; i += 1) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function mergeList(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Failed to merge tower geometry');
  return merged;
}

function buildDartBase(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.CylinderGeometry(0.34, 0.38, 0.1, 14), PAL.woodDark, 0, 0.15, 0),
    part(new THREE.CylinderGeometry(0.26, 0.31, 0.24, 14), PAL.dartBlue, 0, 0.31, 0),
  ];
  if (level >= 2) {
    parts.push(part(new THREE.TorusGeometry(0.28, 0.03, 6, 16), PAL.gold, 0, 0.23, 0, Math.PI / 2));
  }
  if (level === 3 && branch === 'A') {
    parts.push(part(new THREE.CylinderGeometry(0.3, 0.34, 0.08, 12), PAL.ink, 0, 0.42, 0));
  } else if (level === 3 && branch === 'B') {
    // Tripod brace legs
    for (let i = 0; i < 3; i += 1) {
      const ang = (i * Math.PI * 2) / 3;
      parts.push(
        part(
          new THREE.BoxGeometry(0.06, 0.24, 0.06),
          PAL.woodMed,
          Math.cos(ang) * 0.26,
          0.26,
          Math.sin(ang) * 0.26,
        ),
      );
    }
  }
  return mergeList(parts);
}

function buildDartHead(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.BoxGeometry(0.22, 0.18, 0.26), PAL.dartNavy, 0, 0, 0),
  ];
  if (level === 3 && branch === 'A') {
    // Gatling: triple rotating barrel cluster + brass ammo drum
    for (let i = 0; i < 3; i += 1) {
      const ang = (i * Math.PI * 2) / 3;
      parts.push(
        part(
          new THREE.CylinderGeometry(0.032, 0.032, 0.5, 8),
          PAL.ink,
          Math.cos(ang) * 0.06,
          Math.sin(ang) * 0.06,
          0.26,
          Math.PI / 2,
        ),
      );
    }
    parts.push(part(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 10), PAL.gold, 0, 0, 0.42, Math.PI / 2));
    parts.push(part(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 10), PAL.gold, 0.14, 0.02, -0.02, 0, 0, Math.PI / 2));
  } else if (level === 3 && branch === 'B') {
    // Sniper: long fluted barrel, muzzle brake, brass scope
    parts.push(part(new THREE.CylinderGeometry(0.045, 0.055, 0.72, 10), PAL.ink, 0, 0, 0.34, Math.PI / 2));
    parts.push(part(new THREE.BoxGeometry(0.11, 0.09, 0.09), PAL.gold, 0, 0, 0.68));
    parts.push(part(new THREE.CylinderGeometry(0.045, 0.045, 0.26, 8), PAL.gold, 0, 0.13, 0.08, Math.PI / 2));
  } else {
    parts.push(part(new THREE.CylinderGeometry(0.055, 0.07, 0.42, 10), PAL.ink, 0, 0, 0.22, Math.PI / 2));
    if (level === 2) {
      parts.push(part(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 10), PAL.gold, 0, 0, 0.34, Math.PI / 2));
    }
  }
  return mergeList(parts);
}

function buildMortarBase(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.BoxGeometry(0.66, 0.1, 0.66), PAL.woodDark, 0, 0.15, 0),
    part(new THREE.BoxGeometry(0.56, 0.18, 0.56), PAL.mortarSlate, 0, 0.28, 0),
    // Corner wooden bolts
    part(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), PAL.gold, -0.22, 0.3, -0.22),
    part(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), PAL.gold, 0.22, 0.3, -0.22),
    part(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), PAL.gold, -0.22, 0.3, 0.22),
    part(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), PAL.gold, 0.22, 0.3, 0.22),
  ];
  if (level >= 2) {
    parts.push(part(new THREE.BoxGeometry(0.62, 0.06, 0.62), PAL.gold, 0, 0.38, 0));
  }
  if (level === 3 && branch === 'B') {
    parts.push(part(new THREE.BoxGeometry(0.6, 0.08, 0.6), PAL.napalm, 0, 0.21, 0));
  }
  return mergeList(parts);
}

function buildMortarHead(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const isBertha = level === 3 && branch === 'A';
  const isNapalm = level === 3 && branch === 'B';
  const r = isBertha ? 0.22 : 0.15;
  const len = isBertha ? 0.54 : 0.42;

  const parts: THREE.BufferGeometry[] = [
    part(new THREE.CylinderGeometry(r, r * 1.12, len, 12), PAL.mortarIron, 0, 0.12, 0.08, Math.PI / 4),
    part(new THREE.TorusGeometry(r * 1.02, 0.032, 6, 14), PAL.gold, 0, 0.26, 0.22, Math.PI / 4 + Math.PI / 2),
  ];
  if (level >= 2) {
    parts.push(
      part(new THREE.TorusGeometry(r * 1.06, 0.028, 6, 14), PAL.copper, 0, 0.06, 0.02, Math.PI / 4 + Math.PI / 2),
    );
  }
  if (isBertha) {
    // Twin brass cheek shields
    parts.push(part(new THREE.BoxGeometry(0.06, 0.24, 0.32), PAL.gold, -0.24, 0.08, 0));
    parts.push(part(new THREE.BoxGeometry(0.06, 0.24, 0.32), PAL.gold, 0.24, 0.08, 0));
  }
  if (isNapalm) {
    // Pressurized fuel canisters + glowing pilot tip
    parts.push(part(new THREE.CylinderGeometry(0.09, 0.09, 0.36, 10), PAL.napalm, -0.18, 0.04, -0.14, 0, 0, Math.PI / 2));
    parts.push(part(new THREE.CylinderGeometry(0.09, 0.09, 0.36, 10), PAL.napalm, 0.18, 0.04, -0.14, 0, 0, Math.PI / 2));
    parts.push(part(new THREE.SphereGeometry(0.08, 8, 6), PAL.gold, 0, 0.28, 0.24));
  }
  return mergeList(parts);
}

function buildFrostBase(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.CylinderGeometry(0.3, 0.36, 0.1, 8), PAL.woodDark, 0, 0.15, 0),
    part(new THREE.CylinderGeometry(0.23, 0.29, 0.28, 8), PAL.frostBlue, 0, 0.34, 0),
  ];
  if (level >= 2) {
    parts.push(part(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 8), PAL.cream, 0, 0.49, 0));
  }
  if (level === 3 && branch === 'B') {
    parts.push(part(new THREE.CylinderGeometry(0.31, 0.31, 0.07, 8), PAL.frostIce, 0, 0.22, 0));
  }
  return mergeList(parts);
}

function buildFrostHead(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const mainScale = level >= 2 ? 1.18 : 1.0;
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.OctahedronGeometry(0.2 * mainScale, 0), PAL.frostIce, 0, 0.04, 0, 0, 0, 0, 0.85, 1.3, 0.85),
  ];
  if (level === 3 && branch === 'A') {
    // Deep Freeze: 3-crystal crown
    for (let i = 0; i < 3; i += 1) {
      const ang = (i * Math.PI * 2) / 3;
      parts.push(
        part(
          new THREE.OctahedronGeometry(0.11, 0),
          PAL.frostBlue,
          Math.cos(ang) * 0.2,
          0.02,
          Math.sin(ang) * 0.2,
          0,
          ang,
          0,
          0.8,
          1.2,
          0.8,
        ),
      );
    }
  } else if (level === 3 && branch === 'B') {
    // Brittle: 4 outward crystal spikes
    for (let i = 0; i < 4; i += 1) {
      const ang = (i * Math.PI) / 2;
      parts.push(
        part(
          new THREE.ConeGeometry(0.075, 0.25, 5),
          PAL.cream,
          Math.cos(ang) * 0.24,
          -0.06,
          Math.sin(ang) * 0.24,
          Math.sin(ang) * 0.65,
          0,
          -Math.cos(ang) * 0.65,
        ),
      );
    }
  }
  return mergeList(parts);
}

function buildTeslaBase(level: 1 | 2 | 3, _branch?: BranchKey): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.CylinderGeometry(0.32, 0.36, 0.1, 12), PAL.woodDark, 0, 0.15, 0),
    part(new THREE.CylinderGeometry(0.16, 0.28, 0.42, 12), PAL.teslaPurple, 0, 0.4, 0),
    // Copper induction rings
    part(new THREE.TorusGeometry(0.22, 0.032, 6, 16), PAL.copper, 0, 0.3, 0, Math.PI / 2),
    part(new THREE.TorusGeometry(0.19, 0.03, 6, 16), PAL.copper, 0, 0.46, 0, Math.PI / 2),
  ];
  if (level >= 2) {
    parts.push(part(new THREE.TorusGeometry(0.26, 0.032, 6, 16), PAL.gold, 0, 0.21, 0, Math.PI / 2));
  }
  return mergeList(parts);
}

function buildTeslaHead(level: 1 | 2 | 3, branch?: BranchKey): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    part(new THREE.SphereGeometry(0.17, 12, 10), PAL.frostIce, 0, 0.02, 0),
    part(new THREE.CylinderGeometry(0.07, 0.1, 0.08, 10), PAL.copper, 0, -0.14, 0),
  ];
  if (level === 3 && branch === 'A') {
    // Storm: 3 orbiting arc spheres
    for (let i = 0; i < 3; i += 1) {
      const ang = (i * Math.PI * 2) / 3;
      parts.push(
        part(
          new THREE.SphereGeometry(0.075, 10, 8),
          PAL.frostBlue,
          Math.cos(ang) * 0.27,
          0.04,
          Math.sin(ang) * 0.27,
        ),
      );
    }
  } else if (level === 3 && branch === 'B') {
    // Overload: golden accelerator torus + brass lightning rods
    parts.push(part(new THREE.TorusGeometry(0.25, 0.042, 8, 18), PAL.gold, 0, -0.06, 0, Math.PI / 2));
    parts.push(part(new THREE.ConeGeometry(0.04, 0.18, 6), PAL.gold, -0.25, 0.04, 0));
    parts.push(part(new THREE.ConeGeometry(0.04, 0.18, 6), PAL.gold, 0.25, 0.04, 0));
  }
  return mergeList(parts);
}

export function createTowerGeometryCache(): Map<string, TowerGeoPair> {
  const cache = new Map<string, TowerGeoPair>();
  const builders: Record<
    TowerId,
    {
      base: (l: 1 | 2 | 3, b?: BranchKey) => THREE.BufferGeometry;
      head: (l: 1 | 2 | 3, b?: BranchKey) => THREE.BufferGeometry;
    }
  > = {
    dart: { base: buildDartBase, head: buildDartHead },
    mortar: { base: buildMortarBase, head: buildMortarHead },
    frost: { base: buildFrostBase, head: buildFrostHead },
    tesla: { base: buildTeslaBase, head: buildTeslaHead },
  };

  for (const id of ['dart', 'mortar', 'frost', 'tesla'] as const) {
    cache.set(`${id}:1:base`, { baseGeo: builders[id].base(1), headGeo: builders[id].head(1) });
    cache.set(`${id}:2:base`, { baseGeo: builders[id].base(2), headGeo: builders[id].head(2) });
    cache.set(`${id}:3:A`, { baseGeo: builders[id].base(3, 'A'), headGeo: builders[id].head(3, 'A') });
    cache.set(`${id}:3:B`, { baseGeo: builders[id].base(3, 'B'), headGeo: builders[id].head(3, 'B') });
  }
  return cache;
}

export function createStarCrownGeometry(stars: 1 | 2): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  if (stars === 1) {
    parts.push(part(new THREE.OctahedronGeometry(0.085, 0), PAL.gold, 0, 0, 0, 0, 0, 0, 1.1, 1.1, 0.55));
  } else {
    parts.push(part(new THREE.OctahedronGeometry(0.08, 0), PAL.gold, -0.1, 0, 0, 0, 0, 0, 1.0, 1.0, 0.5));
    parts.push(part(new THREE.OctahedronGeometry(0.08, 0), PAL.gold, 0.1, 0, 0, 0, 0, 0, 1.0, 1.0, 0.5));
  }
  return mergeList(parts);
}
