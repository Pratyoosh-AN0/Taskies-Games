import * as THREE from 'three';
import type { TowerId } from '../data/towers';
import type { ProjectileSim } from '../sim/ProjectileSim';

const MAX_PROJECTILES = 96;

const PROJ_COLOR: Record<TowerId, number> = {
  dart: 0x2b2d42,
  mortar: 0x3d405b,
  frost: 0x72efdd,
  tesla: 0x72efdd,
};

export class ProjectileView {
  readonly mesh: THREE.InstancedMesh;
  private readonly dummy = new THREE.Object3D();
  private readonly tmpColor = new THREE.Color();

  constructor() {
    const geo = new THREE.SphereGeometry(0.1, 8, 6);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.15,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_PROJECTILES);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;

    const initColor = new THREE.Color(PROJ_COLOR.dart);
    for (let i = 0; i < MAX_PROJECTILES; i += 1) {
      this.mesh.setColorAt(i, initColor);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.mesh.count = 0;
  }

  sync(sim: ProjectileSim): void {
    const records = sim.records;
    let writeIdx = 0;
    for (let i = 0; i < records.length; i += 1) {
      const rec = records[i];
      if (!rec.active) continue;
      const scale = rec.kind === 'ballistic' ? 1.55 : rec.impact.towerId === 'frost' ? 1.05 : 0.85;
      this.dummy.position.set(rec.x, rec.y, rec.z);
      this.dummy.scale.setScalar(scale);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(writeIdx, this.dummy.matrix);
      const colorHex =
        rec.impact.towerId === 'mortar' && rec.impact.napalm
          ? 0xff6b35
          : PROJ_COLOR[rec.impact.towerId];
      this.tmpColor.setHex(colorHex);
      this.mesh.setColorAt(writeIdx, this.tmpColor);
      writeIdx += 1;
    }
    if (writeIdx === 0 && this.mesh.count === 0) return;
    this.mesh.count = writeIdx;
    if (writeIdx > 0) {
      this.mesh.instanceMatrix.needsUpdate = true;
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    }
  }
}
