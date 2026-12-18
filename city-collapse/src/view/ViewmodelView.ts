import * as THREE from 'three';
import type { ToolId } from '../data/tools';
import type { CitySim } from '../sim/CitySim';

const VM_CAPACITY = 18;

function easeOutCubic(t: number): number {
  const inv = 1 - Math.max(0, Math.min(1, t));
  return 1 - inv * inv * inv;
}

function expLerp(curr: number, target: number, rate: number, dt: number): number {
  const alpha = 1 - Math.exp(-rate * dt);
  return curr + (target - curr) * alpha;
}

/**
 * First-person low-poly Viewmodel rendered in a secondary scene with depthTest=true
 * and a strict hierarchical Matrix4 rig (rootMat -> handMat -> partLocalMat) so
 * hands, handles, barrels, and heads never drift or detach.
 */
export class ViewmodelView {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(62, 1, 0.05, 10);
  private readonly geo = new THREE.BoxGeometry(1, 1, 1);
  private readonly mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  private readonly mesh: THREE.InstancedMesh;

  // Preallocated scratch transforms (zero per-frame allocations)
  private readonly rootMat = new THREE.Matrix4();
  private readonly handMat = new THREE.Matrix4();
  private readonly localMat = new THREE.Matrix4();
  private readonly finalMat = new THREE.Matrix4();
  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpScale = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly tmpColor = new THREE.Color();

  private lastToolId: ToolId | '' = '';
  private equipAnim = 0;
  private swingAnim = 0;
  private recoilAnim = 0;
  private walkBob = 0;
  private nozzleHeat = 0;
  private smoothedCharge = 0;
  private smoothedFlame = 0;
  private jabSide = 1;
  private lastCooldown = 0;
  private count = 0;

