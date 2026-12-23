import * as THREE from 'three';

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
