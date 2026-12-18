import * as THREE from 'three';
import { disposeObject3D } from '@shell/three';
import { LOT_BOUNDS } from '../data/buildings';
import { CELL_BUDGET, CITY_GRID } from '../data/city';
import { FIRE } from '../data/fire';
import { MATERIALS } from '../data/materials';
import { COLLAPSE, PALETTE, SOLVER } from '../data/physics';
import { MAX_PROPS } from '../data/props';
import type { CitySim } from '../sim/CitySim';

export class CityView {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly isMobile: boolean;

  private readonly maxStaticInstances: number;
  private readonly unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly cellMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  private readonly staticMesh: THREE.InstancedMesh;
  private readonly chunkMeshes: THREE.InstancedMesh[] = [];
  private readonly propsMesh: THREE.InstancedMesh;
  private readonly debrisMesh: THREE.InstancedMesh;
  private readonly projectilesMesh: THREE.InstancedMesh;
  private readonly fireMesh: THREE.InstancedMesh;
  private readonly flashMesh: THREE.Mesh;

  // Preallocated O(1) swap-remove / append bookkeeping across all 16 lot slots (zero rebuild allocs)
  private staticCount = 0;
  private readonly cellToSlot: Int32Array[] = [];
  private readonly slotToBuilding: Uint8Array;
  private readonly slotToCell: Int32Array;

  private readonly dummy = new THREE.Object3D();
  private readonly tmpMatrix = new THREE.Matrix4();
  private readonly tmpColor = new THREE.Color();
  private flashTimer = 0;
  private shakeTimer = 0;
  private shakeAmp = 0;

  constructor(isMobile = false) {
    this.isMobile = isMobile;
    this.maxStaticInstances = isMobile ? CELL_BUDGET.mobile : CELL_BUDGET.desktop;
    this.slotToBuilding = new Uint8Array(this.maxStaticInstances);
    this.slotToCell = new Int32Array(this.maxStaticInstances);
    for (let b = 0; b < CITY_GRID.maxLots; b += 1) {
      const map = new Int32Array(SOLVER.maxCellsPerBuilding);
      map.fill(-1);
      this.cellToSlot.push(map);
    }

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
      sun.shadow.camera.far = 160;
      sun.shadow.camera.left = -45;
      sun.shadow.camera.right = 45;
      sun.shadow.camera.top = 45;
      sun.shadow.camera.bottom = -45;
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
    this.staticMesh = new THREE.InstancedMesh(
      this.unitBoxGeo,
      this.cellMat,
      this.maxStaticInstances,
    );
    this.staticMesh.frustumCulled = false;
    this.staticMesh.castShadow = !isMobile;
    this.staticMesh.receiveShadow = !isMobile;
    this.initInstanceColors(this.staticMesh, this.maxStaticInstances);
    this.scene.add(this.staticMesh);

    // 2. Pooled per-chunk InstancedMeshes (only first 4 cast shadows on desktop to stay <= 35 draw calls)
    for (let i = 0; i < SOLVER.chunkPoolCapacity; i += 1) {
      const mesh = new THREE.InstancedMesh(
        this.unitBoxGeo,
        this.cellMat,
        SOLVER.maxCellsPerBuilding,
      );
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.castShadow = !isMobile && i < 4;
      this.initInstanceColors(mesh, SOLVER.maxCellsPerBuilding);
      this.chunkMeshes.push(mesh);
      this.scene.add(mesh);
    }

    // 3. Street & plaza props InstancedMesh (cars use 2 boxes: body + cabin)
    const propCap = MAX_PROPS * 2;
    this.propsMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, propCap);
    this.propsMesh.count = 0;
    this.propsMesh.frustumCulled = false;
    this.propsMesh.castShadow = !isMobile;
    this.initInstanceColors(this.propsMesh, propCap);
    this.scene.add(this.propsMesh);

