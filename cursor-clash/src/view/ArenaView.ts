import * as THREE from 'three';
import { disposeObject3D } from '@shell/three';
import {
  ARENA_RADIUS,
  CURSOR_COUNT,
  ORB_MAX_SPEED,
  ORB_RADIUS,
  ORB_START_SPEED,
  PARRY_RADIUS,
} from '../data/arena.ts';
import type { ArenaSim, SimEvent } from '../sim/ArenaSim.ts';
import { VfxPool } from './VfxPool.ts';

const TRAIL_POINTS = 28;
const ELEVATION_RAD = THREE.MathUtils.degToRad(56);

interface GridTile {
  x: number;
  z: number;
  energy: number;
}

export class ArenaView {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly vfx: VfxPool;

  private readonly gridMesh: THREE.InstancedMesh;
  private readonly gridTiles: GridTile[] = [];
  private readonly cursorMesh: THREE.InstancedMesh;
  private readonly shieldMesh: THREE.InstancedMesh;
  private readonly playerBeacon: THREE.Mesh;
  private readonly orbMesh: THREE.Mesh;
  private readonly orbMat: THREE.MeshBasicMaterial;
  private readonly tetherMesh: THREE.Mesh;
  private readonly tetherMat: THREE.MeshBasicMaterial;

  private readonly trailMesh: THREE.Mesh;
  private readonly trailPosAttr: THREE.BufferAttribute;
  private readonly trailMat: THREE.MeshBasicMaterial;
  private readonly trailHistoryX = new Float32Array(TRAIL_POINTS);
  private readonly trailHistoryZ = new Float32Array(TRAIL_POINTS);
  private trailCount = 0;

  private readonly dummy = new THREE.Object3D();
  private readonly tmpColor = new THREE.Color();
  private readonly baseTileColor = new THREE.Color(0x111a33);
  private readonly hotTileColor = new THREE.Color(0x00f0ff);

