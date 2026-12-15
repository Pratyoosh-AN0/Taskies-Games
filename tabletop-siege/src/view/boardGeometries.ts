import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function bakePart(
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

function mergeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) throw new Error('Failed to merge board geometries');
  return merged;
}

export function createBeveledTileGeometry(): THREE.BufferGeometry {
  return new RoundedBoxGeometry(0.985, 0.2, 0.985, 2, 0.025);
}

/** Wooden peg-tree & toadstool prop geometry for scenery ('x') tiles. */
export function createSceneryPropGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Turned oak trunk
    bakePart(new THREE.CylinderGeometry(0.08, 0.12, 0.24, 10), 0x8a5a3b, 0, 0.12, 0),
    // Bottom painted foliage cone
    bakePart(new THREE.ConeGeometry(0.3, 0.34, 10), 0x4b7f3a, 0, 0.36, 0),
    // Upper canopy tier
    bakePart(new THREE.ConeGeometry(0.22, 0.3, 10), 0x62994c, 0, 0.56, 0),
    // Side toy toadstool cap & stem
    bakePart(new THREE.CylinderGeometry(0.035, 0.04, 0.1, 8), 0xfdf6e7, 0.23, 0.05, 0.18),
    bakePart(
      new THREE.SphereGeometry(0.095, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
      0xff6b8b,
      0.23,
      0.09,
      0.18,
    ),
  ];
  return mergeParts(parts);
}

/** Wind-up Spawn Toy Box Arch ('S' tile). */
export function createSpawnArchGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Left & right wooden pillars
    bakePart(new THREE.BoxGeometry(0.14, 0.44, 0.42), 0x2b2d42, -0.26, 0.22, 0),
    bakePart(new THREE.BoxGeometry(0.14, 0.44, 0.42), 0x2b2d42, 0.26, 0.22, 0),
    // Top roof beam
    bakePart(new THREE.BoxGeometry(0.7, 0.14, 0.48), 0xd90429, 0, 0.48, 0),
    // Gold trim cornice & wind-up emblem
    bakePart(new THREE.BoxGeometry(0.74, 0.06, 0.52), 0xffc857, 0, 0.56, 0),
    bakePart(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 8), 0xffc857, 0, 0.65, 0),
    bakePart(new THREE.TorusGeometry(0.07, 0.022, 6, 12), 0xffc857, 0, 0.74, 0, 0, Math.PI / 2),
  ];
  return mergeParts(parts);
}

/** Single 1/10th birthday cake wedge centered at origin (rotate around Y for each of the 10 slices). */
export function createCakeSliceGeometry(): THREE.BufferGeometry {
  const sliceAngle = (Math.PI * 2) / 10;
  const r = 0.36;
  const theta = sliceAngle * 0.94;
  const parts: THREE.BufferGeometry[] = [
    // Sponge bottom
    bakePart(new THREE.CylinderGeometry(r, r * 1.02, 0.18, 6, 1, false, 0, theta), 0xfdf6e7, 0, 0.09, 0),
    // Berry jam middle layer
    bakePart(new THREE.CylinderGeometry(r * 1.01, r * 1.01, 0.05, 6, 1, false, 0, theta), 0xd90429, 0, 0.2, 0),
    // Pink frosting cap
    bakePart(new THREE.CylinderGeometry(r * 1.04, r * 1.02, 0.1, 6, 1, false, 0, theta), 0xff6b8b, 0, 0.27, 0),
    // Cream dollop near outer rim
    bakePart(
      new THREE.SphereGeometry(0.055, 8, 6),
      0xfffdf7,
      Math.sin(theta * 0.5) * 0.24,
      0.34,
      Math.cos(theta * 0.5) * 0.24,
    ),
    // Candy sprinkle
    bakePart(
      new THREE.SphereGeometry(0.022, 6, 4),
      0xffc857,
      Math.sin(theta * 0.5) * 0.14,
      0.335,
      Math.cos(theta * 0.5) * 0.14,
    ),
  ];
  return mergeParts(parts);
}

/** Framed wooden board tray rim + kitchen tabletop perimeter props (single static draw call). */
export function createTableFramingGeometry(cols: number, rows: number): THREE.BufferGeometry {
  const w = cols;
  const d = rows;
  const rim = 0.28;
  const parts: THREE.BufferGeometry[] = [
    // Solid walnut tray floor under tiles so 1.5mm tile seams never show gaps
    bakePart(new THREE.BoxGeometry(w, 0.08, d), 0x4e2e1b, 0, -0.06, 0),
    // North/South/East/West wooden board frame rails
    bakePart(new THREE.BoxGeometry(w + rim * 2, 0.26, rim), 0x6f4329, 0, 0.03, -(d / 2 + rim / 2)),
    bakePart(new THREE.BoxGeometry(w + rim * 2, 0.26, rim), 0x6f4329, 0, 0.03, d / 2 + rim / 2),
    bakePart(new THREE.BoxGeometry(rim, 0.26, d), 0x6f4329, -(w / 2 + rim / 2), 0.03, 0),
    bakePart(new THREE.BoxGeometry(rim, 0.26, d), 0x6f4329, w / 2 + rim / 2, 0.03, 0),
    // Corner brass brackets
    bakePart(new THREE.BoxGeometry(0.34, 0.28, 0.34), 0xffc857, -(w / 2 + rim / 2), 0.03, -(d / 2 + rim / 2)),
    bakePart(new THREE.BoxGeometry(0.34, 0.28, 0.34), 0xffc857, w / 2 + rim / 2, 0.03, -(d / 2 + rim / 2)),
    bakePart(new THREE.BoxGeometry(0.34, 0.28, 0.34), 0xffc857, -(w / 2 + rim / 2), 0.03, d / 2 + rim / 2),
    bakePart(new THREE.BoxGeometry(0.34, 0.28, 0.34), 0xffc857, w / 2 + rim / 2, 0.03, d / 2 + rim / 2),
    // Perimeter props outside board framing:
    // Upper-left wooden mug coaster + mug
    bakePart(new THREE.CylinderGeometry(0.65, 0.68, 0.06, 16), 0xdeb887, -7.6, -0.07, -3.2),
    bakePart(new THREE.CylinderGeometry(0.42, 0.4, 0.65, 16), 0xfdf6e7, -7.6, 0.25, -3.2),
    bakePart(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 14), 0x5c3a21, -7.6, 0.56, -3.2),
    // Lower-right stacked toy blocks
    bakePart(new THREE.BoxGeometry(0.66, 0.66, 0.66), 0x3f6e9a, 7.6, 0.23, 3.1, 0, 0.22, 0),
    bakePart(new THREE.BoxGeometry(0.58, 0.58, 0.58), 0xff6b8b, 7.55, 0.85, 3.05, 0, -0.35, 0),
    bakePart(new THREE.BoxGeometry(0.5, 0.5, 0.5), 0xffc857, 7.65, 1.38, 3.12, 0, 0.14, 0),
    // Upper-right wooden pencil resting cleanly on table outside frame
    bakePart(new THREE.CylinderGeometry(0.08, 0.08, 2.0, 6), 0xffc857, 7.9, 0.01, -3.55, 0, 0, Math.PI / 2),
    bakePart(new THREE.ConeGeometry(0.08, 0.24, 6), 0xf4d5a6, 6.78, 0.01, -3.55, 0, 0, Math.PI / 2),
    bakePart(new THREE.CylinderGeometry(0.082, 0.082, 0.18, 8), 0xff6b8b, 8.99, 0.01, -3.55, 0, 0, Math.PI / 2),
  ];
  return mergeParts(parts);
}
