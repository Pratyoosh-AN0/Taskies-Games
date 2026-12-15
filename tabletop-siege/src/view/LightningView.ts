import * as THREE from 'three';
import type { LightningArc } from '../sim/TowerSim';

const MAX_SEGMENTS = 96;
const SUBDIVS = 2;

export class LightningView {
  readonly mesh: THREE.InstancedMesh;
  private readonly normalColor = new THREE.Color(0x7df9ff);
  private readonly overloadColor = new THREE.Color(0xffd166);
  private readonly startVec = new THREE.Vector3();
  private readonly endVec = new THREE.Vector3();
  private readonly midVec = new THREE.Vector3();
  private readonly dirVec = new THREE.Vector3();
  private readonly scaleVec = new THREE.Vector3();
  private readonly zAxis = new THREE.Vector3(0, 0, 1);
  private readonly quat = new THREE.Quaternion();
  private readonly mat4 = new THREE.Matrix4();
  private wasActive = false;

  constructor() {
    // Safeguard 1: 3D rectangular prism (~0.072 x 0.072 cross-section) stays equally thick in landscape & 90-deg portrait
    const geo = new THREE.BoxGeometry(0.072, 0.072, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_SEGMENTS);
    this.mesh.frustumCulled = false;

    const initColor = new THREE.Color(0xffffff);
    for (let i = 0; i < MAX_SEGMENTS; i += 1) {
      this.mesh.setColorAt(i, initColor);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.mesh.count = 0;
  }

  get lines(): THREE.InstancedMesh {
    return this.mesh;
  }

  sync(arcs: readonly LightningArc[], elapsed = 0, reducedMotion = false): void {
    let segIdx = 0;

    for (let i = 0; i < arcs.length && segIdx + SUBDIVS <= MAX_SEGMENTS; i += 1) {
      const a = arcs[i];
      const color = a.overload ? this.overloadColor : this.normalColor;
      const dx = a.x2 - a.x1;
      const dz = a.z2 - a.z1;
      const len = Math.hypot(dx, dz) || 1;
      const perpX = -dz / len;
      const perpZ = dx / len;
      const amp = reducedMotion ? 0.04 : a.overload ? 0.16 : 0.1;
      const wave = Math.sin(elapsed * 42 + i * 3.1) * amp;

      const midX = (a.x1 + a.x2) * 0.5 + perpX * wave;
      const midY = (a.y1 + a.y2) * 0.5 + (reducedMotion ? 0 : Math.cos(elapsed * 37 + i) * amp * 0.5);
      const midZ = (a.z1 + a.z2) * 0.5 + perpZ * wave;

      // Sub-segment 1: start -> mid
      this.startVec.set(a.x1, a.y1, a.z1);
      this.midVec.set(midX, midY, midZ);
      this.writeBeamSegment(segIdx, this.startVec, this.midVec, a.overload, color);
      segIdx += 1;

      // Sub-segment 2: mid -> end
      this.endVec.set(a.x2, a.y2, a.z2);
      this.writeBeamSegment(segIdx, this.midVec, this.endVec, a.overload, color);
      segIdx += 1;
    }

    // Safeguard 4: set count = 0 once on empty idle frames without redundant GPU uploads
    if (segIdx === 0) {
      if (this.wasActive) {
        this.mesh.count = 0;
        this.wasActive = false;
      }
      return;
    }

    this.wasActive = true;
    this.mesh.count = segIdx;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  private writeBeamSegment(
    idx: number,
    p1: THREE.Vector3,
    p2: THREE.Vector3,
    overload: boolean,
    color: THREE.Color,
  ): void {
    this.dirVec.subVectors(p2, p1);
    const segLen = Math.max(0.02, this.dirVec.length());
    this.dirVec.multiplyScalar(1 / segLen);
    this.midVec.addVectors(p1, p2).multiplyScalar(0.5);
    this.quat.setFromUnitVectors(this.zAxis, this.dirVec);
    const thick = overload ? 1.35 : 1.0;
    this.scaleVec.set(thick, thick, segLen);
    this.mat4.compose(this.midVec, this.quat, this.scaleVec);
    this.mesh.setMatrixAt(idx, this.mat4);
    this.mesh.setColorAt(idx, color);
  }
}
