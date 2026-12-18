import * as THREE from 'three';
import { disposeObject3D } from '@shell/three';
import { LOT_BOUNDS } from '../data/buildings';
import { MATERIALS } from '../data/materials';
import { COLLAPSE, PALETTE, SOLVER } from '../data/physics';
import type { CitySim } from '../sim/CitySim';

const MAX_STATIC_INSTANCES = 10_000;

export class CityView {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;

  private readonly unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly cellMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  private readonly staticMesh: THREE.InstancedMesh;
  private readonly chunkMeshes: THREE.InstancedMesh[] = [];
  private readonly debrisMesh: THREE.InstancedMesh;
  private readonly rocketMesh: THREE.Mesh;
  private readonly flashMesh: THREE.Mesh;

  // O(1) swap-remove / append bookkeeping for static instances
  private staticCount = 0;
  private readonly cellToSlot: Int32Array[] = [];
  private readonly slotToBuilding = new Uint8Array(MAX_STATIC_INSTANCES);
  private readonly slotToCell = new Int32Array(MAX_STATIC_INSTANCES);

  private readonly dummy = new THREE.Object3D();
  private readonly tmpMatrix = new THREE.Matrix4();
  private readonly tmpColor = new THREE.Color();
  private flashTimer = 0;
  private shakeTimer = 0;
  private shakeAmp = 0;

  constructor(isMobile = false) {
    this.scene.background = new THREE.Color(PALETTE.skyHex);

    this.camera = new THREE.PerspectiveCamera(70, 1, 0.1, 220);

    // Lighting: desktop 1024 sun shadow map; mobile no shadow map
    const hemi = new THREE.HemisphereLight(0xffffff, 0x5c6d78, 0.9);
    const sun = new THREE.DirectionalLight(0xfff8eb, 1.15);
    sun.position.set(28, 52, 24);
    if (!isMobile) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.near = 5;
      sun.shadow.camera.far = 140;
      sun.shadow.camera.left = -36;
      sun.shadow.camera.right = 36;
      sun.shadow.camera.top = 42;
      sun.shadow.camera.bottom = -20;
    }
    this.scene.add(hemi, sun);

