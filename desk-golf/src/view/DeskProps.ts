import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { ThemeDef } from './ThemeConfig';

/**
 * Everything on the desk around the course, baked into two meshes (lit and glowing).
 * Scale: 1 unit is about 10 cm, taken from the golf ball. Anything taller than ~2.5 units stays
 * far from the course, so it can never come between the camera and the ball.
 */
export interface DeskPropGeometry {
  lit: THREE.BufferGeometry;
  glow: THREE.BufferGeometry;
}

const DESK_Y = -0.65;

class Builder {
  readonly parts: THREE.BufferGeometry[] = [];
  private readonly frame = new THREE.Matrix4();
  private readonly local = new THREE.Matrix4();
  private readonly color = new THREE.Color();

  at(x: number, z: number, yaw = 0): this {
    this.frame.makeRotationY(yaw).setPosition(x, DESK_Y, z);
    return this;
  }

  add(geo: THREE.BufferGeometry, hex: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): this {
    const g = geo.index ? geo.toNonIndexed() : geo;
    this.local.makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
    g.applyMatrix4(this.local).applyMatrix4(this.frame);
    this.color.set(hex);
    const n = g.getAttribute('position').count;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) this.color.toArray(col, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.deleteAttribute('uv');
    this.parts.push(g);
    return this;
  }

  merge(): THREE.BufferGeometry {
    const out = mergeGeometries(this.parts);
    for (const p of this.parts) p.dispose();
    return out;
  }
}

const rbox = (w: number, h: number, d: number, r = 0.06) => new RoundedBoxGeometry(w, h, d, 1, Math.min(r, h * 0.49));
const cyl = (r0: number, r1: number, h: number, seg = 20) => new THREE.CylinderGeometry(r0, r1, h, seg);

/** Keycap: a box with a narrower top. 12 triangles; there are 65 of them. */
function keycap(w: number, h: number, d: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setXYZ(i, p.getX(i) * (1 - 0.07 / w), p.getY(i), p.getZ(i) * 0.8);
  g.computeVertexNormals();
  return g;
}

function book(b: Builder, y: number, w: number, d: number, h: number, cover: string, yaw: number): number {
  b.add(rbox(w, 0.07, d, 0.03), cover, 0, y + 0.035, 0, 0, yaw)
    .add(new THREE.BoxGeometry(w - 0.14, h - 0.12, d - 0.14), '#f3ead8', 0.03 * Math.cos(yaw), y + h / 2, 0, 0, yaw)
    .add(rbox(w, 0.07, d, 0.03), cover, 0, y + h - 0.035, 0, 0, yaw)
    .add(new THREE.BoxGeometry(0.09, h, d), cover, (-w / 2 + 0.045) * Math.cos(yaw), y + h / 2, (w / 2 - 0.045) * Math.sin(yaw), 0, yaw);
  return y + h;
}

function mug(b: Builder, color: string, fill: string): void {
  b.add(cyl(0.95, 1.0, 0.07, 28), '#7b5637', 0, 0.035)
    .add(new THREE.LatheGeometry(
      [[0, 0.08], [0.52, 0.08], [0.58, 0.14], [0.6, 1.2], [0.57, 1.24], [0.53, 1.2], [0.52, 1.02]].map(([x, y]) => new THREE.Vector2(x, y)), 28), color)
    .add(new THREE.CircleGeometry(0.53, 28), fill, 0, 1.03, 0, -Math.PI / 2)
    .add(new THREE.TorusGeometry(0.33, 0.075, 10, 22, Math.PI), color, 0.58, 0.66, 0, 0, 0, -Math.PI / 2);
}

