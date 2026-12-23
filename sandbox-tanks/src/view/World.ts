import * as THREE from 'three';
import { T } from '../data/tuning.ts';
import type { TankSim } from '../sim/TankSim.ts';

/** Depth of the battlefield strip: tanks drive along z = 0, the cut face of the ground is at z = +DEPTH. */
export const DEPTH = 2.4;
const DEPTH_ROWS = 6;
const COLS = T.columns;
const BOTTOM = -9;
/** The ground carries on past both edges of the battlefield, for looks only. */
const SKIRT = 70, SKIRT_COLS = 90;

/** A 3-step ramp for cartoon shading. */
export function toonRamp(): THREE.DataTexture {
  const t = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]), 3, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}

/**
 * A bright cartoon landscape: sky, sun, clouds, two mountain ranges and a line of hills with trees
 * behind the battlefield, then the battlefield itself as a strip of grass on soil, cut open at the front
 * so you see its side, the way artillery games show it.
 */
export class World {
  readonly group = new THREE.Group();
  private readonly topGeo: THREE.BufferGeometry;
  private readonly faceGeo: THREE.BufferGeometry;
  private readonly heights = new Float32Array(COLS + 1);
  /** How burnt each column of grass is, 0..1. Blasts leave marks that stay for the match. */
  private readonly burnt = new Float32Array(COLS + 1);
  private burntDirty = false;
  private readonly faceMat: THREE.ShaderMaterial;
  private readonly flowers: THREE.InstancedMesh;
  private readonly flowerX: number[] = [];
  private readonly flowerZ: number[] = [];
  private readonly clouds: THREE.Group[] = [];
  private rays: THREE.Group | null = null;
  private readonly tufts: THREE.InstancedMesh;
  private readonly tuftX: number[] = [];
  private readonly tuftZ: number[] = [];
  private readonly m = new THREE.Matrix4();
  readonly ramp = toonRamp();

