import * as THREE from 'three';
import type { CourseDef } from '../data/course';
import type { BuiltRamp } from '../data/rampGeometry';

function createChevronTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Deep stylized slate-blue ramp surface
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal grid lines
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.lineWidth = 2;
  for (let y = 0; y <= 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  // Crisp glowing cyan chevron pointing along +U (forward)
  ctx.strokeStyle = '#38bdf8';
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

function createSkyDome(): THREE.Mesh {
  const geo = new THREE.SphereGeometry(480, 24, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x0ea5e9) },
      horizonColor: { value: new THREE.Color(0xe0f2fe) },
      bottomColor: { value: new THREE.Color(0x1e1b4b) },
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
  return new THREE.Mesh(geo, mat);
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

export class WorldView {
  readonly scene: THREE.Scene;
  private readonly boostRingsMesh: THREE.InstancedMesh | null = null;
  private readonly course: CourseDef;
  private readonly dummy = new THREE.Object3D();

  constructor(course: CourseDef, builtRamps: BuiltRamp[], playerMesh: THREE.Object3D) {
    this.course = course;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xdbeafe, 0.0022);

    this.scene.add(createSkyDome());

    // Crisp surf_utopia lighting
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x312e81, 1.05);
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.35);
    sun.position.set(45, 90, 30);
    this.scene.add(hemi, sun);

    // 1. Merged Ramp Surf Faces (1 draw call)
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

      // Glowing spine trim bar along top ridge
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

    const surfGeo = new THREE.BufferGeometry();
    surfGeo.setAttribute('position', new THREE.Float32BufferAttribute(surfPos, 3));
    surfGeo.setAttribute('normal', new THREE.Float32BufferAttribute(surfNorm, 3));
    surfGeo.setAttribute('uv', new THREE.Float32BufferAttribute(surfUv, 2));
    const surfMat = new THREE.MeshStandardMaterial({
      map: createChevronTexture(),
      roughness: 0.35,
      metalness: 0.15,
    });
    this.scene.add(new THREE.Mesh(surfGeo, surfMat));

    // 2. Merged Ramp Caps/Bottoms (1 draw call)
    const capGeo = new THREE.BufferGeometry();
    capGeo.setAttribute('position', new THREE.Float32BufferAttribute(capPos, 3));
    capGeo.setAttribute('normal', new THREE.Float32BufferAttribute(capNorm, 3));
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.7,
      metalness: 0.2,
    });
    this.scene.add(new THREE.Mesh(capGeo, capMat));

    // 3. Merged Neon Spine Trims (1 draw call)
    const trimGeo = new THREE.BufferGeometry();
    trimGeo.setAttribute('position', new THREE.Float32BufferAttribute(trimPos, 3));
    trimGeo.setAttribute('normal', new THREE.Float32BufferAttribute(trimNorm, 3));
    const trimMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    this.scene.add(new THREE.Mesh(trimGeo, trimMat));

    // 4. Merged Stage Pads & Finish Trim (2 draw calls)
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

    const padGeo = new THREE.BufferGeometry();
    padGeo.setAttribute('position', new THREE.Float32BufferAttribute(padPos, 3));
    padGeo.setAttribute('normal', new THREE.Float32BufferAttribute(padNorm, 3));
    const padMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.45,
      metalness: 0.1,
    });
    this.scene.add(new THREE.Mesh(padGeo, padMat));

    const padTrimGeo = new THREE.BufferGeometry();
    padTrimGeo.setAttribute('position', new THREE.Float32BufferAttribute(padTrimPos, 3));
    padTrimGeo.setAttribute('normal', new THREE.Float32BufferAttribute(padTrimNorm, 3));
    const padTrimMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
    this.scene.add(new THREE.Mesh(padTrimGeo, padTrimMat));

    // 5. Instanced Boost Rings (1 draw call)
    if (course.boostRings.length > 0) {
      const ringGeo = new THREE.TorusGeometry(1, 0.08, 12, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      this.boostRingsMesh = new THREE.InstancedMesh(ringGeo, ringMat, course.boostRings.length);
      this.updateBoostRings(0);
      this.scene.add(this.boostRingsMesh);
    }

    this.scene.add(playerMesh);
  }

  updateBoostRings(timeSec: number): void {
    if (!this.boostRingsMesh) return;
    const zAxis = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < this.course.boostRings.length; i += 1) {
      const ring = this.course.boostRings[i];
      const pulse = 1 + Math.sin(timeSec * 4 + i * 1.4) * 0.04;
      this.dummy.position.set(ring.center.x, ring.center.y, ring.center.z);
      const dir = new THREE.Vector3(ring.forward.x, ring.forward.y, ring.forward.z).normalize();
      this.dummy.quaternion.setFromUnitVectors(zAxis, dir);
      this.dummy.scale.set(ring.radius * pulse, ring.radius * pulse, ring.radius);
      this.dummy.updateMatrix();
      this.boostRingsMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.boostRingsMesh.instanceMatrix.needsUpdate = true;
  }
}