    // Ground plane
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(LOT_BOUNDS.size, LOT_BOUNDS.size),
      new THREE.MeshLambertMaterial({ color: PALETTE.groundHex }),
    );
    ground.rotation.x = -Math.PI * 0.5;
    ground.receiveShadow = !isMobile;
    this.scene.add(ground);

    // 1. Static city InstancedMesh (exposed cells only)
    this.staticMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, MAX_STATIC_INSTANCES);
    this.staticMesh.frustumCulled = false;
    this.staticMesh.castShadow = !isMobile;
    this.staticMesh.receiveShadow = !isMobile;
    this.initInstanceColors(this.staticMesh, MAX_STATIC_INSTANCES);
    this.scene.add(this.staticMesh);

    // 2. Pooled per-chunk InstancedMeshes (write local cells ONCE on detach, then transform mesh)
    for (let i = 0; i < SOLVER.chunkPoolCapacity; i += 1) {
      const mesh = new THREE.InstancedMesh(
        this.unitBoxGeo,
        this.cellMat,
        SOLVER.maxCellsPerBuilding,
      );
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.castShadow = !isMobile;
      this.initInstanceColors(mesh, SOLVER.maxCellsPerBuilding);
      this.chunkMeshes.push(mesh);
      this.scene.add(mesh);
    }

    // 3. Debris ring-buffer InstancedMesh
    const debrisCap = isMobile ? COLLAPSE.debrisCapMobile : COLLAPSE.debrisCapDesktop;
    this.debrisMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, debrisCap);
    this.debrisMesh.count = 0;
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.debrisMesh, debrisCap);
    this.scene.add(this.debrisMesh);

    // 4. Prototype RPG rocket & explosion flash
    this.rocketMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.22, 0.7),
      new THREE.MeshBasicMaterial({ color: PALETTE.rocketHex }),
    );
    this.rocketMesh.visible = false;
    this.scene.add(this.rocketMesh);

    this.flashMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 12, 10),
      new THREE.MeshBasicMaterial({
        color: PALETTE.rocketHex,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      }),
    );
    this.flashMesh.visible = false;
    this.scene.add(this.flashMesh);
  }

  private initInstanceColors(mesh: THREE.InstancedMesh, capacity: number): void {
    this.tmpColor.setHex(0xffffff);
    for (let i = 0; i < capacity; i += 1) {
      mesh.setColorAt(i, this.tmpColor);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }

  rebuildStaticCity(sim: CitySim): void {
    this.staticCount = 0;
    this.cellToSlot.length = 0;

    for (let b = 0; b < sim.buildings.length; b += 1) {
      const g = sim.buildings[b];
      const map = new Int32Array(g.totalCells);
      map.fill(-1);
      this.cellToSlot.push(map);

      for (let y = 0; y < g.ny; y += 1) {
        for (let z = 0; z < g.nz; z += 1) {
          for (let x = 0; x < g.nx; x += 1) {
            const idx = g.cellIndex(x, y, z);
            if (g.exposed[idx] === 0) continue;
            const mat = g.material[idx];
            if (mat === 0) continue;
            this.appendStaticCell(b, idx, g.ox + x + 0.5, g.oy + y + 0.5, g.oz + z + 0.5, MATERIALS[mat].colorHex);
          }
        }
      }
      g.clearRenderDeltas();
    }

    this.staticMesh.count = this.staticCount;
    this.staticMesh.instanceMatrix.needsUpdate = true;
    if (this.staticMesh.instanceColor) {
      this.staticMesh.instanceColor.needsUpdate = true;
    }

    for (const cm of this.chunkMeshes) {
      cm.visible = false;
      cm.count = 0;
    }
    this.debrisMesh.count = 0;
    this.rocketMesh.visible = false;
    this.flashMesh.visible = false;
    this.flashTimer = 0;
    this.shakeTimer = 0;
  }

  private appendStaticCell(
    buildingIndex: number,
    cellIdx: number,
    wx: number,
    wy: number,
    wz: number,
    colorHex: number,
  ): void {
    if (this.staticCount >= MAX_STATIC_INSTANCES) return;
    const slot = this.staticCount;
    this.staticCount += 1;
    this.cellToSlot[buildingIndex][cellIdx] = slot;
    this.slotToBuilding[slot] = buildingIndex;
    this.slotToCell[slot] = cellIdx;

    this.dummy.position.set(wx, wy, wz);
    this.dummy.rotation.set(0, 0, 0);
    this.dummy.scale.set(0.98, 0.98, 0.98);
    this.dummy.updateMatrix();
    this.staticMesh.setMatrixAt(slot, this.dummy.matrix);
    this.tmpColor.setHex(colorHex);
    this.staticMesh.setColorAt(slot, this.tmpColor);
  }

  private swapRemoveStaticCell(buildingIndex: number, cellIdx: number): void {
    const map = this.cellToSlot[buildingIndex];
    const slot = map[cellIdx];
    if (slot < 0) return;

    const lastSlot = this.staticCount - 1;
    if (slot !== lastSlot) {
      this.staticMesh.getMatrixAt(lastSlot, this.tmpMatrix);
      this.staticMesh.setMatrixAt(slot, this.tmpMatrix);
      this.staticMesh.getColorAt(lastSlot, this.tmpColor);
      this.staticMesh.setColorAt(slot, this.tmpColor);

      const movedB = this.slotToBuilding[lastSlot];
      const movedC = this.slotToCell[lastSlot];
      this.slotToBuilding[slot] = movedB;
      this.slotToCell[slot] = movedC;
      this.cellToSlot[movedB][movedC] = slot;
    }

    map[cellIdx] = -1;
    this.staticCount -= 1;
  }

  triggerFlash(x: number, y: number, z: number, radius: number): void {
    this.flashMesh.position.set(x, y, z);
    this.flashMesh.scale.setScalar(radius * 0.95);
    this.flashMesh.visible = true;
    this.flashTimer = 0.18;
  }

  triggerCameraShake(amp: number, durationSec: number): void {
    this.shakeAmp = Math.max(this.shakeAmp, amp);
    this.shakeTimer = Math.max(this.shakeTimer, durationSec);
  }

  getStaticInstanceCount(): number {
    return this.staticCount;
  }

  resize(width: number, height: number): void {
    this.camera.aspect = Math.max(0.25, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  sync(sim: CitySim, dt: number): void {
    // 1. Apply incremental static cell deltas (O(1) swap-remove & append)
    let staticDirty = false;
    for (let b = 0; b < sim.buildings.length; b += 1) {
      const g = sim.buildings[b];
      if (g.removedCount > 0) {
        staticDirty = true;
        for (let i = 0; i < g.removedCount; i += 1) {
          this.swapRemoveStaticCell(b, g.removedIndices[i]);
        }
      }
      if (g.addedExposedCount > 0) {
        staticDirty = true;
        for (let i = 0; i < g.addedExposedCount; i += 1) {
          const idx = g.addedExposedIndices[i];
          if (g.exposed[idx] === 0 || g.material[idx] === 0) continue;
          if (this.cellToSlot[b][idx] >= 0) continue;
          const y = Math.floor(idx / g.strideY);
          const rem = idx - y * g.strideY;
          const z = Math.floor(rem / g.nx);
          const x = rem - z * g.nx;
          this.appendStaticCell(
            b,
            idx,
            g.ox + x + 0.5,
            g.oy + y + 0.5,
            g.oz + z + 0.5,
            MATERIALS[g.material[idx]].colorHex,
          );
        }
      }
      g.clearRenderDeltas();
    }

    if (staticDirty) {
      this.staticMesh.count = this.staticCount;
      this.staticMesh.instanceMatrix.needsUpdate = true;
      if (this.staticMesh.instanceColor) {
        this.staticMesh.instanceColor.needsUpdate = true;
      }
    }

    // 2. Sync pooled per-chunk InstancedMeshes (write cells ONCE on detach or chip/shatter)
    for (let i = 0; i < sim.collapse.chunks.length; i += 1) {
      const slot = sim.collapse.chunks[i];
      const mesh = this.chunkMeshes[i];
      if (!slot.active || slot.exposedCount <= 0) {
        mesh.visible = false;
        mesh.count = 0;
        continue;
      }

      if (slot.needsMeshUpload) {
        slot.needsMeshUpload = false;
        mesh.count = slot.exposedCount;
        for (let c = 0; c < slot.exposedCount; c += 1) {
          this.dummy.position.set(
            slot.localX[c] + 0.5,
            slot.localY[c] + 0.5,
            slot.localZ[c] + 0.5,
          );
          this.dummy.rotation.set(0, 0, 0);
          this.dummy.scale.set(0.98, 0.98, 0.98);
          this.dummy.updateMatrix();
          mesh.setMatrixAt(c, this.dummy.matrix);
          this.tmpColor.setHex(MATERIALS[slot.matId[c]].colorHex);
          mesh.setColorAt(c, this.tmpColor);
        }
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) {
          mesh.instanceColor.needsUpdate = true;
        }
      }

      mesh.visible = true;
      mesh.position.set(slot.posX, slot.posY, slot.posZ);
      mesh.quaternion.set(slot.quatX, slot.quatY, slot.quatZ, slot.quatW);
    }

    // 3. Sync debris ring buffer
    let dCount = 0;
    for (let i = 0; i < sim.collapse.debris.length; i += 1) {
      const d = sim.collapse.debris[i];
      if (!d.active) continue;
      this.dummy.position.set(d.x, d.y, d.z);
      this.dummy.rotation.set(d.rx, d.ry, d.rz);
      this.dummy.scale.setScalar(d.scale);
      this.dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(dCount, this.dummy.matrix);
      this.tmpColor.setHex(d.colorHex);
      this.debrisMesh.setColorAt(dCount, this.tmpColor);
      dCount += 1;
    }
    this.debrisMesh.count = dCount;
    if (dCount > 0) {
      this.debrisMesh.instanceMatrix.needsUpdate = true;
      if (this.debrisMesh.instanceColor) {
        this.debrisMesh.instanceColor.needsUpdate = true;
      }
    }

    // 4. Sync rocket & flash
    const r = sim.player.rocket;
    this.rocketMesh.visible = r.active;
    if (r.active) {
      this.rocketMesh.position.set(r.x, r.y, r.z);
      this.rocketMesh.lookAt(r.x + r.vx, r.y + r.vy, r.z + r.vz);
    }

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      if (this.flashTimer === 0) {
        this.flashMesh.visible = false;
      }
    }

    // 5. Sync camera to player pose + trauma shake
    let sx = 0;
    let sy = 0;
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const t = performance.now() * 0.05;
      sx = Math.sin(t * 1.9) * this.shakeAmp;
      sy = Math.cos(t * 2.5) * this.shakeAmp * 0.7;
      if (this.shakeTimer === 0) this.shakeAmp = 0;
    }

    this.camera.position.set(sim.player.x + sx, sim.player.eyeY + sy, sim.player.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = sim.player.yaw;
    this.camera.rotation.x = sim.player.pitch;
  }

  dispose(): void {
    disposeObject3D(this.scene);
  }
}
