import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ROTORS, SOLIDS, type Solid } from '../data/level.ts';
import type { ClimbSim } from '../sim/ClimbSim.ts';

const FRONT = 0.55;

/** Collects vertex-coloured parts and bakes them into one geometry. */
export class Parts {
  private readonly list: THREE.BufferGeometry[] = [];
  private readonly m = new THREE.Matrix4();
  private readonly col = new THREE.Color();

  add(geo: THREE.BufferGeometry, hex: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, shade?: (y: number) => number): this {
    const g = geo.index ? geo.toNonIndexed() : geo;
    this.m.makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
    g.applyMatrix4(this.m);
    this.col.set(hex);
    const pos = g.getAttribute('position'), c = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const k = shade ? shade(pos.getY(i)) : 1;
      c[i * 3] = this.col.r * k; c[i * 3 + 1] = this.col.g * k; c[i * 3 + 2] = this.col.b * k;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.deleteAttribute('uv');
    this.list.push(g);
    return this;
  }

  get empty(): boolean { return this.list.length === 0; }
  bake(): THREE.BufferGeometry {
    const out = mergeGeometries(this.list);
    for (const g of this.list) g.dispose();
    this.list.length = 0;
    return out;
  }
}

const block = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const disc = (r: number, d: number, seg = 28) => new THREE.CylinderGeometry(r, r, d, seg).rotateX(Math.PI / 2);

/** Extrudes the collision polygon itself, so the outline you see is the outline you hit. */
function slab(pts: number[], depth: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  for (let i = 0; i < pts.length; i += 2) (i ? s.lineTo(pts[i], pts[i + 1]) : s.moveTo(pts[i], pts[i + 1]));
  const b = 0.05;
  const g = new THREE.ExtrudeGeometry(s, { depth: depth - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 2 });
  return g.translate(0, 0, FRONT - depth + b);
}

/** Text decals share one atlas, one material and one draw call. */
const NOTES: { text: string[]; bg: string; ink: string; x: number; y: number; w: number; h: number; r: number }[] = [
  { text: ['TODO:', 'everything'], bg: '#ffe066', ink: '#3b2f12', x: -3.2, y: 3.2, w: 1.7, h: 1.7, r: 0.06 },
  { text: ['push hard', 'land soft'], bg: '#fff7e0', ink: '#2b3a4a', x: -3.0, y: 6.2, w: 2.3, h: 1.5, r: -0.05 },
  { text: ['no saves', 'no mercy'], bg: '#ff9aa8', ink: '#4a1622', x: -5.2, y: 9.8, w: 1.7, h: 1.6, r: 0.09 },
  { text: ['due', 'YESTERDAY'], bg: '#ffe066', ink: '#8c1f28', x: 20.6, y: 6.6, w: 1.9, h: 1.7, r: -0.07 },
  { text: ['final_v7', '_REAL.zip'], bg: '#a9e5bb', ink: '#17402a', x: -8.2, y: 13.6, w: 1.9, h: 1.7, r: -0.05 },
  { text: ['decaf', '(never)'], bg: '#ffe066', ink: '#3b2f12', x: -12.6, y: 21.4, w: 1.6, h: 1.5, r: 0.07 },
  { text: ['#1 INTERN'], bg: '#3a2a12', ink: '#ffd977', x: 11.7, y: 24.9, w: 1.5, h: 0.5, r: 0 },
  { text: ['INVOICES'], bg: '#fff7e0', ink: '#1d3f66', x: 13.3, y: 39.4, w: 1.0, h: 1.5, r: 0 },
  { text: ['BUGS', 'A - Z'], bg: '#fff7e0', ink: '#6b1d1d', x: 10.32, y: 39.0, w: 0.95, h: 1.3, r: 0 },
  { text: ['almost'], bg: '#ffe066', ink: '#3b2f12', x: 9.6, y: 34.2, w: 1.0, h: 0.9, r: 0.1 },
  { text: ['SHIP IT'], bg: '#e5383b', ink: '#ffffff', x: 7.6, y: 41.16, w: 1.35, h: 0.36, r: 0 },
];