  constructor() {
    this.group.add(this.backdrop());
    // The grass on top
    this.topGeo = this.makeTop();
    const grass = new THREE.MeshToonMaterial({ color: '#7fcf3f', gradientMap: this.ramp, vertexColors: true });
    const top = new THREE.Mesh(this.topGeo, grass);
    top.receiveShadow = true;
    // The cut face: a band of grass, then soil with pebbles, darker with depth
    this.faceGeo = this.makeFace();
    this.faceMat = new THREE.ShaderMaterial({
      vertexShader: `attribute float top; varying vec2 vP; varying float vTop;
        void main(){ vP = position.xy; vTop = top; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec2 vP; varying float vTop;
        vec2 hash2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
        float tri(float x){ return abs(fract(x) - 0.5) * 2.0; }
        void main(){
          float depth = vTop - vP.y;
          vec3 ink = vec3(0.11, 0.09, 0.08);
          // A bold outline along the top edge of the ground
          if (depth < 0.06) { gl_FragColor = vec4(ink, 1.0);
            #include <colorspace_fragment>
            return; }
          // A fringe of grass blades hanging over the cut edge, pointed tips, with an inked edge under it
          float blades = 0.34 + 0.22 * tri(vP.x * 3.1) + 0.1 * tri(vP.x * 7.7 + 0.3);
          if (depth < blades) {
            float k = (depth - 0.06) / (blades - 0.06);
            vec3 g = mix(vec3(0.58, 0.88, 0.3), vec3(0.38, 0.7, 0.2), k);
            g = mix(g, vec3(0.7, 0.94, 0.42), step(0.82, tri(vP.x * 3.1 + 0.15)) * (1.0 - k));
            gl_FragColor = vec4(g, 1.0);
            #include <colorspace_fragment>
            return;
          }
          if (depth < blades + 0.07) { gl_FragColor = vec4(ink, 1.0);
            #include <colorspace_fragment>
            return; }
          float d = depth - blades;
          // Soil in wavy bands: rich topsoil, clay, then deep earth
          float wave = sin(vP.x * 0.33) * 0.5 + sin(vP.x * 0.9 + 1.7) * 0.22;
          float band = d + wave;
          vec3 top = vec3(0.47, 0.30, 0.17), clay = vec3(0.66, 0.44, 0.25), deep = vec3(0.42, 0.26, 0.15), rock = vec3(0.34, 0.24, 0.17);
          vec3 soil = band < 0.5 ? top : band < 2.6 ? clay : band < 4.6 ? mix(clay, deep, 0.55) : band < 6.0 ? deep : rock;
          // Inked lines between the bands
          float edge = min(min(abs(band - 0.5), abs(band - 2.6)), min(abs(band - 4.6), abs(band - 6.0)));
          if (edge < 0.035) soil = mix(soil * 0.55, soil, smoothstep(0.0, 0.035, edge));
          // Roots near the top
          if (band < 0.5 && tri(vP.x * 2.3 + vP.y * 0.7) > 0.93) soil *= 0.75;
          // Specks
          vec2 h0 = hash2(floor(vP * 9.0));
          if (h0.x > 0.93) soil *= 0.82;
          // Rocks: rounded, lit from above, outlined
          vec2 cell = vP * vec2(0.8, 1.0), id = floor(cell), f = fract(cell);
          vec2 h = hash2(id);
          vec2 c = 0.3 + 0.4 * h;
          float r = 0.16 + 0.16 * h.x;
          float dd = length((f - c) * vec2(1.0, 1.3));
          if (h.y > 0.72 && d > 0.4) {
            vec3 stone = mix(vec3(0.72, 0.66, 0.6), vec3(0.56, 0.5, 0.46), h.x);
            if (dd < r) {
              float lit = smoothstep(-0.2, 0.6, (f.y - c.y) / r);
              soil = mix(stone * 0.8, stone * 1.15, lit);
            } else if (dd < r + 0.045) soil = ink;
          }
          soil *= mix(1.0, 0.72, smoothstep(2.0, 9.0, d));
          gl_FragColor = vec4(soil, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const face = new THREE.Mesh(this.faceGeo, this.faceMat);
    face.position.z = DEPTH;
    // Clumps of grass along the front edge
    const blade = new THREE.ConeGeometry(0.09, 0.42, 4).translate(0, 0.21, 0);
    const clump = mergeBlades(blade);
    this.tufts = new THREE.InstancedMesh(clump, new THREE.MeshToonMaterial({ color: '#8fdc4a', gradientMap: this.ramp }), 220);
    for (let i = 0; i < 220; i++) { this.tuftX.push(-T.half + Math.random() * 2 * T.half); this.tuftZ.push(-DEPTH + 0.3 + Math.random() * (2 * DEPTH - 0.4)); }
    this.tufts.frustumCulled = false;
    // Flowers and pebbles dotted over the grass
    this.flowers = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.11, 0), new THREE.MeshToonMaterial({ gradientMap: this.ramp }), 140);
    const petals = ['#ffffff', '#ffe066', '#ff8fb8', '#ffffff', '#c9b8ff', '#9a948a', '#b8b0a4'];
    const col = new THREE.Color();
    for (let i = 0; i < 140; i++) {
      this.flowerX.push(-T.half + Math.random() * 2 * T.half);
      this.flowerZ.push(-DEPTH + 0.4 + Math.random() * (2 * DEPTH - 0.5));
      this.flowers.setColorAt(i, col.set(petals[i % petals.length]));
    }
    this.flowers.frustumCulled = false;
    this.group.add(top, face, this.tufts, this.flowers);
    for (const side of [-1, 1]) {
      const sk = this.makeSkirt(side);
      this.skirts.push(sk);
      this.group.add(sk.top, sk.face);
    }
  }

  private readonly skirts: { side: number; top: THREE.Mesh; face: THREE.Mesh }[] = [];

  /** A strip of grass and soil from the battlefield's edge out to the horizon on one side. */
  private makeSkirt(side: number): { side: number; top: THREE.Mesh; face: THREE.Mesh } {
    const n = SKIRT_COLS, topGeo = new THREE.BufferGeometry(), faceGeo = new THREE.BufferGeometry();
    const tp = new Float32Array((n + 1) * 2 * 3), fp = new Float32Array((n + 1) * 2 * 3), ft = new Float32Array((n + 1) * 2);
    const ti: number[] = [], fi: number[] = [];
    for (let i = 0; i <= n; i++) {
      const x = side * (T.half + (i / n) * SKIRT);
      tp.set([x, 0, -DEPTH, x, 0, DEPTH], i * 6);
      fp.set([x, 0, 0, x, BOTTOM, 0], i * 6);
      if (i < n) { const a = i * 2; ti.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); fi.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    }
    if (side < 0) { ti.reverse(); fi.reverse(); }
    topGeo.setAttribute('position', new THREE.BufferAttribute(tp, 3));
    topGeo.setIndex(ti);
    faceGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3));
    faceGeo.setAttribute('top', new THREE.BufferAttribute(ft, 1));
    faceGeo.setIndex(fi);
    const top = new THREE.Mesh(topGeo, new THREE.MeshToonMaterial({ color: '#7fcf3f', gradientMap: this.ramp }));
    top.receiveShadow = true;
    const face = new THREE.Mesh(faceGeo, this.faceMat);
    face.position.z = DEPTH;
    return { side, top, face };
  }

  private updateSkirts(): void {
    for (const sk of this.skirts) {
      const edge = sk.side < 0 ? this.heights[0] : this.heights[COLS];
      const tp = sk.top.geometry.attributes.position as THREE.BufferAttribute;
      const fp = sk.face.geometry.attributes.position as THREE.BufferAttribute, ft = sk.face.geometry.attributes.top as THREE.BufferAttribute;
      for (let i = 0; i <= SKIRT_COLS; i++) {
        const d = (i / SKIRT_COLS) * SKIRT, x = sk.side * (T.half + d);
        // Blend from the battlefield's edge into gentle rolling hills
        const k = Math.min(1, d / 10), hills = 5 + 2.2 * Math.sin(x * 0.11 + 1.3) + 1.2 * Math.sin(x * 0.27);
        const y = edge * (1 - k) + hills * k;
        tp.setY(i * 2, y); tp.setY(i * 2 + 1, y);
        fp.setY(i * 2, y); ft.setX(i * 2, y); ft.setX(i * 2 + 1, y);
      }
      tp.needsUpdate = fp.needsUpdate = ft.needsUpdate = true;
      sk.top.geometry.computeVertexNormals();
      sk.top.geometry.computeBoundingSphere();
      sk.face.geometry.computeBoundingSphere();
    }
  }

  /** Leaves a scorch mark on the grass around a blast. */
  scorch(x: number, r: number): void {
    const dx = (2 * T.half) / COLS, c = (x + T.half) / dx, span = Math.ceil((r * 1.3) / dx);
    for (let i = Math.max(0, Math.floor(c - span)); i <= Math.min(COLS, Math.ceil(c + span)); i++) {
      const d = Math.abs(i - c) * dx / (r * 1.3);
      if (d < 1) this.burnt[i] = Math.min(1, this.burnt[i] + (1 - d * d) * 0.8);
    }
    this.burntDirty = true;
  }

  /** A fresh battlefield: no scorch marks. */
  reset(): void { this.burnt.fill(0); this.burntDirty = true; }

  /** Copies the sim's ground into the meshes when it has changed. */
  update(sim: TankSim, dt: number, time: number): void {
    if (this.rays) this.rays.rotation.z += dt * 0.03;
    for (const c of this.clouds) {
      c.position.x += dt * (c.userData.speed as number);
      if (c.position.x > 130) c.position.x = -130;
    }
    let changed = false;
    for (let i = 0; i <= COLS; i++) {
      const v = sim.h[i];
      if (Math.abs(v - this.heights[i]) > 1e-4) { this.heights[i] = v; changed = true; }
    }
    // The tufts sway a little all the time
    for (let i = 0; i < this.tuftX.length; i++) {
      const x = this.tuftX[i], y = sim.heightAt(x) - 0.03;
      this.m.makeRotationZ(Math.sin(time * 1.6 + x) * 0.08).setPosition(x, y, this.tuftZ[i]);
      this.tufts.setMatrixAt(i, this.m);
    }
    this.tufts.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.flowerX.length; i++) {
      const x = this.flowerX[i], c = Math.round(((x + T.half) / (2 * T.half)) * COLS);
      // Burnt ground has no flowers
      const sc = this.burnt[Math.max(0, Math.min(COLS, c))] > 0.3 ? 0 : 1;
      this.m.makeScale(sc, sc * (i % 7 > 4 ? 0.6 : 1), sc).setPosition(x, sim.heightAt(x) + 0.05, this.flowerZ[i]);
      this.flowers.setMatrixAt(i, this.m);
    }
    this.flowers.instanceMatrix.needsUpdate = true;
    if (this.burntDirty) { changed = true; this.burntDirty = false; }
    if (!changed) return;
    const pos = this.topGeo.attributes.position as THREE.BufferAttribute, nrm = this.topGeo.attributes.normal as THREE.BufferAttribute;
    const col = this.topGeo.attributes.color as THREE.BufferAttribute;
    const dx = (2 * T.half) / COLS;
    for (let r = 0; r <= DEPTH_ROWS; r++) {
      for (let i = 0; i <= COLS; i++) {
        const k = r * (COLS + 1) + i;
        pos.setY(k, this.heights[i]);
        const l = this.heights[Math.max(0, i - 1)], rr = this.heights[Math.min(COLS, i + 1)];
        const sx = (rr - l) / (2 * dx), len = Math.hypot(sx, 1);
        nrm.setXYZ(k, -sx / len, 1 / len, 0);
        // Steep banks and fresh craters show as darker, browner grass
        const steep = Math.min(1, Math.abs(sx) / 1.3), b = this.burnt[i];
        // Grass colour times this: browner on steep banks, near-black where scorched
        col.setXYZ(k, (1 - steep * 0.25) * (1 - b * 0.62), (1 - steep * 0.35) * (1 - b * 0.78), (1 - steep * 0.5) * (1 - b * 0.7));
      }
    }
    pos.needsUpdate = nrm.needsUpdate = col.needsUpdate = true;
    this.topGeo.computeBoundingSphere();
    const face = this.faceGeo.attributes.position as THREE.BufferAttribute, faceTop = this.faceGeo.attributes.top as THREE.BufferAttribute;
    for (let i = 0; i <= COLS; i++) {
      face.setY(i * 2, this.heights[i]);
      faceTop.setX(i * 2, this.heights[i]);
      faceTop.setX(i * 2 + 1, this.heights[i]);
    }
    face.needsUpdate = faceTop.needsUpdate = true;
    this.faceGeo.computeBoundingSphere();
    this.updateSkirts();
  }

  private makeTop(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(), n = (COLS + 1) * (DEPTH_ROWS + 1);
    const pos = new Float32Array(n * 3), nrm = new Float32Array(n * 3), col = new Float32Array(n * 3).fill(1);
    for (let r = 0; r <= DEPTH_ROWS; r++) for (let i = 0; i <= COLS; i++) {
      const k = r * (COLS + 1) + i;
      pos[k * 3] = -T.half + (i * 2 * T.half) / COLS;
      pos[k * 3 + 2] = -DEPTH + (r / DEPTH_ROWS) * 2 * DEPTH;
      nrm[k * 3 + 1] = 1;
    }
    const idx: number[] = [];
    for (let r = 0; r < DEPTH_ROWS; r++) for (let i = 0; i < COLS; i++) {
      const a = r * (COLS + 1) + i, b = a + 1, c = a + COLS + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    return g;
  }

  private makeFace(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(), pos = new Float32Array((COLS + 1) * 2 * 3), top = new Float32Array((COLS + 1) * 2);
    for (let i = 0; i <= COLS; i++) {
      const x = -T.half + (i * 2 * T.half) / COLS;
      pos.set([x, 0, 0], i * 6);
      pos.set([x, BOTTOM, 0], i * 6 + 3);
    }
    const idx: number[] = [];
    for (let i = 0; i < COLS; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, b, c, c, b, d); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('top', new THREE.BufferAttribute(top, 1));
    g.setIndex(idx);
    return g;
  }

  /** Everything behind the battlefield. Drawn once. */
  private backdrop(): THREE.Group {
    const g = new THREE.Group();
    const toon = (c: string) => new THREE.MeshToonMaterial({ color: c, gradientMap: this.ramp });
    // Sun with a soft glow
    const glow = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ color: '#fff6c8', transparent: true, opacity: 0.35, depthWrite: false, fog: false }));
    const sun = new THREE.Mesh(new THREE.CircleGeometry(7, 40), new THREE.MeshBasicMaterial({ color: '#fff2a8', fog: false }));
    glow.position.set(-48, 46, -150); sun.position.set(-48, 46, -149.5);
    g.add(glow, sun);
    // Snow-capped mountains, then a nearer blue ridge
    g.add(peaks(-125, '#9fc4dc', '#f4fbff', 13, 30, 1));
    g.add(peaks(-90, '#86b4cc', '#e8f4fb', 11, 20, 2));
    g.add(ridge(-60, '#7fb99a', 140, 9, 0.06, 4, 5, true));
    // Sun rays, turning slowly
    const rays = new THREE.Group();
    for (let k = 0; k < 12; k++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(6, 90).translate(0, 45, 0), new THREE.MeshBasicMaterial({ color: '#fff6c8', transparent: true, opacity: 0.05, depthWrite: false, fog: false }));
      ray.rotation.z = (k / 12) * Math.PI * 2;
      rays.add(ray);
    }
    rays.position.set(-48, 46, -151);
    this.rays = rays;
    g.add(rays);
    // A green line of hills with trees, just behind the battlefield
    const hills = ridge(-26, '#79c447', 90, 6.5, 0.08, 4.5, 3, true);
    g.add(hills);
    const trunk = toon('#7a4b2a'), leaves = [toon('#4fae3b'), toon('#5fbf44'), toon('#3f9a37')];
    for (let i = 0; i < 26; i++) {
      const x = -60 + i * 4.8 + Math.sin(i * 7.3) * 1.6, y = hillAt(x, 6.5, 0.08, 4.5, 3) - 0.4;
      const tree = new THREE.Group();
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.8, 6), trunk);
      t.position.y = 0.9;
      tree.add(t);
      const round = i % 3 !== 0;
      const crown = new THREE.Mesh(round ? new THREE.SphereGeometry(1.3, 10, 8) : new THREE.ConeGeometry(1.2, 3.2, 8), leaves[i % 3]);
      crown.position.y = round ? 2.6 : 3.1;
      tree.add(crown);
      tree.position.set(x, y, -24 + Math.sin(i) * 1.5);
      tree.scale.setScalar(0.9 + (i % 4) * 0.15);
      g.add(tree);
    }
    // Puffy clouds
    const white = toon('#ffffff');
    for (let i = 0; i < 9; i++) {
      const c = new THREE.Group();
      const n = 4 + (i % 3);
      for (let k = 0; k < n; k++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(2 + Math.random() * 1.6, 12, 10), white);
        s.position.set((k - n / 2) * 2.4, Math.sin(k * 1.7) * 0.8 + (k === Math.floor(n / 2) ? 1 : 0), Math.random());
        s.scale.y = 0.75;
        c.add(s);
      }
      c.position.set(-130 + i * 30 + Math.random() * 10, 26 + (i % 4) * 5, -70 - (i % 3) * 10);
      c.userData.speed = 0.6 + (i % 3) * 0.3;
      this.clouds.push(c);
      g.add(c);
    }
    // Ground below and beyond the battlefield
    const under = new THREE.Mesh(new THREE.PlaneGeometry(400, 60), new THREE.MeshBasicMaterial({ color: '#4a2d17' }));
    under.position.set(0, BOTTOM - 29.9, DEPTH);
    g.add(under);
    // Meadow behind the battlefield only: anything in front of the cut face would hide it
    const meadow = new THREE.Mesh(new THREE.PlaneGeometry(400, 105), toon('#6cbd3e'));
    meadow.rotation.x = -Math.PI / 2;
    meadow.position.set(0, 1.2, -DEPTH - 0.6 - 52.5);
    g.add(meadow);
    return g;
  }
}

/** A row of mountains, each a rounded peak with a snow cap and an inked outline. */
function peaks(z: number, rock: string, snow: string, count: number, height: number, seed: number): THREE.Group {
  const g = new THREE.Group();
  const rockMat = new THREE.MeshBasicMaterial({ color: rock }), snowMat = new THREE.MeshBasicMaterial({ color: snow });
  const ink = new THREE.MeshBasicMaterial({ color: new THREE.Color(rock).multiplyScalar(0.72) });
  let s = seed * 9301;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const x = -170 + (i + r() * 0.6) * (340 / count), h = height * (0.65 + r() * 0.5), w = h * (1.1 + r() * 0.5);
    const outline = (sx: number, sy: number) => {
      const sh = new THREE.Shape();
      sh.moveTo(-w * sx, -20);
      sh.lineTo(-w * 0.12 * sx, h * sy - 0.06 * h);
      sh.quadraticCurveTo(0, h * sy + 0.03 * h, w * 0.12 * sx, h * sy - 0.06 * h);
      sh.lineTo(w * sx, -20);
      return sh;
    };
    const body = new THREE.Mesh(new THREE.ShapeGeometry(outline(1, 1)), rockMat);
    const edge = new THREE.Mesh(new THREE.ShapeGeometry(outline(1.025, 1.012)), ink);
    edge.position.z = -0.2;
    // The cap: the top quarter, with a wavy lower edge
    const cap = new THREE.Shape();
    const capH = h * 0.26, ty = h - capH;
    cap.moveTo(-w * 0.12 - (w * 0.88) * (capH / (h + 20)) * 1.2, ty);
    cap.lineTo(-w * 0.12, h - 0.06 * h);
    cap.quadraticCurveTo(0, h + 0.03 * h, w * 0.12, h - 0.06 * h);
    cap.lineTo(w * 0.12 + (w * 0.88) * (capH / (h + 20)) * 1.2, ty);
    for (let k = 4; k >= 0; k--) { const t = k / 4; cap.lineTo((-0.5 + t) * w * 0.55, ty - (k % 2) * capH * 0.25); }
    const capMesh = new THREE.Mesh(new THREE.ShapeGeometry(cap), snowMat);
    capMesh.position.z = 0.1;
    const m = new THREE.Group();
    m.add(edge, body, capMesh);
    m.position.set(x, -4, z - i * 0.5);
    g.add(m);
  }
  return g;
}

/** A smooth hill line from a few sine waves. */
function hillAt(x: number, amp: number, freq: number, base: number, seed: number): number {
  return base + amp * (0.5 + 0.3 * Math.sin(x * freq + seed) + 0.2 * Math.sin(x * freq * 2.3 + seed * 3.1));
}

/** A filled silhouette of hills or mountains at some distance. */
function ridge(z: number, colour: string, width: number, amp: number, freq: number, base: number, seed: number, toon = false): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(-width, -20);
  for (let x = -width; x <= width; x += 1.5) shape.lineTo(x, hillAt(x, amp, freq, base, seed) + (toon ? 0 : Math.abs(Math.sin(x * freq * 3.7 + seed)) * amp * 0.25));
  shape.lineTo(width, -20);
  const mat = toon ? new THREE.MeshToonMaterial({ color: colour }) : new THREE.MeshBasicMaterial({ color: colour });
  const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
  m.position.z = z;
  return m;
}

/** Five blades leaning out from one spot. */
function mergeBlades(blade: THREE.BufferGeometry): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 5; k++) {
    const b = blade.clone();
    b.rotateZ((k - 2) * 0.28);
    b.scale(1, 0.75 + (k % 3) * 0.2, 1);
    b.translate((k - 2) * 0.06, 0, (k % 2) * 0.05);
    parts.push(b);
  }
  const pos: number[] = [], idx: number[] = [];
  let base = 0;
  for (const p of parts) {
    const np = p.toNonIndexed();
    const arr = np.attributes.position.array as Float32Array;
    for (let i = 0; i < arr.length; i++) pos.push(arr[i]);
    for (let i = 0; i < arr.length / 3; i++) idx.push(base + i);
    base += arr.length / 3;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
