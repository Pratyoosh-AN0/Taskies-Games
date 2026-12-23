import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HOLES, type HoleDef, type RotatingGateDef, type SurfaceDef } from '../data/holes';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import { WORLD } from '../data/world';
import { getSurfaceCorners, sampleSurface } from '../sim/terrain';
import type { ThemeTextureBundle } from './PbrTextures';
import type { ThemeDef } from './ThemeConfig';

const DESK_BASE_Y = -0.65;
const INK_ELEVATION = 0.008;
const PROP_ELEVATION = 0.015;
const STICKY_ELEVATION = 0.022;
const BRIDGE_ELEVATION = 0.024;

interface GateVisual {
  group: THREE.Group;
  def: RotatingGateDef;
}

/** Smooth value noise, 32 cells across, baked once. Computing it per pixel cost a third of the frame. */
function createNoiseTexture(): THREE.DataTexture {
  const size = 128, cells = 32, data = new Uint8Array(size * size * 4), grid = new Float32Array(cells * cells);
  let seed = 9173;
  for (let i = 0; i < grid.length; i++) grid[i] = (seed = (seed * 16807) % 2147483647) / 2147483647;
  const at = (x: number, y: number) => grid[(y % cells) * cells + (x % cells)];
  const ease = (t: number) => t * t * (3 - 2 * t);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * cells, v = (y / size) * cells, i = Math.floor(u), j = Math.floor(v), f = ease(u - i), g = ease(v - j);
      const n = (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g;
      data.fill(Math.round(n * 255), (y * size + x) * 4, (y * size + x) * 4 + 4);
    }
  }
  const tex = new THREE.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

/** Top face of a deck. UVs come from world position, so mowing stripes line up across every deck. */
function createDeckTop(s: SurfaceDef): THREE.BufferGeometry {
  const c = getSurfaceCorners(s);
  const u0 = c.x0 / 12, u1 = c.x1 / 12, v0 = c.z0 / 9, v1 = c.z1 / 9;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
    c.x0, c.yNW, c.z0,  c.x0, c.ySW, c.z1,  c.x1, c.yNE, c.z0,
    c.x1, c.yNE, c.z0,  c.x0, c.ySW, c.z1,  c.x1, c.ySE, c.z1,
  ]), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([
    u0, v0,  u0, v1,  u1, v0,   u1, v0,  u0, v1,  u1, v1,
  ]), 2));
  geo.computeVertexNormals();
  return geo;
}