    // 4. Debris ring-buffer InstancedMesh
    const debrisCap = isMobile ? COLLAPSE.debrisCapMobile : COLLAPSE.debrisCapDesktop;
    this.debrisMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, debrisCap);
    this.debrisMesh.count = 0;
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.debrisMesh, debrisCap);
    this.scene.add(this.debrisMesh);

    // 4b. Pooled throwables, clink sparks & 16 rocket/missile slots InstancedMesh (1 draw call)
    this.projectilesMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, 72);
    this.projectilesMesh.count = 0;
    this.projectilesMesh.frustumCulled = false;
    this.projectilesMesh.castShadow = false;
    this.projectilesMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.projectilesMesh, 72);
    this.scene.add(this.projectilesMesh);

    // 4c. Pooled fire & flame stream InstancedMesh (400 burning cells + 48 stream puffs = 448, 1 draw call)
    const fireCap = FIRE.maxBurningCells + FIRE.maxFlamePuffs;
    this.fireMesh = new THREE.InstancedMesh(
      this.unitBoxGeo,
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      fireCap,
    );
    this.fireMesh.count = 0;
    this.fireMesh.frustumCulled = false;
    this.fireMesh.castShadow = false;
    this.fireMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.fireMesh, fireCap);
    this.scene.add(this.fireMesh);

    // 5. Explosion flash sphere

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
    this.fireMesh.count = 0;
    this.projectilesMesh.count = 0;

    for (let b = 0; b < sim.activeBuildingCount; b += 1) {
      const g = sim.buildings[b];
      const map = this.cellToSlot[b];
      map.fill(-1, 0, g.totalCells);

      for (let y = 0; y < g.ny; y += 1) {
        for (let z = 0; z < g.nz; z += 1) {
          for (let x = 0; x < g.nx; x += 1) {
            const idx = g.cellIndex(x, y, z);
            if (g.exposed[idx] === 0) continue;
            const mat = g.material[idx];
            if (mat === 0) continue;
            this.appendStaticCell(
              b,
              idx,
              g.ox + x + 0.5,
              g.oy + y + 0.5,
              g.oz + z + 0.5,
              MATERIALS[mat].colorHex,
            );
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
    if (this.staticCount > 0) {
      this.staticMesh.computeBoundingSphere();
    }

    for (const cm of this.chunkMeshes) {
      cm.visible = false;
      cm.count = 0;
    }
    this.debrisMesh.count = 0;
    this.flashMesh.visible = false;
    this.flashTimer = 0;
    this.shakeTimer = 0;
    this.syncProps(sim);
  }

  private appendStaticCell(
    buildingIndex: number,
    cellIdx: number,
    wx: number,
    wy: number,
    wz: number,
    colorHex: number,
  ): void {
    if (this.staticCount >= this.maxStaticInstances) return;
    const slot = this.staticCount;
    this.staticCount += 1;
    this.cellToSlot[buildingIndex][cellIdx] = slot;
    this.slotToBuilding[slot] = buildingIndex;
    this.slotToCell[slot] = cellIdx;

    // Fast direct write into instanceMatrix (axis-aligned 0.98 scale + translation)
    const arr = this.staticMesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    arr[o] = 0.98; arr[o + 1] = 0; arr[o + 2] = 0; arr[o + 3] = 0;
    arr[o + 4] = 0; arr[o + 5] = 0.98; arr[o + 6] = 0; arr[o + 7] = 0;
    arr[o + 8] = 0; arr[o + 9] = 0; arr[o + 10] = 0.98; arr[o + 11] = 0;
    arr[o + 12] = wx; arr[o + 13] = wy; arr[o + 14] = wz; arr[o + 15] = 1;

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
    for (let b = 0; b < sim.activeBuildingCount; b += 1) {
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

    // 2. Sync pooled per-chunk InstancedMeshes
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

    // 3. Sync props
    this.syncProps(sim);

    // 4. Sync debris ring buffer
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

    // 4b. Sync throwables, clink sparks & 16 rocket/missile slots
    let tCount = 0;
    for (let i = 0; i < sim.throwables.items.length && tCount < 72; i += 1) {
      const item = sim.throwables.items[i];
      if (!item.active) continue;
      this.dummy.position.set(item.x, item.y, item.z);
      this.dummy.rotation.set(0, 0, 0);
      if (item.kind === 'dynamite') {
        this.dummy.scale.set(0.24, 0.24, 0.42);
        const blink = item.fuseTimer <= 0.45 && Math.floor(item.fuseTimer * 16) % 2 === 0;
        this.tmpColor.setHex(blink ? 0xffd447 : 0xd93829);
      } else {
        this.dummy.scale.setScalar(0.16);
        this.tmpColor.setHex(0xff7a3d);
      }
      this.dummy.updateMatrix();
      this.projectilesMesh.setMatrixAt(tCount, this.dummy.matrix);
      this.projectilesMesh.setColorAt(tCount, this.tmpColor);
      tCount += 1;
    }
    for (let i = 0; i < sim.throwables.sparks.length && tCount < 72; i += 1) {
      const sp = sim.throwables.sparks[i];
      if (!sp.active) continue;
      this.dummy.position.set(sp.x, sp.y, sp.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(0.11);
      this.dummy.updateMatrix();
      this.projectilesMesh.setMatrixAt(tCount, this.dummy.matrix);
      this.tmpColor.setHex(0xffdf4d);
      this.projectilesMesh.setColorAt(tCount, this.tmpColor);
      tCount += 1;
    }
    for (let i = 0; i < sim.player.rockets.length && tCount < 72; i += 1) {
      const r = sim.player.rockets[i];
      if (!r.active) continue;
      this.dummy.position.set(r.x, r.y, r.z);
      this.dummy.lookAt(r.x + r.vx, r.y + r.vy, r.z + r.vz);
      this.dummy.scale.set(0.22, 0.22, 0.7);
      this.dummy.updateMatrix();
      this.projectilesMesh.setMatrixAt(tCount, this.dummy.matrix);
      this.tmpColor.setHex(PALETTE.rocketHex);
      this.projectilesMesh.setColorAt(tCount, this.tmpColor);
      tCount += 1;
    }
    this.projectilesMesh.count = tCount;
    if (tCount > 0) {
      this.projectilesMesh.instanceMatrix.needsUpdate = true;
      if (this.projectilesMesh.instanceColor) {
        this.projectilesMesh.instanceColor.needsUpdate = true;
      }
    }

    // 4c. Sync burning cells & flamethrower stream puffs
    const nowPhase = performance.now() * 0.012;
    let fCount = 0;
    const fire = sim.fire;
    for (let i = 0; i < fire.activeBurningCount; i += 1) {
      const pulse = 0.85 + Math.sin(nowPhase + i * 1.7) * 0.22;
      this.dummy.position.set(fire.burnWx[i], fire.burnWy[i] + 0.15, fire.burnWz[i]);
      this.dummy.rotation.set(0, (i % 5) * 0.4, 0);
      this.dummy.scale.set(0.75 * pulse, 1.15 * pulse, 0.75 * pulse);
      this.dummy.updateMatrix();
      this.fireMesh.setMatrixAt(fCount, this.dummy.matrix);
      this.tmpColor.setHex(i % 2 === 0 ? 0xff7a3d : 0xffc83d);
      this.fireMesh.setColorAt(fCount, this.tmpColor);
      fCount += 1;
    }
    for (let i = 0; i < FIRE.maxFlamePuffs; i += 1) {
      if (fire.puffTtl[i] <= 0) continue;
      this.dummy.position.set(fire.puffX[i], fire.puffY[i], fire.puffZ[i]);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(fire.puffScale[i]);
      this.dummy.updateMatrix();
      this.fireMesh.setMatrixAt(fCount, this.dummy.matrix);
      this.tmpColor.setHex(i % 2 === 0 ? 0xffaa33 : 0xff5a26);
      this.fireMesh.setColorAt(fCount, this.tmpColor);
      fCount += 1;
    }
    this.fireMesh.count = fCount;
    if (fCount > 0) {
      this.fireMesh.instanceMatrix.needsUpdate = true;
      if (this.fireMesh.instanceColor) {
        this.fireMesh.instanceColor.needsUpdate = true;
      }
    }

    // 5. Sync explosion flash

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      if (this.flashTimer === 0) {
        this.flashMesh.visible = false;
      }
    }

    // 6. Sync camera to player pose + trauma shake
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

  private syncProps(sim: CitySim): void {
    let pCount = 0;
    for (let i = 0; i < sim.props.activeCount; i += 1) {
      const p = sim.props.props[i];
      if (!p.active) continue;
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.rx, p.rotY, p.rz);
      this.dummy.scale.set(p.sx, p.sy, p.sz);
      this.dummy.updateMatrix();
      this.propsMesh.setMatrixAt(pCount, this.dummy.matrix);
      this.tmpColor.setHex(p.colorHex);
      this.propsMesh.setColorAt(pCount, this.tmpColor);
      pCount += 1;

      if (p.isCar) {
        this.dummy.position.set(p.x, p.y + p.sy * 0.75, p.z);
        this.dummy.rotation.set(p.rx, p.rotY, p.rz);
        this.dummy.scale.set(p.sx * 0.85, p.sy * 0.72, p.sz * 0.52);
        this.dummy.updateMatrix();
        this.propsMesh.setMatrixAt(pCount, this.dummy.matrix);
        this.tmpColor.setHex(p.accentHex);
        this.propsMesh.setColorAt(pCount, this.tmpColor);
        pCount += 1;
      }
    }
    this.propsMesh.count = pCount;
    if (pCount > 0) {
      this.propsMesh.instanceMatrix.needsUpdate = true;
      if (this.propsMesh.instanceColor) {
        this.propsMesh.instanceColor.needsUpdate = true;
      }
    }
  }

  dispose(): void {
    disposeObject3D(this.scene);
  }
}
