import * as THREE from 'three';
import { ENEMIES, ENEMY_IDS } from '../data/enemies';
import type { EnemySim } from '../sim/EnemySim';
import { HEALTH_HEX, healthColor, healthFrac } from '../sim/health';

export class HealthBarView {
  readonly group = new THREE.Group();
  visibleCount = 0;

  private readonly capacity: number;
  private readonly bgMesh: THREE.InstancedMesh;
  private readonly fgMesh: THREE.InstancedMesh;
  private readonly dummy = new THREE.Object3D();
  private readonly zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly rightVec = new THREE.Vector3();
  private readonly tmpColor = new THREE.Color();

  constructor() {
    let total = 0;
    for (const id of ENEMY_IDS) {
      total += ENEMIES[id].poolSize;
    }
    this.capacity = total;

    const bgGeo = new THREE.PlaneGeometry(1, 1);
    const bgMat = new THREE.MeshBasicMaterial({
      color: 0x2b2d42,
      depthTest: false,
      depthWrite: false,
    });
    this.bgMesh = new THREE.InstancedMesh(bgGeo, bgMat, this.capacity);
    this.bgMesh.frustumCulled = false;
    this.bgMesh.renderOrder = 10;

    const fgGeo = new THREE.PlaneGeometry(1, 1);
    fgGeo.translate(0.5, 0, 0);
    const fgMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      depthTest: false,
      depthWrite: false,
    });
    this.fgMesh = new THREE.InstancedMesh(fgGeo, fgMat, this.capacity);
    this.fgMesh.frustumCulled = false;
    this.fgMesh.renderOrder = 11;

    const initColor = new THREE.Color(HEALTH_HEX.green);
    for (let i = 0; i < this.capacity; i += 1) {
      this.bgMesh.setMatrixAt(i, this.zeroMatrix);
      this.fgMesh.setMatrixAt(i, this.zeroMatrix);
      this.fgMesh.setColorAt(i, initColor);
    }
    this.bgMesh.instanceMatrix.needsUpdate = true;
    this.fgMesh.instanceMatrix.needsUpdate = true;
    if (this.fgMesh.instanceColor) this.fgMesh.instanceColor.needsUpdate = true;

    this.group.add(this.bgMesh, this.fgMesh);
  }

  sync(enemies: EnemySim, camera: THREE.Camera): void {
    this.rightVec.set(1, 0, 0).applyQuaternion(camera.quaternion);
    let idx = 0;
    let visible = 0;

    for (const id of ENEMY_IDS) {
      const pool = enemies.pools[id];
      for (let i = 0; i < pool.length; i += 1) {
        const rec = pool[i];
        const frac = rec.active ? healthFrac(rec.hp, rec.maxHp) : 1;
        if (!rec.active || frac >= 1) {
          this.bgMesh.setMatrixAt(idx, this.zeroMatrix);
          this.fgMesh.setMatrixAt(idx, this.zeroMatrix);
          idx += 1;
          continue;
        }

        visible += 1;
        const barW = rec.isBoss ? 0.96 : 0.56;
        const barH = rec.isBoss ? 0.12 : 0.085;
        const yOff = rec.isBoss ? 1.34 : rec.type === 'plane' ? 0.42 : 0.62;

        this.dummy.position.set(rec.x, rec.y + yOff, rec.z);
        this.dummy.quaternion.copy(camera.quaternion);
        this.dummy.scale.set(barW, barH, 1);
        this.dummy.updateMatrix();
        this.bgMesh.setMatrixAt(idx, this.dummy.matrix);

        const padW = barW * 0.92;
        this.dummy.position.set(
          rec.x - this.rightVec.x * (padW * 0.5),
          rec.y + yOff - this.rightVec.y * (padW * 0.5),
          rec.z - this.rightVec.z * (padW * 0.5),
        );
        this.dummy.quaternion.copy(camera.quaternion);
        this.dummy.scale.set(Math.max(0.01, padW * frac), barH * 0.65, 1);
        this.dummy.updateMatrix();
        this.fgMesh.setMatrixAt(idx, this.dummy.matrix);

        this.tmpColor.setHex(HEALTH_HEX[healthColor(frac)]);
        this.fgMesh.setColorAt(idx, this.tmpColor);

        idx += 1;
      }
    }

    this.visibleCount = visible;
    this.bgMesh.instanceMatrix.needsUpdate = true;
    this.fgMesh.instanceMatrix.needsUpdate = true;
    if (this.fgMesh.instanceColor) this.fgMesh.instanceColor.needsUpdate = true;
  }
}