/** A thin sheet that follows the ground under it, for sticky notes and pads lying across a slope. */
function createDrape(hole: HoleDef, x: number, z: number, w: number, d: number, lift: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(w, d, Math.ceil(w / 0.2), Math.ceil(d / 0.2)).rotateX(-Math.PI / 2);
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const px = x + pos.getX(i), pz = z + pos.getZ(i);
    pos.setXYZ(i, px, sampleSurface(hole, px, pz).y + lift, pz);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Vertical sides of a deck, down to the desk. */
function createDeckSides(s: SurfaceDef): THREE.BufferGeometry {
  const c = getSurfaceCorners(s);
  const yb = DESK_BASE_Y;
  const pos = new Float32Array([
    c.x0, yb, c.z0,     c.x0, c.yNW, c.z0,  c.x1, yb, c.z0,
    c.x1, yb, c.z0,     c.x0, c.yNW, c.z0,  c.x1, c.yNE, c.z0,
    c.x0, c.ySW, c.z1,  c.x0, yb, c.z1,     c.x1, c.ySE, c.z1,
    c.x1, c.ySE, c.z1,  c.x0, yb, c.z1,     c.x1, yb, c.z1,
    c.x0, yb, c.z0,     c.x0, yb, c.z1,     c.x0, c.yNW, c.z0,
    c.x0, c.yNW, c.z0,  c.x0, yb, c.z1,     c.x0, c.ySW, c.z1,
    c.x1, c.yNE, c.z0,  c.x1, c.ySE, c.z1,  c.x1, yb, c.z0,
    c.x1, yb, c.z0,     c.x1, c.ySE, c.z1,  c.x1, yb, c.z1,
  ]);
  const uv = new Float32Array((pos.length / 3) * 2);
  for (let i = 0; i < uv.length / 2; i++) {
    uv[i * 2] = (pos[i * 3] + pos[i * 3 + 2]) * 0.12;
    uv[i * 2 + 1] = pos[i * 3 + 1] * 0.4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * A rail whose top follows the ground beside it. The old rails were one box as tall as the highest
 * deck, which put a blank brown wall between the camera and the green. Colliders are unchanged.
 */
function createRail(
  hole: HoleDef, ax: number, az: number, bx: number, bz: number, half: number,
): { body: THREE.BufferGeometry; cap: THREE.BufferGeometry } {
  const len = Math.hypot(bx - ax, bz - az);
  const tx = (bx - ax) / len, tz = (bz - az) / len, nx = -tz, nz = tx;
  const n = Math.max(2, Math.ceil(len / 0.2));
  const raw: number[] = [];
  for (let i = 0; i <= n; i++) {
    const d = Math.min(len - 0.03, Math.max(0.03, (i / n) * len));
    let y = 0;
    for (const side of [-1, 1]) {
      const px = ax + tx * d + nx * side * (half + 0.06), pz = az + tz * d + nz * side * (half + 0.06);
      y = Math.max(y, sampleSurface(hole, px, pz).y);
    }
    raw.push(y);
  }
  // Widen steps by one sample so a rail never dips below the deck it guards.
  const h = raw.map((y, i) => Math.max(y, raw[i - 1] ?? y, raw[i + 1] ?? y) + WORLD.wallHeight);

  const strip = (halfW: number, y0: (i: number) => number, y1: (i: number) => number) => {
    const pos: number[] = [], uv: number[] = [];
    const vert = (i: number, side: number, y: number) => {
      const d = (i / n) * len;
      pos.push(ax + tx * d + nx * side * halfW, y, az + tz * d + nz * side * halfW);
      uv.push(d * 0.22, y * 0.55 + side * 0.06);
    };
    const quad = (i: number, sA: number, yA: (k: number) => number, sB: number, yB: (k: number) => number) => {
      vert(i, sA, yA(i)); vert(i + 1, sA, yA(i + 1)); vert(i, sB, yB(i));
      vert(i, sB, yB(i)); vert(i + 1, sA, yA(i + 1)); vert(i + 1, sB, yB(i + 1));
    };
    for (let i = 0; i < n; i++) {
      quad(i, 1, y0, 1, y1);
      quad(i, 1, y1, -1, y1);
      quad(i, -1, y1, -1, y0);
    }
    for (const [i, flip] of [[0, false], [n, true]] as const) {
      const c: [number, number][] = [[-1, y0(i)], [1, y0(i)], [1, y1(i)], [-1, y0(i)], [1, y1(i)], [-1, y1(i)]];
      for (const [side, y] of flip ? c.reverse() : c) vert(i, side, y);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  };
  return {
    body: strip(half, () => DESK_BASE_Y, (i) => h[i]),
    cap: strip(half + 0.025, (i) => h[i] - 0.03, (i) => h[i] + 0.035),
  };
}

/**
 * HD Miniclip / Golf Battle 3D course renderer.
 *
 * Uses exact corner heights from `src/sim/terrain.ts` for 1:1 visual/physics
 * parity and borrows theme PBR textures from PbrTextureLibrary so GPU texture
 * memory stays strictly flat across hole & theme swaps.
 */
export class CourseView {
  readonly group = new THREE.Group();
  private readonly gateVisuals: GateVisual[] = [];
  private activeHole: HoleDef;
  private theme: ThemeDef;
  private bundle: ThemeTextureBundle;
  private flagGroup: THREE.Group | null = null;
  private cupX = 0;
  private cupY = 0;
  private cupZ = 0;

  constructor(
    initialHole: HoleDef = HOLES[0],
    initialTheme: ThemeDef,
    initialBundle: ThemeTextureBundle,
  ) {
    this.activeHole = initialHole;
    this.theme = initialTheme;
    this.bundle = initialBundle;
    this.buildHole(initialHole);
  }

  applyTheme(theme: ThemeDef, bundle: ThemeTextureBundle): void {
    this.theme = theme;
    this.bundle = bundle;
    this.buildHole(this.activeHole);
  }

  private disposeHoleMeshes(): void {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
    this.group.clear();
  }

  private readonly noise = createNoiseTexture();

  buildHole(hole: HoleDef): void {
    this.activeHole = hole;
    this.disposeHoleMeshes();
    this.gateVisuals.length = 0;
    this.flagGroup = null;

    const hw = hole.halfWidth;
    const hd = hole.halfDepth;
    const theme = this.theme;
    const bundle = this.bundle;

    const turfMat = new THREE.MeshStandardMaterial({
      map: bundle.turf.map,
      bumpMap: bundle.turf.bumpMap,
      bumpScale: 0.018,
      roughnessMap: bundle.turf.roughnessMap,
      roughness: 0.95,
      metalness: 0,
    });
    // One turf material, four kinds of grass: rough at the edges, mown fairway, a tee box, and a
    // tight putting green around the cup. This is what stops it reading as a pool table.
    turfMat.onBeforeCompile = (shader) => {
      shader.uniforms.uHalf = { value: new THREE.Vector2(hw, hd) };
      shader.uniforms.uCup = { value: new THREE.Vector2(hole.cup.x, hole.cup.z) };
      shader.uniforms.uTee = { value: new THREE.Vector2(hole.tee.x, hole.tee.z) };
      shader.uniforms.uNoise = { value: this.noise };
      shader.uniforms.uRough = { value: hole.footprint === 'compound' ? 0 : 1 };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vCourse;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCourse = position.xz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform vec2 uHalf, uCup, uTee; uniform float uRough; varying vec2 vCourse;
          uniform sampler2D uNoise;
          float gn(vec2 p){ return texture2D(uNoise, p / 32.0).r; }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          diffuseColor.rgb *= vec3(1.95, 1.12, 0.62);
          vec2 e2 = uHalf - abs(vCourse);
          float edge = min(e2.x, e2.y);
          float wob = gn(vCourse * 1.5);
          float rough = uRough * (1.0 - smoothstep(0.36, 0.46, edge - wob * 0.62));
          float blades = gn(vCourse * vec2(34.0, 15.0));
          vec3 roughCol = diffuseColor.rgb * vec3(0.62, 0.66, 0.55) * (0.62 + 0.72 * blades);
          diffuseColor.rgb = mix(diffuseColor.rgb, roughCol, rough);
          float dc = length(vCourse - uCup) + (gn(vCourse * 1.1 + 7.0) - 0.5) * 0.5;
          float green = 1.0 - smoothstep(1.52, 1.58, dc);
          float fringe = (1.0 - smoothstep(1.78, 1.86, dc)) - green;
          vec2 ck = step(0.5, fract(vCourse / 0.62));
          vec3 greenCol = vec3(0.30, 0.62, 0.17) * (0.93 + 0.1 * abs(ck.x - ck.y));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.74, fringe);
          diffuseColor.rgb = mix(diffuseColor.rgb, greenCol, green);
          vec2 td = abs(vCourse - uTee);
          float tee = (1.0 - smoothstep(0.62, 0.66, td.x)) * (1.0 - smoothstep(0.46, 0.5, td.y));
          diffuseColor.rgb = mix(diffuseColor.rgb, greenCol * 0.86, tee * (1.0 - green));
          diffuseColor.rgb *= mix(1.0, mix(0.7, 1.0, smoothstep(0.0, 0.4, edge)), uRough);`);
    };
    turfMat.customProgramCacheKey = () => 'golf-turf-v2';
    // A slice of earth with a painted kerb, not a varnished table with cushions
    const baseSideMat = new THREE.MeshStandardMaterial({ color: '#7d5c3f', roughness: 0.95 });
    const wallMaterial = new THREE.MeshStandardMaterial({ color: '#d9cfba', roughness: 0.75 });
    const trimMat = new THREE.MeshStandardMaterial({ color: '#f7f2e4', roughness: 0.6 });

    // Decks, straight from terrain.ts corners so what you see is what the ball rolls on
    const decks: readonly SurfaceDef[] =
      hole.surfaces && hole.surfaces.length > 0
        ? hole.surfaces
        : [{ x: 0, z: 0, width: hw * 2, depth: hd * 2, y: 0 }];
    for (const s of decks) {
      const top = new THREE.Mesh(createDeckTop(s), turfMat);
      top.receiveShadow = true;
      this.group.add(top);
      const sides = new THREE.Mesh(createDeckSides(s), baseSideMat);
      sides.castShadow = true;
      sides.receiveShadow = true;
      this.group.add(sides);
    }

    const addRail = (ax: number, az: number, bx: number, bz: number, half: number) => {
      if (Math.hypot(bx - ax, bz - az) > 1e-3) {
        const rail = createRail(hole, ax, az, bx, bz, half);
        for (const [geo, mat] of [[rail.body, wallMaterial], [rail.cap, trimMat]] as const) {
          const mesh = new THREE.Mesh(geo, mat);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          this.group.add(mesh);
        }
      }
    };
    const addPost = (x: number, z: number, r: number) => {
      let y = 0;
      for (const [ox, oz] of [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]]) {
        y = Math.max(y, sampleSurface(hole, x + ox, z + oz).y);
      }
      const h = y + WORLD.wallHeight + 0.07 - DESK_BASE_Y;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), trimMat);
      post.position.set(x, DESK_BASE_Y + h * 0.5, z);
      post.castShadow = true;
      post.receiveShadow = true;
      this.group.add(post);
    };

    // Outer rails only for box holes; compound holes draw their true outline from hole.walls
    if (hole.footprint !== 'compound') {
      const t = WORLD.wallThickness * 0.5;
      const x = hw + t, z = hd + t;
      addRail(-x, -z, x, -z, t);
      addRail(-x, z, x, z, t);
      addRail(-x, -z, -x, z, t);
      addRail(x, -z, x, z, t);
      for (const [cx, cz] of [[-x, -z], [x, -z], [x, z], [-x, z]]) addPost(cx, cz, t + 0.04);
    }
    for (const seg of hole.walls) {
      const half = (seg.thickness ?? PHYSICS.wallSegmentHalfThickness * 2) * 0.5;
      addRail(seg.ax, seg.az, seg.bx, seg.bz, half);
      addPost(seg.ax, seg.az, half + 0.03);
      addPost(seg.bx, seg.bz, half + 0.03);
    }

    // Zones (sticky, ink/water, bridge, ramp, boost)
    if (hole.zones.length > 0) {
      const sandMat = new THREE.MeshStandardMaterial({ color: '#ecd9a6', roughness: 1, alphaTest: 0.5 });
      sandMat.defines = { USE_UV: '' };
      sandMat.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', `#include <common>
            float sh(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); }`)
          .replace('#include <map_fragment>', `
            vec2 b = abs(vUv * 2.0 - 1.0);
            float lip = pow(pow(b.x, 3.0) + pow(b.y, 3.0), 1.0 / 3.0);
            diffuseColor.a = lip < 0.99 ? 1.0 : 0.0;
            float rake = 0.5 + 0.5 * sin((vUv.x * 0.7 + vUv.y) * 74.0);
            diffuseColor.rgb *= 0.9 + 0.08 * rake + 0.07 * sh(floor(vUv * 90.0));
            diffuseColor.rgb *= mix(1.0, 0.6, smoothstep(0.8, 0.99, lip));`);
      };
      sandMat.customProgramCacheKey = () => 'golf-sand';
      const inkMat = new THREE.MeshStandardMaterial({
        map: bundle.water,
        color: '#7cc4ff',
        emissive: '#12507f',
        emissiveIntensity: 0.9,
        roughness: 0.42,
        metalness: 0.2,
        envMapIntensity: 2.4,
      });
      const bridgeMat = new THREE.MeshStandardMaterial({ color: theme.railBase, roughness: 0.55 });
      const bridgeTrimMat = new THREE.MeshStandardMaterial({ color: theme.skirtColor, roughness: 0.65 });
      const rampMat = new THREE.MeshStandardMaterial({ color: '#7d8894', roughness: 0.7, metalness: 0.15 });
      const boostMat = new THREE.MeshStandardMaterial({ color: '#D95D39', roughness: 0.5 });
      const brassMat = new THREE.MeshStandardMaterial({
        color: theme.accentColor,
        roughness: 0.25,
        metalness: 0.85,
      });
      const chevronMat = new THREE.MeshBasicMaterial({ color: '#FFF3B0' });

      for (const zone of hole.zones) {
        const surf = sampleSurface(hole, zone.x, zone.z);
        const zy = surf.y;

        if (zone.kind === 'sticky') {
          const sand = new THREE.Mesh(createDrape(hole, zone.x, zone.z, zone.width, zone.depth, STICKY_ELEVATION), sandMat);
          sand.receiveShadow = true;
          this.group.add(sand);
        } else if (zone.kind === 'ink') {
          const ink = new THREE.Mesh(new THREE.PlaneGeometry(zone.width, zone.depth), inkMat);
          ink.rotation.x = -Math.PI / 2;
          ink.position.set(zone.x, (zone.minY ?? 0) + INK_ELEVATION, zone.z);
          ink.receiveShadow = true;
          this.group.add(ink);
        } else if (zone.kind === 'bridge') {
          const deck = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.06, zone.depth),
            bridgeMat,
          );
          deck.position.set(zone.x, zy + BRIDGE_ELEVATION, zone.z);
          deck.castShadow = true;
          deck.receiveShadow = true;
          this.group.add(deck);

          const railTop = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.08, 0.07),
            bridgeTrimMat,
          );
          railTop.position.set(zone.x, zy + BRIDGE_ELEVATION + 0.05, zone.z - zone.depth * 0.46);
          railTop.castShadow = true;
          this.group.add(railTop);

          const railBot = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.08, 0.07),
            bridgeTrimMat,
          );
          railBot.position.set(zone.x, zy + BRIDGE_ELEVATION + 0.05, zone.z + zone.depth * 0.46);
          railBot.castShadow = true;
          this.group.add(railBot);
        } else if (zone.kind === 'ramp' || zone.kind === 'boost') {
          const mat = zone.launch ? brassMat : zone.kind === 'ramp' ? rampMat : boostMat;
          const pad = zone.launch
            ? new THREE.Mesh(new THREE.BoxGeometry(zone.width, 0.03, zone.depth), mat)
            : new THREE.Mesh(createDrape(hole, zone.x, zone.z, zone.width, zone.depth, 0.03), mat);
          if (zone.launch) {
            pad.position.set(zone.x, zy + PROP_ELEVATION + 0.08, zone.z);
            pad.rotation.z = 0.22;
          }
          pad.receiveShadow = true;
          this.group.add(pad);

          if (zone.kind === 'boost') {
            const postGeo = new THREE.CylinderGeometry(0.06, 0.07, 0.36, 12);
            const p1 = new THREE.Mesh(postGeo, brassMat);
            p1.position.set(zone.x - zone.width * 0.45, zy + 0.18, zone.z - zone.depth * 0.42);
            p1.castShadow = true;
            this.group.add(p1);
            const p2 = new THREE.Mesh(postGeo, brassMat);
            p2.position.set(zone.x - zone.width * 0.45, zy + 0.18, zone.z + zone.depth * 0.42);
            p2.castShadow = true;
            this.group.add(p2);
          }

          const arrowShape = new THREE.Shape();
          arrowShape.moveTo(0.28, 0);
          arrowShape.lineTo(-0.18, 0.22);
          arrowShape.lineTo(-0.08, 0);
          arrowShape.lineTo(-0.18, -0.22);
          arrowShape.closePath();

          const arrowGeo = new THREE.ShapeGeometry(arrowShape)
            .rotateX(-Math.PI / 2)
            .rotateY(-Math.atan2(zone.dirZ ?? 0, zone.dirX ?? 1));
          const arrow = new THREE.Mesh(arrowGeo, chevronMat);
          arrow.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(-surf.slopeX, 1, -surf.slopeZ).normalize(),
          );
          arrow.position.set(zone.x, zy + 0.06, zone.z);
          this.group.add(arrow);
        }
      }
    }

    // Rotating pencil gates on raised brass hub pedestal
    if (hole.gates && hole.gates.length > 0) {
      const pencilBodyMat = new THREE.MeshStandardMaterial({ color: '#F5C443', roughness: 0.4 });
      const ferruleMat = new THREE.MeshStandardMaterial({
        color: theme.accentColor,
        roughness: 0.22,
        metalness: 0.85,
      });
      const eraserMat = new THREE.MeshStandardMaterial({ color: '#F28482', roughness: 0.78 });
      const tipMat = new THREE.MeshStandardMaterial({ color: '#2B2D42', roughness: 0.48 });

      for (const gate of hole.gates) {
        const gSurf = sampleSurface(hole, gate.cx, gate.cz);
        const gy = gSurf.y + WORLD.wallHeight * 0.5;

        const hub = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.22, 0.24, 16),
          ferruleMat,
        );
        hub.position.set(gate.cx, gSurf.y + 0.12, gate.cz);
        hub.castShadow = true;
        this.group.add(hub);

        const gGroup = new THREE.Group();
        gGroup.position.set(gate.cx, gy, gate.cz);

        const thick = gate.thickness ?? PHYSICS.wallSegmentHalfThickness * 2;
        const radius = thick * 0.54;
        const len = gate.halfLength * 2;

        const shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius, len * 0.82, 6),
          pencilBodyMat,
        );
        shaft.rotation.z = Math.PI / 2;
        shaft.castShadow = true;
        gGroup.add(shaft);

        const ferrule = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 1.04, radius * 1.04, len * 0.08, 12),
          ferruleMat,
        );
        ferrule.rotation.z = Math.PI / 2;
        ferrule.position.x = -len * 0.43;
        gGroup.add(ferrule);

        const eraser = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius, len * 0.09, 12),
          eraserMat,
        );
        eraser.rotation.z = Math.PI / 2;
        eraser.position.x = -len * 0.48;
        gGroup.add(eraser);

        const tip = new THREE.Mesh(
          new THREE.ConeGeometry(radius, len * 0.14, 12),
          tipMat,
        );
        tip.rotation.z = -Math.PI / 2;
        tip.position.x = len * 0.45;
        gGroup.add(tip);

        gGroup.rotation.y = -gate.phase0;
        this.group.add(gGroup);
        this.gateVisuals.push({ group: gGroup, def: gate });
      }
    }

    // Mug bumpers
    if (hole.bumpers.length > 0) {
      const ceramicMat = new THREE.MeshStandardMaterial({ color: '#FAF7F2', roughness: 0.2 });
      const coasterMat = new THREE.MeshStandardMaterial({ color: '#8d5b34', roughness: 0.8 });
      const coffeeMat = new THREE.MeshStandardMaterial({ color: '#3b2114', roughness: 0.5 });

      for (const b of hole.bumpers) {
        const bSurf = sampleSurface(hole, b.x, b.z);
        const by = bSurf.y;
        const mugHeight = 0.72;

        const coaster = new THREE.Mesh(
          new THREE.CylinderGeometry(b.radius * 1.06, b.radius * 1.08, 0.04, 24),
          coasterMat,
        );
        coaster.position.set(b.x, by + 0.02, b.z);
        coaster.receiveShadow = true;
        this.group.add(coaster);

        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(b.radius, b.radius * 0.96, mugHeight, 24),
          ceramicMat,
        );
        body.position.set(b.x, by + mugHeight * 0.5 + 0.03, b.z);
        body.castShadow = true;
        body.receiveShadow = true;
        this.group.add(body);

        const coffee = new THREE.Mesh(
          new THREE.CircleGeometry(b.radius * 0.84, 24),
          coffeeMat,
        );
        coffee.rotation.x = -Math.PI / 2;
        coffee.position.set(b.x, by + mugHeight + 0.032, b.z);
        this.group.add(coffee);

        const handle = new THREE.Mesh(
          new THREE.TorusGeometry(b.radius * 0.34, 0.07, 10, 20, Math.PI),
          ceramicMat,
        );
        handle.rotation.z = -Math.PI / 2;
        handle.position.set(b.x + b.radius * 0.95, by + mugHeight * 0.56 + 0.03, b.z);
        handle.castShadow = true;
        this.group.add(handle);
      }
    }

    // 3D Recessed Cup & Lifting Flag
    const cupSurf = sampleSurface(hole, hole.cup.x, hole.cup.z);
    this.cupX = hole.cup.x;
    this.cupY = cupSurf.y;
    this.cupZ = hole.cup.z;

    const cupWell = new THREE.Mesh(
      new THREE.CircleGeometry(WORLD.cupVisualRadius, 32),
      new THREE.MeshBasicMaterial({ color: '#0d1a15' }),
    );
    cupWell.rotation.x = -Math.PI / 2;
    cupWell.position.set(this.cupX, this.cupY + 0.006, this.cupZ);
    this.group.add(cupWell);

    const cupCollar = new THREE.Mesh(
      new THREE.RingGeometry(WORLD.cupVisualRadius * 0.88, WORLD.cupVisualRadius * 1.05, 32),
      new THREE.MeshStandardMaterial({ color: '#f4f7f5', roughness: 0.3 }),
    );
    cupCollar.rotation.x = -Math.PI / 2;
    cupCollar.position.set(this.cupX, this.cupY + 0.012, this.cupZ);
    this.group.add(cupCollar);

    const flagGrp = new THREE.Group();
    flagGrp.position.set(this.cupX, this.cupY, this.cupZ);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.08, 10),
      new THREE.MeshStandardMaterial({ color: '#E8ECEF', roughness: 0.25, metalness: 0.45 }),
    );
    pole.position.y = 0.54;
    pole.castShadow = true;
    flagGrp.add(pole);

    const pennantShape = new THREE.Shape();
    pennantShape.moveTo(0, 0);
    pennantShape.lineTo(0.46, -0.12);
    pennantShape.lineTo(0, -0.24);
    pennantShape.closePath();

    const pennant = new THREE.Mesh(
      new THREE.ShapeGeometry(pennantShape),
      new THREE.MeshBasicMaterial({ color: PALETTE.flag, side: THREE.DoubleSide }),
    );
    pennant.position.y = 1.06;
    flagGrp.add(pennant);

    this.group.add(flagGrp);
    this.flagGroup = flagGrp;
    flagGrp.scale.setScalar(1.45);
    this.addTeeMarkers(hole);
    this.mergeStatic();
    if (hole.footprint !== 'compound') this.addRoughGrass(hole);
  }

  private addTeeMarkers(hole: HoleDef): void {
    const mat = new THREE.MeshStandardMaterial({ color: '#e8452f', roughness: 0.4 });
    // Either side of the line of play, not on it
    const dx = hole.cup.x - hole.tee.x, dz = hole.cup.z - hole.tee.z, L = Math.hypot(dx, dz) || 1;
    for (const side of [-0.46, 0.46]) {
      const x = hole.tee.x - (dz / L) * side, z = hole.tee.z + (dx / L) * side;
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), mat);
      m.position.set(x, sampleSurface(hole, x, z).y + 0.07, z);
      m.castShadow = true;
      this.group.add(m);
    }
  }

  /** Tufts along the rails. They sit in the rough, clear of the tee, the cup and every hazard. */
  private addRoughGrass(hole: HoleDef): void {
    const blade = new THREE.ConeGeometry(0.03, 0.2, 3).translate(0, 0.1, 0);
    const parts: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 4; i++) {
      const g = blade.clone().rotateZ((i - 1.5) * 0.3).rotateY(i * 1.9);
      parts.push(g.translate(Math.cos(i * 1.9) * 0.05, 0, Math.sin(i * 1.9) * 0.05));
    }
    const geo = mergeGeometries(parts);
    for (const g of [...parts, blade]) g.dispose();
    const N = 230;
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }), N);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    let seed = 4242, count = 0;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let tries = 0; tries < N * 4 && count < N; tries++) {
      const side = Math.floor(rnd() * 4), t = rnd() * 2 - 1, d = 0.08 + rnd() * rnd() * 0.5;
      const x = side < 2 ? t * (hole.halfWidth - 0.1) : (side === 2 ? -1 : 1) * (hole.halfWidth - d);
      const z = side < 2 ? (side === 0 ? -1 : 1) * (hole.halfDepth - d) : t * (hole.halfDepth - 0.1);
      if (Math.hypot(x - hole.cup.x, z - hole.cup.z) < 1.9 || Math.hypot(x - hole.tee.x, z - hole.tee.z) < 0.9) continue;
      if (hole.zones.some((k) => Math.abs(x - k.x) < k.width * 0.5 + 0.1 && Math.abs(z - k.z) < k.depth * 0.5 + 0.1)) continue;
      const s = 0.7 + rnd() * 0.8;
      m.compose(new THREE.Vector3(x, sampleSurface(hole, x, z).y, z), q.setFromAxisAngle(up, rnd() * 6.28), new THREE.Vector3(s, s * (0.7 + rnd() * 0.6), s));
      mesh.setMatrixAt(count, m);
      mesh.setColorAt(count, col.setHSL(0.25 + rnd() * 0.05, 0.5, 0.2 + rnd() * 0.12));
      count += 1;
    }
    mesh.count = count;
    mesh.receiveShadow = true;
    this.group.add(mesh);
  }

  /** Bakes everything that never moves into one mesh per material. */
  private mergeStatic(): void {
    const buckets = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; cast: boolean; receive: boolean }>();
    for (const obj of [...this.group.children]) {
      if (!(obj instanceof THREE.Mesh) || obj instanceof THREE.InstancedMesh || Array.isArray(obj.material)) continue;
      obj.updateMatrix();
      const geo = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
      geo.applyMatrix4(obj.matrix);
      const b = buckets.get(obj.material) ?? { geos: [], cast: false, receive: false };
      b.geos.push(geo);
      b.cast ||= obj.castShadow;
      b.receive ||= obj.receiveShadow;
      buckets.set(obj.material, b);
      obj.geometry.dispose();
      this.group.remove(obj);
    }
    for (const [mat, b] of buckets) {
      const merged = mergeGeometries(b.geos);
      for (const g of b.geos) g.dispose();
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = b.receive;
      this.group.add(mesh);
    }
  }

  updateDynamicProps(
    simTime: number,
    dt = 0,
    ballX = 999,
    ballZ = 999,
    reducedMotion = false,
  ): void {
    if (!reducedMotion && dt > 0) {
      this.bundle.water.offset.y = (this.bundle.water.offset.y + dt * 0.08) % 1;
      this.bundle.water.offset.x = (this.bundle.water.offset.x + dt * 0.03) % 1;
    }
    for (let i = 0; i < this.gateVisuals.length; i++) {
      const gv = this.gateVisuals[i];
      gv.group.rotation.y = -(gv.def.phase0 + gv.def.omega * simTime);
    }
    if (this.flagGroup) {
      const dist = Math.hypot(ballX - this.cupX, ballZ - this.cupZ);
      const lift = dist < 1.6 ? Math.min(1, (1.6 - dist) / 0.8) * 0.95 : 0;
      this.flagGroup.position.y = this.cupY + lift;
    }
  }

  dispose(): void {
    this.disposeHoleMeshes();
  }
}