export function createDeskProps(theme: ThemeDef): DeskPropGeometry {
  const b = new Builder();
  const g = new Builder();
  const a = theme.accentColor;
  const p = theme.propColor;
  const dark = '#23272e';

  // Keyboard, along the far edge
  b.at(1.2, -9.0, 0.05).add(rbox(6.4, 0.24, 2.3, 0.1), '#e4e1da', 0, 0.12);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 14; c++) {
      if (r === 4 && c > 3 && c < 9) continue;
      const accent = (r === 0 && c === 0) || (r === 2 && c === 13);
      b.add(keycap(0.38, 0.16, 0.36), accent ? a : (c + r) % 14 > 10 ? '#aab0b8' : '#fbf8f1', -2.86 + c * 0.44, 0.3, -0.84 + r * 0.42);
    }
  }
  b.add(keycap(2.1, 0.16, 0.36), '#fbf8f1', -0.0, 0.3, 0.84);

  // Mouse on a mat
  b.at(7.4, -9.0, -0.15).add(rbox(3.0, 0.05, 2.6, 0.02), p, 0, 0.025)
    .add(new THREE.SphereGeometry(0.5, 20, 14).scale(0.72, 0.5, 1.15), '#f4f1ea', 0.1, 0.12, 0)
    .add(cyl(0.07, 0.07, 0.1, 10), dark, 0.1, 0.33, -0.3, 0, 0, Math.PI / 2);

  // Book stacks
  b.at(-10.2, -5.2, 0.25);
  let y = book(b, 0, 3.4, 2.5, 0.5, '#b5473c', 0);
  y = book(b, y, 3.1, 2.3, 0.4, '#2f5d74', 0.16);
  book(b, y, 2.7, 2.0, 0.34, a, -0.12);
  b.at(10.6, 4.6, -0.5);
  y = book(b, 0, 3.2, 2.4, 0.42, '#3d6b55', 0);
  book(b, y, 2.9, 2.2, 0.36, '#d8c7a4', 0.22);

  // Mugs
  mug(b.at(9.6, -3.6, -0.6), '#f7f3ea', '#3a2114');
  mug(b.at(-9.4, 6.0, 2.4), a, '#5b3520');

  // Pencil cup
  b.at(-8.4, -9.2).add(new THREE.LatheGeometry([[0, 0], [0.62, 0], [0.64, 1.35], [0.57, 1.35], [0.55, 0.2]].map(([x, yy]) => new THREE.Vector2(x, yy)), 24), p);
  ['#f2b632', '#d8503f', '#3a7ca5', '#4d9a63', '#efe7d6'].forEach((hex, i) => {
    const t = (i / 5) * Math.PI * 2, tilt = 0.17;
    b.add(cyl(0.075, 0.075, 1.9, 6), hex, Math.cos(t) * 0.38, 1.35, Math.sin(t) * 0.38, Math.sin(t) * tilt, 0, -Math.cos(t) * tilt)
      .add(new THREE.ConeGeometry(0.075, 0.22, 6), '#ecd2a4', Math.cos(t) * 0.56, 2.39, Math.sin(t) * 0.56, Math.sin(t) * tilt, 0, -Math.cos(t) * tilt);
  });

  // Loose pencil, eraser, sticky pads, stapler
  b.at(-3.6, 8.4, 0.35).add(cyl(0.1, 0.1, 2.9, 6), '#f2b632', 0, 0.1, 0, 0, 0, Math.PI / 2)
    .add(new THREE.ConeGeometry(0.1, 0.32, 6), '#ecd2a4', 1.6, 0.1, 0, 0, 0, -Math.PI / 2)
    .add(cyl(0.105, 0.105, 0.24, 12), '#c9ccd1', -1.55, 0.1, 0, 0, 0, Math.PI / 2)
    .add(cyl(0.1, 0.1, 0.26, 12), '#e98a86', -1.8, 0.1, 0, 0, 0, Math.PI / 2);
  b.at(0.6, 9.0, -0.3).add(rbox(0.95, 0.34, 0.5, 0.08), '#f4efe6', 0, 0.17).add(rbox(0.56, 0.36, 0.52, 0.05), '#3a7ca5', -0.18, 0.18);
  b.at(4.6, 8.7, 0.2).add(new THREE.BoxGeometry(1.35, 0.3, 1.35), '#ffd95a', 0, 0.15).add(new THREE.BoxGeometry(1.3, 0.02, 1.3), '#ffe891', 0.03, 0.32, 0.02, 0.05, 0.1);
  b.at(6.5, 8.9, -0.5).add(new THREE.BoxGeometry(1.0, 0.16, 1.0), '#f59bb0', 0, 0.08);
  b.at(9.5, 0.8, 1.15).add(rbox(2.3, 0.14, 0.56, 0.05), dark, 0, 0.07).add(rbox(2.2, 0.3, 0.52, 0.12), '#c8443a', -0.05, 0.52, 0, 0, 0, 0.1)
    .add(rbox(0.55, 0.42, 0.5, 0.08), dark, -0.85, 0.3).add(new THREE.BoxGeometry(1.9, 0.1, 0.3), '#c9ccd1', 0.05, 0.32, 0, 0, 0, 0.1);

  // Papers with ruled lines, spiral notebook
  b.at(-10.0, 1.4, 0.18).add(new THREE.BoxGeometry(2.5, 0.02, 3.4), '#fbf7ee', 0, 0.01).add(new THREE.BoxGeometry(2.5, 0.02, 3.4), '#fffdf7', 0.12, 0.03, 0.08, 0, 0.09);
  for (let i = 0; i < 10; i++) b.add(new THREE.BoxGeometry(i % 4 === 3 ? 1.2 : 1.95, 0.004, 0.035), '#9fb2c4', i % 4 === 3 ? -0.26 : 0.1, 0.043, -1.2 + i * 0.28, 0, 0.09);
  b.at(-6.0, 9.6, -0.2).add(rbox(3.4, 0.2, 2.4, 0.05), theme.hillColor, 0, 0.1).add(new THREE.BoxGeometry(3.2, 0.03, 2.2), '#fbf7ee', 0.05, 0.215);
  for (let i = 0; i < 11; i++) b.add(new THREE.TorusGeometry(0.11, 0.022, 6, 12), '#c9ccd1', -1.6, 0.2, -1.0 + i * 0.2);

  // Potted plant (far corner)
  b.at(-13.4, -10.4).add(new THREE.LatheGeometry([[0, 0], [0.95, 0], [1.25, 1.7], [1.35, 1.7], [1.35, 1.95], [1.15, 1.95], [1.1, 1.7]].map(([x, yy]) => new THREE.Vector2(x, yy)), 24), '#c9724d')
    .add(new THREE.CircleGeometry(1.12, 20), '#3a281c', 0, 1.72, 0, -Math.PI / 2);
  for (let i = 0; i < 16; i++) {
    const t = i * 2.4, lean = 0.35 + (i % 4) * 0.2, L = 2.3 - (i % 3) * 0.35;
    const leaf = new THREE.SphereGeometry(1, 6, 5).scale(0.3, L / 2, 0.06).translate(0, L / 2, 0);
    leaf.applyMatrix4(new THREE.Matrix4().makeRotationX(lean)).applyMatrix4(new THREE.Matrix4().makeRotationY(t));
    b.add(leaf, i % 3 === 0 ? '#5fae5a' : i % 3 === 1 ? '#3f8f4d' : '#2f7443', 0, 1.7, 0);
  }

  // Lamp (far corner): the light the whole scene is lit by
  b.at(13.6, -10.2, -2.3).add(cyl(1.2, 1.3, 0.22, 32), dark, 0, 0.11)
    .add(cyl(0.09, 0.09, 4.4, 10), a, -0.7, 2.2, 0, 0, 0, 0.32).add(cyl(0.09, 0.09, 3.4, 10), a, 0.1, 5.0, 0, 0, 0, -1.0)
    .add(new THREE.SphereGeometry(0.2, 14, 10), dark, -1.4, 4.25)
    .add(new THREE.ConeGeometry(1.15, 1.35, 28, 1, true), dark, 1.75, 5.5, 0, 0, 0, 0.45);
  g.at(13.6, -10.2, -2.3).add(new THREE.SphereGeometry(0.48, 18, 12), '#fff0c4', 1.95, 5.05);

  // Monitor (back): only seen in low or overview shots
  b.at(-1.5, -14.5).add(rbox(10.4, 5.9, 0.4, 0.12), dark, 0, 4.3).add(rbox(1.0, 1.5, 0.35), '#3a4049', 0, 0.8, -0.1).add(rbox(3.6, 0.18, 1.8), '#3a4049', 0, 0.09);
  g.at(-1.5, -14.5).add(new THREE.PlaneGeometry(9.9, 5.4), '#27435a', 0, 4.35, 0.215);
  for (let i = 0; i < 9; i++) {
    const w = [3.4, 5.1, 2.6, 6.0, 4.2, 1.6, 5.4, 3.0, 2.2][i];
    g.add(new THREE.PlaneGeometry(w, 0.16), ['#8fd0b4', '#e9c46a', '#9db7d6'][i % 3], -4.3 + w / 2 + (i % 3) * 0.45, 6.4 - i * 0.48, 0.23);
  }
  return { lit: b.merge(), glow: g.merge() };
}
