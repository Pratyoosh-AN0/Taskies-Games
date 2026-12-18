import { disposeObject3D } from '@shell/three';
import * as THREE from 'three';
import type {
  BoostRingDef,
  CourseDef,
  CoursePalette,
  GeneratedStage,
  StageGateDef,
  StagePadDef,
} from '../data/course';
import { COURSE_PALETTES } from '../data/courses';
import { buildWedgeRamp, type BuiltRamp } from '../data/rampGeometry';

interface StageVisualChunk {
  stage: number;
  group: THREE.Group;
}

function createChevronTexture(rampBaseHex: string, chevronHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = rampBaseHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  for (let y = 0; y <= 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  ctx.strokeStyle = chevronHex;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const offset of [64, 192]) {
    ctx.beginPath();
    ctx.moveTo(offset - 36, 48);
    ctx.lineTo(offset + 24, 128);
    ctx.lineTo(offset - 36, 208);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function mergeBoxIntoArrays(
  positions: number[],
  normals: number[],
  cx: number,
  cy: number,
  cz: number,
  sx: number,
  sy: number,
  sz: number,
): void {
  const box = new THREE.BoxGeometry(sx, sy, sz);
  box.translate(cx, cy, cz);
  const nonIndexed = box.index ? box.toNonIndexed() : box;
  const posAttr = nonIndexed.getAttribute('position');
  const normAttr = nonIndexed.getAttribute('normal');
  for (let i = 0; i < posAttr.count; i += 1) {
    positions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
    normals.push(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i));
  }
  box.dispose();
  if (nonIndexed !== box) nonIndexed.dispose();
}

function pushRampSpineTrim(ramp: BuiltRamp, trimPos: number[], trimNorm: number[]): void {
  const midX = (ramp.spineStart.x + ramp.spineEnd.x) * 0.5;
  const midY = (ramp.spineStart.y + ramp.spineEnd.y) * 0.5 + 0.03;
  const midZ = (ramp.spineStart.z + ramp.spineEnd.z) * 0.5;
  const box = new THREE.BoxGeometry(0.18, 0.14, ramp.length);
  const dir = new THREE.Vector3(
    ramp.spineEnd.x - ramp.spineStart.x,
    ramp.spineEnd.y - ramp.spineStart.y,
    ramp.spineEnd.z - ramp.spineStart.z,
  ).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  box.applyQuaternion(q);
  box.translate(midX, midY, midZ);
  const nonIdx = box.toNonIndexed();
  const p = nonIdx.getAttribute('position');
  const n = nonIdx.getAttribute('normal');
  for (let i = 0; i < p.count; i += 1) {
    trimPos.push(p.getX(i), p.getY(i), p.getZ(i));
    trimNorm.push(n.getX(i), n.getY(i), n.getZ(i));
  }
  box.dispose();
  nonIdx.dispose();
}

const MAX_BOOST_INSTANCES = 32;
const MAX_SPEEDPAD_INSTANCES = 24;
const MAX_GATE_INSTANCES = 24;
const MONOLITH_COUNT = 24;
const MONOLITH_SPAN_Z = 420;

export class WorldView {
  readonly scene: THREE.Scene;
  private readonly courseRoot = new THREE.Group();
  private readonly skyMat: THREE.ShaderMaterial;
  private readonly fog: THREE.FogExp2;
  private readonly dummy = new THREE.Object3D();

  private surfMat: THREE.MeshStandardMaterial;
  private capMat: THREE.MeshStandardMaterial;
  private trimMat: THREE.MeshBasicMaterial;
  private padMat: THREE.MeshStandardMaterial;
  private padTrimMat: THREE.MeshBasicMaterial;

  private boostRingsMesh: THREE.InstancedMesh;
  private speedPadsMesh: THREE.InstancedMesh;
  private gatesMesh: THREE.InstancedMesh;
  private monolithsMesh: THREE.InstancedMesh;
  private readonly monolithX = new Float32Array(MONOLITH_COUNT);
  private readonly monolithY = new Float32Array(MONOLITH_COUNT);
  private readonly monolithZ = new Float32Array(MONOLITH_COUNT);
  private readonly monolithScale = new Float32Array(MONOLITH_COUNT);

  private activeRings: (BoostRingDef & { stage?: number })[] = [];
  private activePads: StagePadDef[] = [];
  private activeGates: StageGateDef[] = [];
  private endlessChunks = new Map<number, StageVisualChunk>();

  constructor(course: CourseDef, builtRamps: BuiltRamp[], playerMesh: THREE.Object3D) {
    this.scene = new THREE.Scene();
    const pal = course.palette ?? COURSE_PALETTES[0];
    this.fog = new THREE.FogExp2(pal.fogColor, 0.0022);
    this.scene.fog = this.fog;

    const skyGeo = new THREE.SphereGeometry(480, 24, 16);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(pal.skyTop) },
        horizonColor: { value: new THREE.Color(pal.skyHorizon) },
        bottomColor: { value: new THREE.Color(pal.skyBottom) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = h >= 0.0
            ? mix(horizonColor, topColor, pow(h, 0.55))
            : mix(horizonColor, bottomColor, pow(-h, 0.6));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.scene.add(new THREE.Mesh(skyGeo, this.skyMat));

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x312e81, 1.05);
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.35);
    sun.position.set(45, 90, 30);
    this.scene.add(hemi, sun);

    this.surfMat = new THREE.MeshStandardMaterial({
      map: createChevronTexture(pal.rampBaseHex, pal.chevronHex),
      roughness: 0.35,
      metalness: 0.15,
    });
    this.capMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.7,
      metalness: 0.2,
    });
    this.trimMat = new THREE.MeshBasicMaterial({ color: pal.spineTrim });
    this.padMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.45,
      metalness: 0.1,
    });
    this.padTrimMat = new THREE.MeshBasicMaterial({ color: pal.padTrim });

    // Shared InstancedMeshes (3 draw calls total for all rings, speed pads, and stage gates)
    this.boostRingsMesh = new THREE.InstancedMesh(
      new THREE.TorusGeometry(1, 0.08, 12, 32),
      new THREE.MeshBasicMaterial({ color: pal.boostColor }),
      MAX_BOOST_INSTANCES,
    );
    this.boostRingsMesh.frustumCulled = false;

    this.speedPadsMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 0.08, 1),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee }),
      MAX_SPEEDPAD_INSTANCES,
    );
    this.speedPadsMesh.frustumCulled = false;

    this.gatesMesh = new THREE.InstancedMesh(
      new THREE.TorusGeometry(1, 0.06, 8, 24, Math.PI),
      new THREE.MeshBasicMaterial({ color: pal.gateColor }),
      MAX_GATE_INSTANCES,
    );
    this.gatesMesh.frustumCulled = false;

    // Distant floating sky monoliths for depth & parallax (1 draw call)
    this.monolithsMesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.85,
        metalness: 0.1,
        transparent: true,
        opacity: 0.72,
      }),
      MONOLITH_COUNT,
    );
    this.monolithsMesh.frustumCulled = false;
    for (let i = 0; i < MONOLITH_COUNT; i += 1) {
      const side = i % 2 === 0 ? 1 : -1;
      const lat = 48 + ((i * 29) % 68);
      this.monolithX[i] = side * lat;
      this.monolithY[i] = -30 + ((i * 19) % 70);
      this.monolithZ[i] = -i * (MONOLITH_SPAN_Z / MONOLITH_COUNT);
      this.monolithScale[i] = 4.5 + (i % 5) * 2.4;
    }
    this.syncMonoliths();

    this.scene.add(
      this.courseRoot,
      this.boostRingsMesh,
      this.speedPadsMesh,
      this.gatesMesh,
      this.monolithsMesh,
      playerMesh,
    );

    this.setCourse(course, builtRamps);
  }

  setPalette(pal: CoursePalette): void {
    this.skyMat.uniforms.topColor.value.setHex(pal.skyTop);
    this.skyMat.uniforms.horizonColor.value.setHex(pal.skyHorizon);
    this.skyMat.uniforms.bottomColor.value.setHex(pal.skyBottom);
    this.fog.color.setHex(pal.fogColor);

    const oldMap = this.surfMat.map;
    this.surfMat.map = createChevronTexture(pal.rampBaseHex, pal.chevronHex);
    this.surfMat.needsUpdate = true;
    oldMap?.dispose();

    this.trimMat.color.setHex(pal.spineTrim);
    this.padTrimMat.color.setHex(pal.padTrim);
    (this.boostRingsMesh.material as THREE.MeshBasicMaterial).color.setHex(pal.boostColor);
    (this.gatesMesh.material as THREE.MeshBasicMaterial).color.setHex(pal.gateColor);
  }

  markTexturesNeedsUpdate(): void {
    if (this.surfMat.map) {
      this.surfMat.map.needsUpdate = true;
    }
    this.boostRingsMesh.instanceMatrix.needsUpdate = true;
    this.speedPadsMesh.instanceMatrix.needsUpdate = true;
    this.gatesMesh.instanceMatrix.needsUpdate = true;
    this.monolithsMesh.instanceMatrix.needsUpdate = true;
  }

  updateParallax(playerZ: number): void {
    let dirty = false;
    for (let i = 0; i < MONOLITH_COUNT; i += 1) {
      if (this.monolithZ[i] > playerZ + 70) {
        this.monolithZ[i] -= MONOLITH_SPAN_Z;
        dirty = true;
      } else if (this.monolithZ[i] < playerZ - MONOLITH_SPAN_Z + 40) {
        this.monolithZ[i] += MONOLITH_SPAN_Z;
        dirty = true;
      }
    }
    if (dirty) {
      this.syncMonoliths();
    }
  }

  private syncMonoliths(): void {
    for (let i = 0; i < MONOLITH_COUNT; i += 1) {
      const s = this.monolithScale[i];
      this.dummy.position.set(this.monolithX[i], this.monolithY[i], this.monolithZ[i]);
      this.dummy.rotation.set(0.2 * (i % 3), i * 0.4, 0.1);
      this.dummy.scale.set(s, s * 2.2, s);
      this.dummy.updateMatrix();
      this.monolithsMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.monolithsMesh.instanceMatrix.needsUpdate = true;
  }

  setCourse(course: CourseDef, builtRamps: BuiltRamp[]): void {
    disposeObject3D(this.courseRoot);
    this.courseRoot.clear();
    this.endlessChunks.clear();

    const pal = course.palette ?? COURSE_PALETTES[0];
    this.setPalette(pal);

    this.activeRings = course.boostRings.map((r) => ({
      ...r,
      center: { ...r.center },
      forward: { ...r.forward },
    }));
    this.activePads = course.pads.map((p) => ({
      ...p,
      center: { ...p.center },
      size: { ...p.size },
      spawnOffset: { ...p.spawnOffset },
    }));
    this.activeGates = (course.gates ?? []).map((g) => ({
      ...g,
      center: { ...g.center },
    }));

    if (course.mode === 'endless' && course.stages) {
      for (const st of course.stages) {
        this.buildEndlessStageMesh(st);
      }
    } else {
      this.buildStaticMergedCourse(course, builtRamps);
    }

    this.syncStaticInstances();
    this.updateBoostRings(0);
  }

  appendStage(stage: GeneratedStage): void {
    this.buildEndlessStageMesh(stage);
    for (const r of stage.boostRings) {
      this.activeRings.push({
        ...r,
        stage: stage.stage,
        center: { ...r.center },
        forward: { ...r.forward },
      });
    }
    for (const p of stage.pads) {
      this.activePads.push({
        ...p,
        center: { ...p.center },
        size: { ...p.size },
        spawnOffset: { ...p.spawnOffset },
      });
    }
    for (const g of stage.gates) {
      this.activeGates.push({ ...g, center: { ...g.center } });
    }
    this.syncStaticInstances();
  }

  evictStage(stageNum: number): void {
    const chunk = this.endlessChunks.get(stageNum);
    if (chunk) {
      this.courseRoot.remove(chunk.group);
      disposeObject3D(chunk.group);
      this.endlessChunks.delete(stageNum);
    }
    this.activeRings = this.activeRings.filter((r) => r.stage !== stageNum);
    this.activePads = this.activePads.filter((p) => p.stage !== stageNum);
    this.activeGates = this.activeGates.filter((g) => g.stage !== stageNum);
    this.syncStaticInstances();
  }

  applyOriginShift(dx: number, dy: number, dz: number): void {
    for (const chunk of this.endlessChunks.values()) {
      chunk.group.position.x += dx;
      chunk.group.position.y += dy;
      chunk.group.position.z += dz;
    }
    for (const r of this.activeRings) {
      r.center.x += dx;
      r.center.y += dy;
      r.center.z += dz;
    }
    for (const p of this.activePads) {
      p.center.x += dx;
      p.center.y += dy;
      p.center.z += dz;
    }
    for (const g of this.activeGates) {
      g.center.x += dx;
      g.center.y += dy;
      g.center.z += dz;
    }
    for (let i = 0; i < MONOLITH_COUNT; i += 1) {
      this.monolithX[i] += dx;
      this.monolithY[i] += dy;
      this.monolithZ[i] += dz;
    }
    this.syncMonoliths();
    this.syncStaticInstances();
  }

  private buildStaticMergedCourse(course: CourseDef, builtRamps: BuiltRamp[]): void {
    const surfPos: number[] = [];
    const surfNorm: number[] = [];
    const surfUv: number[] = [];
    const capPos: number[] = [];
    const capNorm: number[] = [];
    const trimPos: number[] = [];
    const trimNorm: number[] = [];

    for (const ramp of builtRamps) {
      surfPos.push(...ramp.mesh.surfPositions);
      surfNorm.push(...ramp.mesh.surfNormals);
      surfUv.push(...ramp.mesh.surfUvs);
      capPos.push(...ramp.mesh.capPositions);
      capNorm.push(...ramp.mesh.capNormals);
      pushRampSpineTrim(ramp, trimPos, trimNorm);
    }

    if (surfPos.length > 0) {
      const surfGeo = new THREE.BufferGeometry();
      surfGeo.setAttribute('position', new THREE.Float32BufferAttribute(surfPos, 3));
      surfGeo.setAttribute('normal', new THREE.Float32BufferAttribute(surfNorm, 3));
      surfGeo.setAttribute('uv', new THREE.Float32BufferAttribute(surfUv, 2));
      this.courseRoot.add(new THREE.Mesh(surfGeo, this.surfMat));
    }

    if (capPos.length > 0) {
      const capGeo = new THREE.BufferGeometry();
      capGeo.setAttribute('position', new THREE.Float32BufferAttribute(capPos, 3));
      capGeo.setAttribute('normal', new THREE.Float32BufferAttribute(capNorm, 3));
      this.courseRoot.add(new THREE.Mesh(capGeo, this.capMat));
    }

    if (trimPos.length > 0) {
      const trimGeo = new THREE.BufferGeometry();
      trimGeo.setAttribute('position', new THREE.Float32BufferAttribute(trimPos, 3));
      trimGeo.setAttribute('normal', new THREE.Float32BufferAttribute(trimNorm, 3));
      this.courseRoot.add(new THREE.Mesh(trimGeo, this.trimMat));
    }

    const padPos: number[] = [];
    const padNorm: number[] = [];
    const padTrimPos: number[] = [];
    const padTrimNorm: number[] = [];

    for (const pad of course.pads) {
      mergeBoxIntoArrays(
        padPos,
        padNorm,
        pad.center.x,
        pad.center.y,
        pad.center.z,
        pad.size.x,
        pad.size.y,
        pad.size.z,
      );
      mergeBoxIntoArrays(
        padTrimPos,
        padTrimNorm,
        pad.center.x,
        pad.center.y + pad.size.y * 0.5 + 0.04,
        pad.center.z,
        pad.size.x + 0.2,
        0.1,
        pad.size.z + 0.2,
      );
    }

    if (padPos.length > 0) {
      const padGeo = new THREE.BufferGeometry();
      padGeo.setAttribute('position', new THREE.Float32BufferAttribute(padPos, 3));
      padGeo.setAttribute('normal', new THREE.Float32BufferAttribute(padNorm, 3));
      this.courseRoot.add(new THREE.Mesh(padGeo, this.padMat));
    }

    if (padTrimPos.length > 0) {
      const padTrimGeo = new THREE.BufferGeometry();
      padTrimGeo.setAttribute('position', new THREE.Float32BufferAttribute(padTrimPos, 3));
      padTrimGeo.setAttribute('normal', new THREE.Float32BufferAttribute(padTrimNorm, 3));
      this.courseRoot.add(new THREE.Mesh(padTrimGeo, this.padTrimMat));
    }
  }

  private buildEndlessStageMesh(stage: GeneratedStage): void {
    const group = new THREE.Group();
    const surfPos: number[] = [];
    const surfNorm: number[] = [];
    const surfUv: number[] = [];
    const capPos: number[] = [];
    const capNorm: number[] = [];
    const trimPos: number[] = [];
    const trimNorm: number[] = [];
    const padPos: number[] = [];
    const padNorm: number[] = [];

    for (const rDef of stage.ramps) {
      const built = buildWedgeRamp(rDef);
      surfPos.push(...built.mesh.surfPositions);
      surfNorm.push(...built.mesh.surfNormals);
      surfUv.push(...built.mesh.surfUvs);
      capPos.push(...built.mesh.capPositions);
      capNorm.push(...built.mesh.capNormals);
      pushRampSpineTrim(built, trimPos, trimNorm);
    }

    for (const pad of stage.pads) {
      mergeBoxIntoArrays(
        padPos,
        padNorm,
        pad.center.x,
        pad.center.y,
        pad.center.z,
        pad.size.x,
        pad.size.y,
        pad.size.z,
      );
    }

    if (surfPos.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(surfPos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(surfNorm, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(surfUv, 2));
      group.add(new THREE.Mesh(g, this.surfMat));
    }
    if (capPos.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(capPos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(capNorm, 3));
      group.add(new THREE.Mesh(g, this.capMat));
    }
    if (trimPos.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(trimPos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(trimNorm, 3));
      group.add(new THREE.Mesh(g, this.trimMat));
    }
    if (padPos.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(padPos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(padNorm, 3));
      group.add(new THREE.Mesh(g, this.padMat));
    }

    this.endlessChunks.set(stage.stage, { stage: stage.stage, group });
    this.courseRoot.add(group);
  }

  private syncStaticInstances(): void {
    // Speed pads
    let spCount = 0;
    for (let i = 0; i < this.activePads.length && spCount < MAX_SPEEDPAD_INSTANCES; i += 1) {
      const pad = this.activePads[i];
      if (!pad.speedBoost) continue;
      this.dummy.position.set(pad.center.x, pad.center.y + pad.size.y * 0.5 + 0.05, pad.center.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(pad.size.x * 0.45, 1, pad.size.z * 0.72);
      this.dummy.updateMatrix();
      this.speedPadsMesh.setMatrixAt(spCount, this.dummy.matrix);
      spCount += 1;
    }
    this.speedPadsMesh.count = spCount;
    this.speedPadsMesh.instanceMatrix.needsUpdate = true;

    // Stage Gate Portals
    const gCount = Math.min(this.activeGates.length, MAX_GATE_INSTANCES);
    for (let i = 0; i < gCount; i += 1) {
      const gate = this.activeGates[i];
      this.dummy.position.set(gate.center.x, gate.center.y - gate.height * 0.5, gate.center.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(gate.width * 0.48, gate.height * 0.85, 1);
      this.dummy.updateMatrix();
      this.gatesMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.gatesMesh.count = gCount;
    this.gatesMesh.instanceMatrix.needsUpdate = true;
  }

  updateBoostRings(timeSec: number): void {
    const zAxis = new THREE.Vector3(0, 0, 1);
    const count = Math.min(this.activeRings.length, MAX_BOOST_INSTANCES);
    for (let i = 0; i < count; i += 1) {
      const ring = this.activeRings[i];
      const pulse = 1 + Math.sin(timeSec * 4 + i * 1.4) * 0.04;
      this.dummy.position.set(ring.center.x, ring.center.y, ring.center.z);
      const dir = new THREE.Vector3(ring.forward.x, ring.forward.y, ring.forward.z).normalize();
      this.dummy.quaternion.setFromUnitVectors(zAxis, dir);
      this.dummy.scale.set(ring.radius * pulse, ring.radius * pulse, ring.radius);
      this.dummy.updateMatrix();
      this.boostRingsMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.boostRingsMesh.count = count;
    if (count > 0) {
      this.boostRingsMesh.instanceMatrix.needsUpdate = true;
    }
  }
}