  constructor() {
    const hemi = new THREE.HemisphereLight(0xfff8ee, 0x4c5d70, 1.08);
    const key = new THREE.DirectionalLight(0xfff3dc, 1.25);
    key.position.set(1.5, 2.5, 2.0);
    this.scene.add(hemi, key);

    this.mesh = new THREE.InstancedMesh(this.geo, this.mat, VM_CAPACITY);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.tmpColor.setHex(0xffffff);
    for (let i = 0; i < VM_CAPACITY; i += 1) {
      this.mesh.setColorAt(i, this.tmpColor);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.scene.add(this.mesh);
  }

  resize(width: number, height: number): void {
    this.camera.aspect = Math.max(0.1, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  triggerSwing(): void {
    this.swingAnim = 1.0;
    this.jabSide *= -1;
  }

  triggerRecoil(): void {
    this.recoilAnim = 1.0;
  }

  sync(sim: CitySim, dt: number, movingSpeed: number): void {
    const toolId = sim.player.toolId;
    if (toolId !== this.lastToolId) {
      this.lastToolId = toolId;
      this.equipAnim = 1.0;
      this.swingAnim = 0;
      this.recoilAnim = 0;
      this.smoothedCharge = 0;
      this.smoothedFlame = 0;
    }

    if (sim.player.cooldown > this.lastCooldown + 0.05) {
      if (
        toolId === 'rpg' ||
        toolId === 'missile_launcher' ||
        toolId === 'firecrackers' ||
        toolId === 'dynamite'
      ) {
        this.recoilAnim = 1.0;
      } else {
        this.swingAnim = 1.0;
        this.jabSide *= -1;
      }
    }
    this.lastCooldown = sim.player.cooldown;

    this.equipAnim = Math.max(0, this.equipAnim - dt * 4.8);
    this.swingAnim = Math.max(0, this.swingAnim - dt * 4.6);
    this.recoilAnim = Math.max(0, this.recoilAnim - dt * 5.2);

    const rawCharge = sim.player.getChargeNorm();
    this.smoothedCharge = expLerp(this.smoothedCharge, rawCharge, 16, dt);

    const streaming = sim.player.streamingFlame && toolId === 'flamethrower';
    this.smoothedFlame = expLerp(this.smoothedFlame, streaming ? 1 : 0, 14, dt);
    this.nozzleHeat = streaming
      ? Math.min(1, this.nozzleHeat + dt * 2.2)
      : Math.max(0, this.nozzleHeat - dt * 1.4);

    // Suppress walk bob while charging Sledgehammer for steady aim
    if (movingSpeed > 0.4 && sim.player.grounded && rawCharge <= 0.02) {
      this.walkBob += dt * 11;
    }

    const bobScale = 1 - this.smoothedCharge * 0.9;
    const bobX = Math.cos(this.walkBob * 0.5) * 0.014 * bobScale;
    const bobY = Math.abs(Math.sin(this.walkBob)) * -0.016 * bobScale;
    const equipDrop = this.equipAnim * this.equipAnim * -0.22;
    const recoilKick = easeOutCubic(this.recoilAnim) * 0.11;

    // 1. Build unified rootMat (walk bob + equip spring + recoil)
    this.setTransform(
      this.rootMat,
      bobX,
      bobY + equipDrop,
      recoilKick,
      this.recoilAnim * 0.12,
      0,
      0,
      1,
      1,
      1,
    );

    this.count = 0;
    const now = performance.now() * 0.025;

    if (toolId === 'fists') {
      const swingP = easeOutCubic(1 - this.swingAnim);
      const jabCurve = this.swingAnim > 0 ? Math.sin(swingP * Math.PI) : 0;
      const lFwd = this.jabSide > 0 ? jabCurve * 0.28 : 0;
      const rFwd = this.jabSide < 0 ? jabCurve * 0.28 : 0;

      // Left Fist (forearm + glove rigidly parented)
      this.setHandTransform(-0.26, -0.23, -0.42 - lFwd, 0.08 - lFwd * 0.35, 0.18, 0);
      this.emitPart(0, 0, 0.10, 0.10, 0.10, 0.18, 0xf2c29b);
      this.emitPart(0, 0, -0.04, 0.12, 0.12, 0.14, 0x2fae7a);

      // Right Fist
      this.setHandTransform(0.26, -0.23, -0.42 - rFwd, 0.08 - rFwd * 0.35, -0.18, 0);
      this.emitPart(0, 0, 0.10, 0.10, 0.10, 0.18, 0xf2c29b);
      this.emitPart(0, 0, -0.04, 0.12, 0.12, 0.14, 0x2fae7a);
    } else if (toolId === 'wooden_hammer' || toolId === 'ball_peen') {
      const swingP = this.swingAnim > 0 ? Math.sin(easeOutCubic(1 - this.swingAnim) * Math.PI) : 0;
      this.setHandTransform(
        0.30 - swingP * 0.16,
        -0.24 - swingP * 0.08,
        -0.46 - swingP * 0.12,
        -0.18 - swingP * 1.12,
        0.10,
        0.18 + swingP * 0.36,
      );
      // Hand gripping handle bottom
      this.emitPart(0, -0.04, 0, 0.09, 0.10, 0.09, 0xf2c29b);
      // Rigid handle + head in hand local space
      this.emitPart(0, 0.12, 0, 0.045, 0.36, 0.045, 0x8b5a2b);
      if (toolId === 'wooden_hammer') {
        this.emitPart(0, 0.30, -0.02, 0.16, 0.12, 0.22, 0xc99a63);
      } else {
        this.emitPart(0, 0.30, -0.02, 0.10, 0.09, 0.18, 0x475569);
      }
    } else if (toolId === 'sledgehammer') {
      const swingP = this.swingAnim > 0 ? Math.sin(easeOutCubic(1 - this.swingAnim) * Math.PI) : 0;
      const tremor =
        this.smoothedCharge > 0.2 ? Math.sin(now * 3.8) * 0.004 * this.smoothedCharge : 0;
      // Unified 2-hand rig: smoothly cocks diagonally back & up while charging, cleaves forward on release
      this.setHandTransform(
        0.24 + this.smoothedCharge * 0.10 - swingP * 0.22 + tremor,
        -0.24 + this.smoothedCharge * 0.14 - swingP * 0.12 + tremor,
        -0.48 + this.smoothedCharge * 0.12 - swingP * 0.18,
        -0.15 + this.smoothedCharge * 0.72 - swingP * 1.25,
        0.14 - this.smoothedCharge * 0.25,
        0.22 - this.smoothedCharge * 0.42 + swingP * 0.55,
      );
      // Rigid shaft + two hands locked onto shaft + heavy steel head
      this.emitPart(0, 0.14, 0, 0.052, 0.48, 0.052, 0x7c4d25);
      this.emitPart(0, -0.06, 0.01, 0.095, 0.09, 0.095, 0x2fae7a);
      this.emitPart(0, 0.12, 0.01, 0.095, 0.09, 0.095, 0xf2c29b);
      this.emitPart(0, 0.38, -0.02, 0.19, 0.14, 0.30, 0x334155);
      this.emitPart(0, 0.38, -0.02, 0.20, 0.05, 0.11, 0xffc83d);
    } else if (toolId === 'firecrackers') {
      this.setHandTransform(0.26, -0.22, -0.45, 0.18 + this.recoilAnim * 0.35, -0.1, 0.12);
      this.emitPart(0, -0.04, 0.02, 0.09, 0.09, 0.10, 0xf2c29b);
      for (let k = -1; k <= 1; k += 1) {
        this.emitPart(k * 0.032, 0.04, 0, 0.028, 0.16, 0.028, 0xd93829);
      }
      this.emitPart(0, 0.13, -0.01, 0.02, 0.04, 0.02, 0xffc83d);
    } else if (toolId === 'dynamite') {
      this.setHandTransform(0.27, -0.22, -0.46, 0.22 + this.recoilAnim * 0.4, -0.1, 0.14);
      this.emitPart(0, -0.04, 0.02, 0.09, 0.09, 0.10, 0xf2c29b);
      this.emitPart(0, 0.05, 0, 0.085, 0.22, 0.085, 0xd93829);
      this.emitPart(0, 0.05, 0, 0.09, 0.04, 0.09, 0x1e293b);
      const blink = Math.floor(now * 0.6) % 2 === 0 ? 0xffd447 : 0xff4500;
      this.emitPart(0, 0.17, -0.01, 0.03, 0.04, 0.03, blink);
    } else if (toolId === 'flamethrower') {
      const vib = this.smoothedFlame * Math.sin(now * 3.0) * 0.005;
      this.setHandTransform(
        0.27 + vib,
        -0.23 + vib,
        -0.48 + this.smoothedFlame * 0.04,
        this.smoothedFlame * 0.06,
        -0.06,
        0,
      );
      // Two hands + fuel tank + barrel + glowing heat tip + flickering pilot tip
      this.emitPart(-0.04, -0.06, 0.08, 0.085, 0.085, 0.10, 0x2fae7a);
      this.emitPart(0.02, -0.03, -0.12, 0.085, 0.085, 0.10, 0xf2c29b);
      this.emitPart(0, -0.01, 0.04, 0.13, 0.13, 0.34, 0x475569);
      this.emitPart(0.05, -0.04, 0.06, 0.08, 0.11, 0.20, 0xe07a2f);
      this.emitPart(0, 0.03, -0.22, 0.055, 0.055, 0.28, 0x334155);
      const tipColor =
        this.nozzleHeat > 0.5 ? 0xff7a3d : this.nozzleHeat > 0.15 ? 0xb45309 : 0x64748b;
      this.emitPart(0, 0.03, -0.38, 0.072, 0.072, 0.07, tipColor);
      const pilotScale = 0.022 + Math.sin(now * 2.2) * 0.008;
      this.emitPart(
        0,
        0.03,
        -0.44,
        pilotScale,
        pilotScale,
        0.055,
        streaming ? 0xffc83d : 0x38bdf8,
      );
    } else if (toolId === 'rpg') {
      this.setHandTransform(0.28, -0.18, -0.44, this.recoilAnim * 0.10, 0, 0);
      this.emitPart(0, -0.09, -0.05, 0.08, 0.09, 0.08, 0x2fae7a);
      this.emitPart(0, 0, 0, 0.12, 0.12, 0.62, 0x3f6212);
      this.emitPart(0, 0, -0.34, 0.15, 0.15, 0.12, 0xd93829);
    } else if (toolId === 'missile_launcher') {
      this.setHandTransform(0.30, -0.18, -0.44, this.recoilAnim * 0.10, 0, 0);
      this.emitPart(0, -0.11, -0.04, 0.08, 0.09, 0.08, 0x2fae7a);
      this.emitPart(0, 0, 0, 0.22, 0.20, 0.56, 0x334155);
      this.emitPart(-0.055, 0.05, -0.29, 0.065, 0.065, 0.05, 0xff7a3d);
      this.emitPart(0.055, 0.05, -0.29, 0.065, 0.065, 0.05, 0xff7a3d);
      this.emitPart(-0.055, -0.05, -0.29, 0.065, 0.065, 0.05, 0xff7a3d);
      this.emitPart(0.055, -0.05, -0.29, 0.065, 0.065, 0.05, 0xff7a3d);
    }

    this.mesh.count = this.count;
    if (this.count > 0) {
      this.mesh.instanceMatrix.needsUpdate = true;
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    }
  }

  private setTransform(
    out: THREE.Matrix4,
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number,
    sx: number,
    sy: number,
    sz: number,
  ): void {
    this.tmpPos.set(x, y, z);
    this.tmpEuler.set(rx, ry, rz);
    this.tmpQuat.setFromEuler(this.tmpEuler);
    this.tmpScale.set(sx, sy, sz);
    out.compose(this.tmpPos, this.tmpQuat, this.tmpScale);
  }

  private setHandTransform(x: number, y: number, z: number, rx: number, ry: number, rz: number): void {
    this.setTransform(this.localMat, x, y, z, rx, ry, rz, 1, 1, 1);
    this.handMat.multiplyMatrices(this.rootMat, this.localMat);
  }

  private emitPart(
    lx: number,
    ly: number,
    lz: number,
    sx: number,
    sy: number,
    sz: number,
    colorHex: number,
  ): void {
    if (this.count >= VM_CAPACITY) return;
    this.setTransform(this.localMat, lx, ly, lz, 0, 0, 0, sx, sy, sz);
    this.finalMat.multiplyMatrices(this.handMat, this.localMat);
    this.mesh.setMatrixAt(this.count, this.finalMat);
    this.tmpColor.setHex(colorHex);
    this.mesh.setColorAt(this.count, this.tmpColor);
    this.count += 1;
  }

  dispose(): void {
    this.geo.dispose();
    this.mat.dispose();
  }
}