  private shakeTrauma = 0;
  private clashZoom = 1.0;
  private reducedMotion = false;
  private aspect = 16 / 9;

  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x070a14);

    this.camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.5, 220);
    this.updateCameraFraming(1280, 720);

    if (typeof window !== 'undefined' && window.matchMedia) {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    this.scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(12, 28, 16);
    this.scene.add(dirLight);

    // 1. Arena obsidian floor disc
    const floorGeo = new THREE.CircleGeometry(ARENA_RADIUS, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b1020,
      roughness: 0.78,
      metalness: 0.25,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -0.02;
    this.scene.add(floorMesh);

    // 2. Outer neon rim
    const rimGeo = new THREE.TorusGeometry(ARENA_RADIUS, 0.16, 12, 72);
    rimGeo.rotateX(Math.PI / 2);
    const rimMat = new THREE.MeshBasicMaterial({ color: 0x1ee3ff });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.y = 0.06;
    this.scene.add(rimMesh);

    // 3. Reactive Neon Floor Grid (single InstancedMesh)
    const spacing = 1.65;
    for (let gx = -7; gx <= 7; gx++) {
      for (let gz = -7; gz <= 7; gz++) {
        const wx = gx * spacing;
        const wz = gz * spacing;
        if (Math.hypot(wx, wz) <= ARENA_RADIUS - 0.9) {
          this.gridTiles.push({ x: wx, z: wz, energy: 0 });
        }
      }
    }
    const tileGeo = new THREE.BoxGeometry(1.36, 0.04, 1.36);
    const tileMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.gridMesh = new THREE.InstancedMesh(tileGeo, tileMat, this.gridTiles.length);
    this.gridMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    for (let i = 0; i < this.gridTiles.length; i++) {
      const t = this.gridTiles[i];
      this.dummy.position.set(t.x, 0.0, t.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(1, 1, 1);
      this.dummy.updateMatrix();
      this.gridMesh.setMatrixAt(i, this.dummy.matrix);
      this.gridMesh.setColorAt(i, this.baseTileColor);
    }
    this.gridMesh.instanceMatrix.needsUpdate = true;
    if (this.gridMesh.instanceColor) {
      this.gridMesh.instanceColor.needsUpdate = true;
    }
    this.scene.add(this.gridMesh);

    // 4. 3D Cursor Arrowheads (InstancedMesh)
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 0.65);
    arrowShape.lineTo(-0.46, -0.45);
    arrowShape.lineTo(0, -0.2);
    arrowShape.lineTo(0.46, -0.45);
    arrowShape.closePath();

    const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    arrowGeo.center();
    arrowGeo.rotateX(Math.PI / 2);

    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.55,
      emissive: 0x111122,
    });
    this.cursorMesh = new THREE.InstancedMesh(arrowGeo, arrowMat, CURSOR_COUNT);
    this.cursorMesh.frustumCulled = false;
    this.scene.add(this.cursorMesh);

    // 5. Player beacon ring
    const beaconGeo = new THREE.RingGeometry(0.72, 0.92, 32);
    beaconGeo.rotateX(-Math.PI / 2);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    this.playerBeacon = new THREE.Mesh(beaconGeo, beaconMat);
    this.playerBeacon.position.y = 0.05;
    this.scene.add(this.playerBeacon);

    // 6. Parry / Lock-on Shield Rings (InstancedMesh)
    const shieldGeo = new THREE.RingGeometry(PARRY_RADIUS * 0.88, PARRY_RADIUS, 36);
    shieldGeo.rotateX(-Math.PI / 2);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    this.shieldMesh = new THREE.InstancedMesh(shieldGeo, shieldMat, CURSOR_COUNT);
    this.shieldMesh.frustumCulled = false;
    this.scene.add(this.shieldMesh);

    // 7. Plasma Orb
    const orbGeo = new THREE.SphereGeometry(ORB_RADIUS, 20, 20);
    this.orbMat = new THREE.MeshBasicMaterial({ color: 0xff3b5c });
    this.orbMesh = new THREE.Mesh(orbGeo, this.orbMat);
    this.orbMesh.position.set(0, 0.48, 0);
    this.scene.add(this.orbMesh);

    // 8. Orb Ribbon Trail
    const trailGeo = new THREE.BufferGeometry();
    const trailPositions = new Float32Array(TRAIL_POINTS * 2 * 3);
    const trailIndices: number[] = [];
    for (let i = 0; i < TRAIL_POINTS - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      trailIndices.push(a, b, c, b, d, c);
    }
    this.trailPosAttr = new THREE.BufferAttribute(trailPositions, 3);
    this.trailPosAttr.setUsage(THREE.DynamicDrawUsage);
    trailGeo.setAttribute('position', this.trailPosAttr);
    trailGeo.setIndex(trailIndices);
    this.trailMat = new THREE.MeshBasicMaterial({
      color: 0xff4d6d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    this.trailMesh = new THREE.Mesh(trailGeo, this.trailMat);
    this.trailMesh.frustumCulled = false;
    this.scene.add(this.trailMesh);

    // 9. Red Lock-On Laser Tether
    const tetherGeo = new THREE.PlaneGeometry(0.14, 1.0);
    tetherGeo.rotateX(-Math.PI / 2);
    this.tetherMat = new THREE.MeshBasicMaterial({
      color: 0xff2244,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    this.tetherMesh = new THREE.Mesh(tetherGeo, this.tetherMat);
    this.tetherMesh.frustumCulled = false;
    this.scene.add(this.tetherMesh);

    // 10. Pooled VFX
    this.vfx = new VfxPool();
    this.scene.add(this.vfx.manager.group);
  }

  public updateCameraFraming(width: number, height: number): void {
    this.aspect = Math.max(0.25, width / Math.max(1, height));
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
  }

  public addTrauma(amount: number): void {
    if (this.reducedMotion) return;
    this.shakeTrauma = Math.min(1.0, this.shakeTrauma + amount);
  }

  public resetTrail(): void {
    this.trailCount = 0;
    this.vfx.clear();
  }

  public handleSimEvents(events: readonly SimEvent[]): void {
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      if (ev.type === 'parry') {
        this.vfx.spawnShockwave(ev.x, ev.z, ev.perfect ? 0xffe066 : 0x00f0ff, 0.9, 3.4, 0.25);
        this.addTrauma(ev.perfect ? 0.32 : 0.16);
      } else if (ev.type === 'clashTick') {
        this.vfx.spawnShockwave(ev.x, ev.z, 0xff44cc, 1.0, 4.4, 0.32);
        this.addTrauma(0.35);
      } else if (ev.type === 'eliminated') {
        this.vfx.spawnShatter(ev.x, ev.z, ev.color, 20);
        this.vfx.spawnShockwave(ev.x, ev.z, ev.color, 0.6, 5.2, 0.42);
        this.addTrauma(0.55);
      } else if (ev.type === 'dash') {
        this.vfx.spawnDashBurst(ev.fromX, ev.fromZ, ev.toX, ev.toZ, 0x00f0ff);
      } else if (ev.type === 'whiff') {
        this.vfx.spawnShockwave(ev.x, ev.z, 0xff3344, 1.1, 0.6, 0.22);
      }
    }
  }

  public sync(sim: ArenaSim, rawDt: number): void {
    // 1. Update cursors & shields
    let playerAlive = false;
    for (let i = 0; i < sim.cursors.length; i++) {
      const c = sim.cursors[i];
      if (!c.alive) {
        this.dummy.position.set(0, -50, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.cursorMesh.setMatrixAt(i, this.dummy.matrix);
        this.shieldMesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }

      if (c.isPlayer) {
        playerAlive = true;
        this.playerBeacon.position.set(c.x, 0.06, c.z);
      }

      this.dummy.position.set(c.x, 0.36, c.z);
      this.dummy.rotation.set(0, c.yaw, 0);
      const dashStretch = c.dashBurstTimer > 0 ? 1.25 : 1.0;
      this.dummy.scale.set(1.0, 1.0, dashStretch);
      this.dummy.updateMatrix();
      this.cursorMesh.setMatrixAt(i, this.dummy.matrix);
      this.tmpColor.setHex(c.color);
      this.cursorMesh.setColorAt(i, this.tmpColor);

      // Shield ring: bright cyan/gold on active parry, dim red on whiff lockout, subtle lock-on ring if targeted
      const isTargeted = sim.orbTargetId === c.id && sim.phase === 'active';
      if (c.parryActiveTimer > 0) {
        this.dummy.position.set(c.x, 0.14, c.z);
        this.dummy.rotation.set(0, 0, 0);
        const pulse = 1.05 + Math.sin(sim.simTime * 40) * 0.05;
        this.dummy.scale.set(pulse, 1, pulse);
        this.dummy.updateMatrix();
        this.shieldMesh.setMatrixAt(i, this.dummy.matrix);
        this.tmpColor.setHex(0x66ffff);
        this.shieldMesh.setColorAt(i, this.tmpColor);
      } else if (c.parryLockoutTimer > 0) {
        this.dummy.position.set(c.x, 0.1, c.z);
        this.dummy.rotation.set(0, 0, 0);
        this.dummy.scale.set(0.68, 1, 0.68);
        this.dummy.updateMatrix();
        this.shieldMesh.setMatrixAt(i, this.dummy.matrix);
        this.tmpColor.setHex(0xff2a44);
        this.shieldMesh.setColorAt(i, this.tmpColor);
      } else if (isTargeted) {
        this.dummy.position.set(c.x, 0.09, c.z);
        this.dummy.rotation.set(0, 0, 0);
        const lockScale = 0.85 + Math.sin(sim.simTime * 18) * 0.06;
        this.dummy.scale.set(lockScale, 1, lockScale);
        this.dummy.updateMatrix();
        this.shieldMesh.setMatrixAt(i, this.dummy.matrix);
        this.tmpColor.setHex(0xff3355);
        this.shieldMesh.setColorAt(i, this.tmpColor);
      } else {
        this.dummy.position.set(0, -50, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.shieldMesh.setMatrixAt(i, this.dummy.matrix);
      }
    }

    this.playerBeacon.visible = playerAlive;
    this.cursorMesh.instanceMatrix.needsUpdate = true;
    if (this.cursorMesh.instanceColor) this.cursorMesh.instanceColor.needsUpdate = true;
    this.shieldMesh.instanceMatrix.needsUpdate = true;
    if (this.shieldMesh.instanceColor) this.shieldMesh.instanceColor.needsUpdate = true;

    // 2. Orb & speed color ramp
    const speedNorm = THREE.MathUtils.clamp(
      (sim.orbSpeed - ORB_START_SPEED) / (ORB_MAX_SPEED - ORB_START_SPEED),
      0,
      1,
    );
    const orbVisible = sim.phase === 'active' && sim.orbRelaunchTimer <= 0;
    this.orbMesh.visible = orbVisible;
    this.orbMesh.position.set(sim.orbX, 0.48, sim.orbZ);
    this.orbMat.color.setHSL(0.96 - speedNorm * 0.14, 1.0, 0.56 + speedNorm * 0.16);
    this.trailMat.color.copy(this.orbMat.color);

    // 3. Orb trail
    if (orbVisible) {
      for (let i = TRAIL_POINTS - 1; i > 0; i--) {
        this.trailHistoryX[i] = this.trailHistoryX[i - 1];
        this.trailHistoryZ[i] = this.trailHistoryZ[i - 1];
      }
      this.trailHistoryX[0] = sim.orbX;
      this.trailHistoryZ[0] = sim.orbZ;
      this.trailCount = Math.min(TRAIL_POINTS, this.trailCount + 1);
    } else {
      this.trailCount = 0;
    }

    this.trailMesh.visible = this.trailCount >= 2;
    if (this.trailMesh.visible) {
      const arr = this.trailPosAttr.array as Float32Array;
      for (let i = 0; i < TRAIL_POINTS; i++) {
        const idx = Math.min(i, this.trailCount - 1);
        const cx = this.trailHistoryX[idx];
        const cz = this.trailHistoryZ[idx];
        const nextIdx = Math.min(idx + 1, this.trailCount - 1);
        const prevIdx = Math.max(0, idx - 1);
        let dx = this.trailHistoryX[prevIdx] - this.trailHistoryX[nextIdx];
        let dz = this.trailHistoryZ[prevIdx] - this.trailHistoryZ[nextIdx];
        const len = Math.hypot(dx, dz) || 1;
        dx /= len;
        dz /= len;
        const perpX = -dz;
        const perpZ = dx;
        const w = (1 - i / TRAIL_POINTS) * (0.28 + speedNorm * 0.22);

        const base = i * 6;
        arr[base] = cx + perpX * w;
        arr[base + 1] = 0.42;
        arr[base + 2] = cz + perpZ * w;

        arr[base + 3] = cx - perpX * w;
        arr[base + 4] = 0.42;
        arr[base + 5] = cz - perpZ * w;
      }
      this.trailPosAttr.needsUpdate = true;
    }

    // 4. Red Lock-On Tether
    const target = sim.cursors[sim.orbTargetId];
    if (orbVisible && target && target.alive) {
      const dx = target.x - sim.orbX;
      const dz = target.z - sim.orbZ;
      const dist = Math.hypot(dx, dz);
      this.tetherMesh.visible = dist > 0.2;
      if (this.tetherMesh.visible) {
        this.tetherMesh.position.set(
          (sim.orbX + target.x) * 0.5,
          0.18,
          (sim.orbZ + target.z) * 0.5,
        );
        this.tetherMesh.rotation.y = Math.atan2(dx, dz);
        this.tetherMesh.scale.set(1, 1, dist);
        this.tetherMat.opacity = 0.45 + 0.35 * Math.sin(sim.simTime * 24);
      }
    } else {
      this.tetherMesh.visible = false;
    }

    // 5. Reactive Neon Floor Grid
    for (let i = 0; i < this.gridTiles.length; i++) {
      const tile = this.gridTiles[i];
      if (orbVisible) {
        const d = Math.hypot(tile.x - sim.orbX, tile.z - sim.orbZ);
        if (d < 2.8) {
          tile.energy = Math.max(tile.energy, 1 - d / 2.8);
        }
      }
      tile.energy = Math.max(0, tile.energy - rawDt * 2.4);
      this.tmpColor.copy(this.baseTileColor).lerp(this.hotTileColor, tile.energy * 0.85);
      this.gridMesh.setColorAt(i, this.tmpColor);
    }
    if (this.gridMesh.instanceColor) {
      this.gridMesh.instanceColor.needsUpdate = true;
    }

    // 6. VFX Pool
    this.vfx.update(rawDt);

    // 7. Adaptive Camera + Clash Zoom + Micro-Shake
    const desiredZoom = sim.clashCount >= 2 && sim.clashActiveTimer > 0 ? 0.86 : 1.0;
    this.clashZoom += (desiredZoom - this.clashZoom) * Math.min(1, rawDt * 8.0);

    const halfV = THREE.MathUtils.degToRad(this.camera.fov * 0.5);
    const tanV = Math.tan(halfV);
    const fitR = ARENA_RADIUS + 1.4;
    const distV = fitR / tanV;
    const distH = fitR / (tanV * this.aspect);
    const baseDist = Math.max(distV, distH) * this.clashZoom;

    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeTrauma > 0) {
      const mag = this.shakeTrauma * this.shakeTrauma * 0.55;
      shakeX = Math.sin(sim.simTime * 57.3) * mag;
      shakeY = Math.cos(sim.simTime * 43.1) * mag;
      this.shakeTrauma = Math.max(0, this.shakeTrauma - rawDt * 2.8);
    }

    const camY = Math.sin(ELEVATION_RAD) * baseDist;
    const camZ = Math.cos(ELEVATION_RAD) * baseDist;
    this.camera.position.set(shakeX, camY + shakeY, camZ);
    this.camera.lookAt(0, 0, 0);
  }

  public dispose(): void {
    this.vfx.dispose();
    disposeObject3D(this.scene);
  }
}
