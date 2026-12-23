import * as THREE from 'three';
import { PROP_SPECS } from '../../data/props';

/** Merge parts into one non-indexed geometry with baked vertex colours (multiplied by instance colour). */
function merge(parts: { geo: THREE.BufferGeometry; hex: number }[]): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], col: number[] = [];
  const c = new THREE.Color();
  for (const { geo, hex } of parts) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    c.setHex(hex);
    pos.push(...(g.attributes.position.array as Float32Array));
    nor.push(...(g.attributes.normal.array as Float32Array));
    uv.push(...(g.attributes.uv.array as Float32Array));
    for (let i = 0; i < g.attributes.position.count; i += 1) col.push(c.r, c.g, c.b);
    g.dispose(); geo.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return out;
}

/** Side profile (z,y) extruded with a soft bevel. */
function profile(pts: [number, number][], width: number, bevel: number): THREE.BufferGeometry {
  const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2);
  return g;
}

/** Chunky toy car, real-world units, origin at the prop centre (0.4 above the road). */
export function createCarGeometry(): THREE.BufferGeometry {
  const parts: { geo: THREE.BufferGeometry; hex: number }[] = [
    { geo: profile([[-1.68, -0.12], [1.68, -0.12], [1.72, 0.22], [1.55, 0.42], [-1.6, 0.46], [-1.72, 0.25]], 1.8, 0.08), hex: 0xffffff },
    { geo: profile([[-1.25, 0.46], [0.75, 0.46], [0.3, 1.0], [-0.95, 1.0]], 1.5, 0.05), hex: 0x1b2c3a },
    { geo: new THREE.BoxGeometry(1.42, 0.08, 1.2).translate(0, 1.06, -0.32), hex: 0xffffff },
    { geo: new THREE.BoxGeometry(1.7, 0.14, 0.1).translate(0, -0.02, 1.79), hex: 0x4a4a4e },
    { geo: new THREE.BoxGeometry(1.7, 0.14, 0.1).translate(0, -0.02, -1.79), hex: 0x4a4a4e },
  ];
  for (const x of [-0.62, 0.62]) {
    parts.push({ geo: new THREE.BoxGeometry(0.34, 0.16, 0.06).translate(x, 0.24, 1.8), hex: 0xfff4c8 });
    parts.push({ geo: new THREE.BoxGeometry(0.34, 0.14, 0.06).translate(x, 0.27, -1.8), hex: 0xd42a20 });
  }
  for (const x of [-0.86, 0.86]) for (const z of [-1.08, 1.08]) {
    parts.push({ geo: new THREE.CylinderGeometry(0.36, 0.36, 0.26, 14).rotateZ(Math.PI / 2).translate(x, -0.06, z), hex: 0x17181c });
    parts.push({ geo: new THREE.CylinderGeometry(0.18, 0.18, 0.28, 10).rotateZ(Math.PI / 2).translate(x, -0.06, z), hex: 0xd8d4cc });
  }
  return merge(parts);
}

/** Rounded toy tree: trunk plus three leaf clumps. */
export function createTreeGeometry(): THREE.BufferGeometry {
  const parts: { geo: THREE.BufferGeometry; hex: number }[] = [
    { geo: new THREE.CylinderGeometry(0.13, 0.2, 1.7, 7).translate(0, 0.85, 0), hex: 0x7a4e33 },
  ];
  const clumps: [number, number, number, number, number][] = [
    [0, 2.35, 0, 0.98, 0x5fa348], [0.55, 1.95, 0.25, 0.68, 0x4c8f43], [-0.5, 2.0, -0.3, 0.72, 0x55994a], [0.1, 2.95, -0.1, 0.62, 0x7fbb52],
  ];
  for (const [x, y, z, r, hex] of clumps) parts.push({ geo: new THREE.IcosahedronGeometry(r, 2).translate(x, y, z), hex });
  return merge(parts);
}

// Street props: real-world sizes from PROP_SPECS, origin at the prop centre, colours baked in.
const box = (w: number, h: number, d: number, x: number, y: number, z: number) =>
  new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const tube = (top: number, bottom: number, h: number, y: number, sides = 10) =>
  new THREE.CylinderGeometry(top, bottom, h, sides).translate(0, y, 0);

