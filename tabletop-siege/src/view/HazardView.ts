import * as THREE from 'three';
import type { HazardSim } from '../sim/HazardSim';

const MAX_HAZARDS = 64;

export class HazardView {
  readonly mesh: THREE.InstancedMesh;
  private readonly dummy = new THREE.Object3D();

  constructor() {
    const geo = new THREE.CylinderGeometry(1, 1, 0.03, 20);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xff6b35,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_HAZARDS);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }

  sync(sim: HazardSim, elapsed = 0, reducedMotion = false): void {
    const records = sim.records;
    const pulse = reducedMotion ? 1 : 0.95 + Math.sin(elapsed * 9) * 0.05;
    let writeIdx = 0;
    for (let i = 0; i < records.length; i += 1) {
      const rec = records[i];
      if (!rec.active) continue;
      const fade = Math.max(0.25, Math.min(1, rec.remaining / rec.duration));
      const rad = rec.radius * (0.78 + 0.22 * fade) * pulse;
      this.dummy.position.set(rec.x, 0.125, rec.z);
      this.dummy.scale.set(rad, 1, rad);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(writeIdx, this.dummy.matrix);
      writeIdx += 1;
    }
    if (writeIdx === 0 && this.mesh.count === 0) return;
    this.mesh.count = writeIdx;
    if (writeIdx > 0) {
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