function buildNotes(): THREE.Mesh {
  const cell = 256, cols = 4, rows = Math.ceil(NOTES.length / cols);
  const cv = document.createElement('canvas');
  cv.width = cell * cols; cv.height = cell * rows;
  const g = cv.getContext('2d')!;
  const geos: THREE.BufferGeometry[] = [];
  NOTES.forEach((n, i) => {
    const cx = (i % cols) * cell, cy = Math.floor(i / cols) * cell;
    g.fillStyle = n.bg; g.fillRect(cx, cy, cell, cell);
    g.fillStyle = n.ink; g.textAlign = 'center'; g.textBaseline = 'middle';
    const stretch = n.w / n.h;
    let px = 74;
    g.font = `800 ${px}px "Segoe UI", system-ui, sans-serif`;
    const widest = Math.max(...n.text.map((t) => g.measureText(t).width));
    px = Math.min(n.text.length === 1 ? 150 : 84, (px * 220 * stretch) / widest, 180 / n.text.length);
    g.font = `800 ${px}px "Segoe UI", system-ui, sans-serif`;
    n.text.forEach((t, k) => {
      g.save();
      g.translate(cx + cell / 2, cy + cell / 2 + (k - (n.text.length - 1) / 2) * px * 1.15);
      g.scale(1 / stretch, 1);
      g.fillText(t, 0, 0);
      g.restore();
    });
    const q = new THREE.PlaneGeometry(n.w, n.h);
    const uv = q.getAttribute('uv');
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (cx + uv.getX(k) * cell) / cv.width, 1 - (cy + (1 - uv.getY(k)) * cell) / cv.height);
    q.rotateZ(n.r).translate(n.x, n.y, FRONT + 0.1);
    geos.push(q);
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mesh = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  mesh.receiveShadow = true;
  return mesh;
}

/** Front-face dressing. Purely visual: nothing here sticks out past the collision outline. */
function dress(s: Solid, lit: Parts, glow: Parts): void {
  if (!s.pts) return;
  const xs = s.pts.filter((_, i) => i % 2 === 0), ys = s.pts.filter((_, i) => i % 2 === 1);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, f = FRONT + 0.01;
  switch (s.look) {
    case 'book':
      if (w > h) {
        lit.add(block(0.12, h * 0.96, 0.03), '#f3d9a0', x0 + 0.45, cy, f).add(block(0.12, h * 0.96, 0.03), '#f3d9a0', x1 - 0.45, cy, f)
          .add(block(w * 0.42, h * 0.16, 0.03), '#f7ecd2', cx, cy, f);
      } else {
        lit.add(block(w * 0.96, 0.1, 0.03), '#f3d9a0', cx, y0 + 0.4, f).add(block(w * 0.96, 0.1, 0.03), '#f3d9a0', cx, y1 - 0.4, f)
          .add(block(w * 0.2, h * 0.4, 0.03), '#f7ecd2', cx, cy, f);
      }
      break;
    case 'eraser': lit.add(block(w * 0.6, h * 0.99, 0.04), '#3a78b0', cx + w * 0.17, cy, f); break;
    case 'cabinet':
      for (let i = 0; i < 4; i++) {
        const y = 1.9 + i * 3.8;
        lit.add(block(w - 0.7, 3.4, 0.05), '#6a9199', cx, y, f).add(block(2.2, 0.22, 0.24), '#d9c48e', cx + 1.5, y + 0.9, f + 0.1);
      }
      break;
    case 'tower':
      lit.add(block(w - 0.6, h - 0.6, 0.04), '#1d2127', cx, cy, f).add(block(1.9, 0.5, 0.06), '#3a4049', x0 + 1.35, y1 - 1.0, f);
      for (let i = 0; i < 9; i++) lit.add(block(2.2, 0.08, 0.05), '#3f4650', x1 - 1.6, 0.8 + i * 0.26, f + 0.02);
      for (const y of [2.2, 4.6]) {
        glow.add(new THREE.TorusGeometry(0.86, 0.06, 8, 40), y < 3 ? '#4fd6e8' : '#ff6fae', x0 + 1.75, y, f + 0.03);
        for (let k = 0; k < 7; k++) lit.add(block(0.62, 0.17, 0.03), '#4a525d', x0 + 1.75 + Math.cos(k * 0.898) * 0.42, y + Math.sin(k * 0.898) * 0.42, f + 0.02, 0, 0, k * 0.898 + 0.5);
      }
      glow.add(disc(0.09, 0.05, 14), '#7CFFB2', x1 - 0.7, y1 - 0.9, f + 0.02);
      break;
    case 'machine':
      if (w > 4) {
        lit.add(block(2.6, 2.0, 0.06), '#5e1c25', x1 - 1.8, y1 - 1.7, f).add(disc(0.52, 0.1), '#efe4cf', x1 - 2.3, y1 - 1.6, f + 0.05)
          .add(block(0.05, 0.4, 0.04), '#8c2f39', x1 - 2.25, y1 - 1.45, f + 0.12, 0, 0, -0.5);
        glow.add(disc(0.12, 0.06, 14), '#ffb347', x1 - 1.1, y1 - 1.3, f + 0.04).add(disc(0.12, 0.06, 14), '#7CFFB2', x1 - 1.1, y1 - 1.9, f + 0.04);
      } else lit.add(block(0.5, 0.3, 0.5), '#c7ccd2', x1 - 0.5, y0 - 0.1, 0);
      break;
    case 'box': lit.add(block(0.34, h * 0.99, 0.03), '#f0dcb0', cx, cy, f).add(block(w * 0.3, h * 0.2, 0.04), '#fff7e6', x0 + w * 0.24, y0 + h * 0.24, f); break;
    case 'wall': {
      // Wardrobe doors: big framed panels, so the edges of the world read as furniture
      const inner = s.pts[2] > 0 && x0 > 0 ? x0 + 2.6 : x1 - 2.6;
      const top = x0 > 0 ? 13 : 58;
      for (let y = 1; y < top; y += 6.4) {
        const ph = Math.min(5.8, top - y);
        lit.add(block(4.0, ph, 0.05), '#46536a', inner, y + ph / 2, f).add(block(3.4, ph - 0.6, 0.05), '#303a4b', inner, y + ph / 2, f + 0.03);
      }
      break;
    }
    case 'phone': glow.add(block(w - 0.16, h * 0.5, 0.03), '#6fb7ff', cx, cy, f); break;
    case 'binder': lit.add(disc(0.2, 0.05), '#e8e4da', cx, y0 + 0.7, f).add(disc(0.12, 0.07), '#20262e', cx, y0 + 0.7, f); break;
    case 'trophy':
      lit.add(new THREE.LatheGeometry([[0, 0], [0.5, 0], [0.16, 0.16], [0.13, 0.5], [0.5, 0.75], [0.62, 1.4], [0.56, 1.4]].map(([a, b]) => new THREE.Vector2(a, b)), 24), '#ffd36b', cx, y1, -0.95);
      break;
    case 'shelf':
      for (let x = x0 + 1; x < x1; x += 3.2) lit.add(block(0.14, 0.5, 1.3), '#4d3320', x, y0 - 0.25, -0.7);
      break;
    case 'desk':
      for (let i = 0; i < 6; i++) lit.add(block(w, 0.03, 0.02), '#7a4826', cx, -0.35 - i * 0.5, f);
      break;
    default: break;
  }
}

export class MountainView {
  readonly group = new THREE.Group();
  private readonly rotors: THREE.Group[] = [];
  private readonly button: THREE.Mesh;
  private press = 0;

  constructor() {
    const lit = new Parts(), glow = new Parts(), glass = new Parts();
    const rLit = ROTORS.map(() => new Parts());
    const buttonParts = new Parts();

    for (const s of SOLIDS) {
      const depth = 2.2 * s.z;
      const target = s.rotor >= 0 ? rLit[s.rotor] : s.look === 'mug' || s.look === 'coffee' || s.look === 'globe' ? glass : s.look === 'button' ? buttonParts : lit;
      if (s.pts) {
        const y0 = Math.min(...s.pts.filter((_, i) => i % 2)), y1 = Math.max(...s.pts.filter((_, i) => i % 2));
        const tall = y1 - y0;
        // A touch darker towards the bottom of tall things grounds them
        target.add(slab(s.pts, depth), s.tint, 0, 0, 0, 0, 0, 0, (y) => (tall > 1.5 ? 0.62 + 0.38 * Math.min(1, (y - y0) / Math.min(tall, 6)) : 1));
      }
      if (s.rotor < 0) dress(s, lit, glow);
    }

    // Round things, built to their collision radius
    for (const s of SOLIDS) {
      if (!s.c) continue;
      const [x, y, r] = s.c;
      if (s.look === 'globe') {
        glass.add(new THREE.SphereGeometry(r, 32, 22), s.tint, x, y, 0);
        lit.add(new THREE.CylinderGeometry(0.75, 0.95, 0.22, 28), '#6d3f2a', x, 23.86, 0)
          .add(new THREE.ConeGeometry(0.36, 0.8, 9), '#3f8f5a', x - 0.1, y - 0.2, 0).add(new THREE.ConeGeometry(0.27, 0.6, 9), '#4fa86c', x - 0.1, y + 0.15, 0)
          .add(new THREE.SphereGeometry(r * 0.86, 20, 8, 0, 6.3, 2.3, 0.9), '#f4f8ff', x, y, 0);
      } else if (s.look === 'cactus') {
        lit.add(new THREE.SphereGeometry(r, 22, 16), s.tint, x, y, 0).add(new THREE.CylinderGeometry(0.62, 0.5, 0.42, 20), '#d2734b', x, 29.3, 0);
        for (let i = 0; i < 46; i++) {
          const a = i * 2.4, b = Math.acos(1 - (1.5 * (i + 0.5)) / 46);
          const dx = Math.sin(b) * Math.cos(a), dy = Math.cos(b), dz = Math.sin(b) * Math.sin(a);
          const spike = new THREE.ConeGeometry(0.022, 0.2, 4).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz)));
          lit.add(spike, '#f7efc9', x + dx * r, y + dy * r, dz * r);
        }
        lit.add(new THREE.SphereGeometry(0.17, 12, 8), '#ff7fa8', x, y + r - 0.04, 0);
      } else if (s.look === 'tape') {
        const p = rLit[s.rotor];
        p.add(new THREE.TorusGeometry(r - 0.3, 0.3, 14, 44).scale(1, 1, 2), s.tint, x, y, 0).add(disc(r - 0.55, 0.9), '#c9573f', x, y, 0);
        for (let k = 0; k < 5; k++) p.add(block(0.62, 0.12, 0.06), '#f2ebdc', x + Math.cos(k * 1.257) * 0.36, y + Math.sin(k * 1.257) * 0.36, 0.48, 0, 0, k * 1.257);
        p.add(block(0.1, 0.5, 0.05), '#b79f5e', x, y + r - 0.32, 0.6);
        lit.add(block(2.0, 0.22, 1.3), '#23272e', x, 23.86, 0).add(block(0.24, 1.7, 0.2), '#23272e', x, 24.6, -0.8);
      } else if (s.look === 'pendulum') {
        const p = rLit[s.rotor], ro = ROTORS[s.rotor], L = ro.y - y;
        p.add(new THREE.CylinderGeometry(0.035, 0.035, L - r, 8), '#d8dde3', x, y + r + (L - r) / 2, 0);
        if (s.tint === '#d9a441') {
          p.add(disc(r, 0.34, 36), s.tint, x, y, 0).add(disc(r * 0.82, 0.38, 36), '#fff7e6', x, y, 0)
            .add(block(0.05, 0.34, 0.03), '#2b2b2b', x, y + 0.15, 0.2).add(block(0.05, 0.26, 0.03), '#2b2b2b', x + 0.1, y - 0.05, 0.2, 0, 0, 1.2);
        } else {
          p.add(new THREE.SphereGeometry(r, 26, 18), s.tint, x, y, 0).add(new THREE.TorusGeometry(r * 1.0, 0.05, 8, 30).rotateX(Math.PI / 2), '#fff7e6', x, y, 0);
        }
        lit.add(new THREE.SphereGeometry(0.12, 12, 8), '#8a929c', ro.x, ro.y, 0).add(block(0.1, 0.1, 5), '#4a525d', ro.x, ro.y, -2.5);
      }
    }
    // Lamp head at the foot of the long arm
    lit.add(new THREE.ConeGeometry(1.0, 1.3, 26, 1, true), '#2e3440', 4.2, 32.0, -0.6, 0, 0, -0.9);
    glow.add(new THREE.SphereGeometry(0.42, 16, 12), '#ffe2a0', 4.0, 31.85, -0.6);
    // Mug handle
    glass.add(new THREE.TorusGeometry(0.75, 0.13, 10, 24, Math.PI), '#f6efe2', 15.75, 1.9, -0.4, 0, 0, -Math.PI / 2);

    const litMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide });
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = shadow; m.receiveShadow = shadow;
      this.group.add(m);
      return m;
    };
    add(lit.bake(), litMat);
    add(glow.bake(), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), false);
    add(glass.bake(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, transparent: true, opacity: 0.5, depthWrite: false }), false).renderOrder = 3;
    this.button = add(buttonParts.bake(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, emissive: '#ff2a2a', emissiveIntensity: 0.5 }));
    const notes = buildNotes();
    this.group.add(notes);

    ROTORS.forEach((r, i) => {
      const g = new THREE.Group();
      g.position.set(r.x, r.y, 0);
      if (SOLIDS.some((s) => s.look === 'ruler' && s.rotor === i)) {
        for (let k = 0; k < 15; k++) rLit[i].add(block(0.025, k % 5 ? 0.07 : 0.13, 0.02), '#5b4313', 14.45 + k * 0.2, 5.5, FRONT + 0.02);
      }
      const m = new THREE.Mesh(rLit[i].bake().translate(-r.x, -r.y, 0), litMat);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
      this.rotors.push(g);
      this.group.add(g);
    });
  }

  pressButton(): void { this.press = 1; }
  resetButton(): void { this.press = 0; }

  update(sim: ClimbSim, time: number, dt: number): void {
    for (let i = 0; i < this.rotors.length; i++) this.rotors[i].rotation.z = sim.angle[i];
    this.button.position.y += (-(this.press * 0.3) - this.button.position.y) * Math.min(1, dt * 14);
    (this.button.material as THREE.MeshStandardMaterial).emissiveIntensity = this.press ? 1.4 : 0.35 + 0.35 * Math.sin(time * 3.2);
  }
}