/** Thin tapered pole, curved arm, warm lamp head. */
export function createLampGeometry(): THREE.BufferGeometry {
  const { sx, sy, colorHex, accentHex } = PROP_SPECS.streetlamp;
  const base = -sy / 2, bend = 0.34, neck = sy / 2 - bend - 0.05, reach = bend + 0.3;
  return merge([
    { geo: tube(sx * 0.4, sx * 0.5, 0.25, base + 0.125), hex: colorHex },
    { geo: tube(0.06, 0.1, neck - base, (neck + base) / 2, 8), hex: colorHex },
    { geo: new THREE.TorusGeometry(bend, 0.05, 6, 10, Math.PI / 2).rotateY(Math.PI / 2).translate(0, neck, bend), hex: colorHex },
    { geo: box(0.1, 0.1, 0.22, 0, neck + bend, bend + 0.1), hex: colorHex },
    { geo: tube(0.1, 0.22, 0.16, neck + bend - 0.04).translate(0, 0, reach), hex: colorHex },
    { geo: tube(0.16, 0.11, 0.18, neck + bend - 0.21).translate(0, 0, reach), hex: accentHex },
  ]);
}

/** Tapered bin with a lid. */
export function createBinGeometry(): THREE.BufferGeometry {
  const { sx, sy, colorHex } = PROP_SPECS.trash_can;
  const r = sx / 2, body = sy - 0.16;
  return merge([
    { geo: tube(r * 0.92, r * 0.72, body, (body - sy) / 2, 12), hex: colorHex },
    { geo: tube(r, r, 0.08, sy / 2 - 0.12, 12), hex: 0x3d4d57 },
    { geo: tube(r * 0.35, r * 0.9, 0.06, sy / 2 - 0.05, 12), hex: 0x6f8794 },
    { geo: box(0.16, 0.04, 0.05, 0, sy / 2 - 0.02, 0), hex: 0x2c373e },
  ]);
}

/** Wooden crate: planks over a dark core, inside a frame. */
export function createCrateGeometry(): THREE.BufferGeometry {
  const { sx: s, colorHex } = PROP_SPECS.crate;
  const t = 0.09, e = s / 2 - t / 2, frame = 0x8a623c;
  const parts = [{ geo: box(s - t, s - t, s - t, 0, 0, 0), hex: 0x5e432b }];
  const plank = (s - t * 2) / 3 - 0.02;
  for (let i = -1; i <= 1; i += 1) {
    const o = i * (plank + 0.02);
    for (const f of [-e, e]) {
      parts.push({ geo: box(s - t * 2, plank, 0.03, 0, o, f), hex: colorHex });
      parts.push({ geo: box(0.03, plank, s - t * 2, f, o, 0), hex: colorHex });
      parts.push({ geo: box(plank, 0.03, s - t * 2, o, f, 0), hex: colorHex });
    }
  }
  for (const a of [-e, e]) for (const b of [-e, e]) {
    parts.push({ geo: box(s, t, t, 0, a, b), hex: frame });
    parts.push({ geo: box(t, s, t, a, 0, b), hex: frame });
    parts.push({ geo: box(t, t, s, a, b, 0), hex: frame });
  }
  return merge(parts);
}

/** Rounded-top mailbox on a post. */
export function createMailboxGeometry(): THREE.BufferGeometry {
  const { sx, sy, sz, colorHex } = PROP_SPECS.mailbox;
  const r = sx / 2, shoulder = sy / 2 - r, floor = shoulder - 0.3;
  return merge([
    { geo: box(0.12, floor + sy / 2, 0.12, 0, (floor - sy / 2) / 2, 0), hex: 0x4a4a4e },
    { geo: box(sx, shoulder - floor, sz, 0, (shoulder + floor) / 2, 0), hex: colorHex },
    { geo: new THREE.CylinderGeometry(r, r, sz, 12, 1, false, Math.PI / 2, Math.PI).rotateX(Math.PI / 2).translate(0, shoulder, 0), hex: colorHex },
    { geo: box(0.3, 0.05, 0.02, 0, shoulder, sz / 2 + 0.01), hex: 0x17181c },
    { geo: box(0.03, 0.22, 0.08, r + 0.015, shoulder, -0.08), hex: 0xd42a20 },
  ]);
}

/** Cafe chair: seat, back and four legs. */
export function createChairGeometry(): THREE.BufferGeometry {
  const { sx, sy, sz, colorHex } = PROP_SPECS.cafe_chair;
  const x = sx / 2 - 0.04, z = sz / 2 - 0.04, seat = 0.02, metal = 0x4a4a4e;
  const parts = [
    { geo: box(sx, 0.07, sz, 0, seat, 0), hex: colorHex },
    { geo: box(sx, 0.18, 0.05, 0, sy / 2 - 0.09, -z), hex: colorHex },
  ];
  for (const px of [-x, x]) {
    for (const pz of [-z, z]) parts.push({ geo: box(0.05, seat + sy / 2, 0.05, px, (seat - sy / 2) / 2, pz), hex: metal });
    parts.push({ geo: box(0.05, sy / 2 - seat, 0.05, px, (sy / 2 + seat) / 2, -z), hex: metal });
  }
  return merge(parts);
}
