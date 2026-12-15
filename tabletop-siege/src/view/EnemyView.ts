import * as THREE from 'three';
import { ENEMIES, ENEMY_IDS, type EnemyId } from '../data/enemies';
import type { EnemySim } from '../sim/EnemySim';
import { createEnemyGeometryMap, MARBLE_CENTER_Y, MARBLE_RADIUS } from './enemyGeometries';

const TOTAL_SLOTS = ENEMY_IDS.reduce((acc, id) => acc + ENEMIES[id].poolSize, 0);

export class EnemyView {
  readonly group = new THREE.Group();
  private readonly meshes: Record<EnemyId, THREE.InstancedMesh>;
  private readonly hitFlashTimers = new Float32Array(TOTAL_SLOTS);
  private readonly dummy = new THREE.Object3D();
  private readonly zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly whiteColor = new THREE.Color(0xffffff);
  private readonly flashColor = new THREE.Color(1.9, 1.9, 1.9);
  private readonly burnColor = new THREE.Color(0xff9e64);
  private readonly chillColor = new THREE.Color(0x9be8ff);

  constructor() {
    const geos = createEnemyGeometryMap();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.48,
      metalness: 0.14,
    });
    const meshes = {} as Record<EnemyId, THREE.InstancedMesh>;

    for (const id of ENEMY_IDS) {
      const cap = ENEMIES[id].poolSize;
      const mesh = new THREE.InstancedMesh(geos[id], mat, cap);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      for (let i = 0; i < cap; i += 1) {
        mesh.setMatrixAt(i, this.zeroMatrix);
        mesh.setColorAt(i, this.whiteColor);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      meshes[id] = mesh;
      this.group.add(mesh);
    }

    this.meshes = meshes;
  }

  triggerHit(allIndex: number): void {
    if (allIndex >= 0 && allIndex < this.hitFlashTimers.length) {
      this.hitFlashTimers[allIndex] = 0.085;
    }
  }

  reset(): void {
    this.hitFlashTimers.fill(0);
  }

  sync(
    enemies: EnemySim,
    dt = 0,
    elapsed = 0,
    reducedMotion = false,
    mobileLite = false,
  ): void {
    if (dt > 0) {
      for (let i = 0; i < this.hitFlashTimers.length; i += 1) {
        if (this.hitFlashTimers[i] > 0) {
          this.hitFlashTimers[i] = Math.max(0, this.hitFlashTimers[i] - dt);
        }
      }
    }

    for (const id of ENEMY_IDS) {
      const pool = enemies.pools[id];
      const mesh = this.meshes[id];
      let writeIdx = 0;
      for (let i = 0; i < pool.length; i += 1) {
        const rec = pool[i];
        if (!rec.active) continue;

        let dy = id === 'marble' ? MARBLE_CENTER_Y : 0;
        let rx = 0;
        let rz = 0;
        let sx = 1;
        let sy = 1;
        let sz = 1;

        if (!reducedMotion && rec.stunTimer <= 0) {
          const phase = elapsed * (rec.slowTimer > 0 ? 5 : 8) + rec.uid * 0.7;
          if (id === 'marble') {
            rx = rec.dist / MARBLE_RADIUS;
          } else if (id === 'boss' && rec.bossHopRemaining > 0) {
            const hopPhase = (rec.bossHopRemaining / 0.9) * Math.PI;
            dy = Math.sin(hopPhase) * 0.22;
            sy = 1.06;
            sx = 0.95;
            sz = 0.95;
          } else if (!mobileLite) {
            if (id === 'mouse') {
              dy = Math.abs(Math.sin(phase)) * 0.035;
              rz = Math.sin(phase) * 0.09;
            } else if (id === 'robot') {
              dy = Math.abs(Math.sin(phase * 0.55)) * 0.03;
              rz = Math.sin(phase * 0.55) * 0.07;
            } else if (id === 'plane' || id === 'boss_blimp') {
              dy = Math.sin(phase * 0.45) * 0.045;
              rz = Math.sin(phase * 0.4) * 0.1;
            } else if (id === 'boss' || id === 'boss_golem') {
              dy = Math.abs(Math.sin(phase * 0.42)) * 0.035;
              rz = Math.sin(phase * 0.42) * 0.05;
            }
          }
        }

        this.dummy.position.set(rec.x, rec.y + dy, rec.z);
        this.dummy.rotation.set(rx, rec.yaw, rz, 'YXZ');
        this.dummy.scale.set(sx, sy, sz);
        this.dummy.updateMatrix();
        mesh.setMatrixAt(writeIdx, this.dummy.matrix);

        // Single tint priority: hitFlash > burn > chilled/brittle > white
        const flashing = !reducedMotion && this.hitFlashTimers[rec.allIndex] > 0;
        const tint = flashing
          ? this.flashColor
          : rec.burnTimer > 0
            ? this.burnColor
            : rec.brittleTimer > 0 || rec.slowTimer > 0 || rec.stunTimer > 0
              ? this.chillColor
              : this.whiteColor;
        mesh.setColorAt(writeIdx, tint);
        writeIdx += 1;
      }

      if (writeIdx === 0 && mesh.count === 0) {
        continue;
      }
      mesh.count = writeIdx;
      if (writeIdx > 0) {
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
    }
  }
}
