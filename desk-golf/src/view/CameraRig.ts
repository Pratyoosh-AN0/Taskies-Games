import * as THREE from 'three';
import type { HoleDef } from '../data/holes';

export type CameraMode = 'follow' | 'overview';

const INTRO_DURATION = 0.75;

/**
 * Elevated ~44-degree 3D perspective camera rig for Desk Golf.
 *
 * Supports smooth follow along multi-tier holes, a full-course Overview mode,
 * a skippable cup -> tee intro pan, optional yaw orbit, and camera-aligned XZ
 * ground basis vectors for intuitive slingshot aiming.
 */
export class CameraRig {
  mode: CameraMode = 'follow';
  private yawOffset = 0;
  private introTimer = 0;
  private introStartTarget = new THREE.Vector3();
  private introEndTarget = new THREE.Vector3();
  private readonly currentPos = new THREE.Vector3(0, 9.5, 11.5);
  private readonly currentTarget = new THREE.Vector3(0, 0.5, 0);
  private readonly desiredPos = new THREE.Vector3();
  private readonly desiredTarget = new THREE.Vector3();
  private readonly baseOffset = new THREE.Vector3();
  private readonly upAxis = new THREE.Vector3(0, 1, 0);
  private trauma = 0;
  private shakeTime = 0;

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly reducedMotion: boolean,
  ) {}

  addTrauma(amount: number): void {
    if (this.reducedMotion || amount <= 0) return;
    this.trauma = Math.min(1, this.trauma + amount);
  }

  clearShake(): void {
    this.trauma = 0;
  }

  onHoleLoaded(hole: HoleDef, immediate = false): void {
    this.yawOffset = 0;
    const dx = hole.cup.x - hole.tee.x;
    const dz = hole.cup.z - hole.tee.z;
    const len = Math.hypot(dx, dz) || 1;
    // Align default yaw behind tee looking toward cup
    this.yawOffset = Math.atan2(-dx / len, -dz / len);

    if (immediate || this.reducedMotion) {
      this.introTimer = 0;
      this.snapToFollow(hole.tee.x, 1.6, hole.tee.z, hole);
    } else {
      this.introStartTarget.set(hole.cup.x, 0.2, hole.cup.z);
      this.introEndTarget.set(hole.tee.x, 1.2, hole.tee.z);
      this.introTimer = INTRO_DURATION;
    }
  }

  skipIntro(): void {
    this.introTimer = 0;
  }

  toggleMode(): CameraMode {
    this.mode = this.mode === 'follow' ? 'overview' : 'follow';
    return this.mode;
  }

  applyOrbit(deltaPx: number): void {
    this.yawOffset -= deltaPx * 0.0055;
  }

  snapToFollow(bx: number, by: number, bz: number, hole: HoleDef): void {
    this.computeFollowDesired(bx, by, bz, hole);
    this.currentPos.copy(this.desiredPos);
    this.currentTarget.copy(this.desiredTarget);
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentTarget);
  }

  private computeFollowDesired(bx: number, by: number, bz: number, hole: HoleDef): void {
    const leadX = (hole.cup.x - bx) * 0.18;
    const leadZ = (hole.cup.z - bz) * 0.18;
    this.desiredTarget.set(bx + leadX, by + 0.15, bz + leadZ);

    const distBack = this.camera.aspect < 1 ? 10.5 : 8.8;
    const heightUp = this.camera.aspect < 1 ? 9.2 : 7.8;
    this.baseOffset.set(0, heightUp, distBack);
    this.baseOffset.applyAxisAngle(this.upAxis, this.yawOffset);
    this.desiredPos.copy(this.desiredTarget).add(this.baseOffset);
  }

  private computeOverviewDesired(): void {
    this.desiredTarget.set(0, 0.4, 0);
    const dist = this.camera.aspect < 1.3 ? 13.5 : 11.5;
    const height = this.camera.aspect < 1.3 ? 13.2 : 11.2;
    this.baseOffset.set(0, height, dist);
    this.baseOffset.applyAxisAngle(this.upAxis, this.yawOffset * 0.25);
    this.desiredPos.copy(this.desiredTarget).add(this.baseOffset);
  }

  update(dt: number, bx: number, by: number, bz: number, hole: HoleDef): void {
    if (this.introTimer > 0) {
      this.introTimer = Math.max(0, this.introTimer - dt);
      const t = 1 - this.introTimer / INTRO_DURATION;
      const smooth = t * t * (3 - 2 * t);
      this.desiredTarget.lerpVectors(this.introStartTarget, this.introEndTarget, smooth);
      this.baseOffset.set(0, 8.6, 9.6);
      this.baseOffset.applyAxisAngle(this.upAxis, this.yawOffset);
      this.desiredPos.copy(this.desiredTarget).add(this.baseOffset);
    } else if (this.mode === 'overview') {
      this.computeOverviewDesired();
    } else {
      this.computeFollowDesired(bx, by, bz, hole);
    }

    const alpha = 1 - Math.exp(-7.5 * dt);
    this.currentPos.lerp(this.desiredPos, alpha);
    this.currentTarget.lerp(this.desiredTarget, alpha);
    this.camera.position.copy(this.currentPos);

    if (this.trauma > 0 && !this.reducedMotion) {
      this.trauma = Math.max(0, this.trauma - dt * 2.8);
      this.shakeTime += dt * 42;
      const shake = this.trauma * this.trauma * 0.16;
      const ox = Math.sin(this.shakeTime * 1.13) * shake;
      const oy = Math.cos(this.shakeTime * 1.47) * shake * 0.65;
      const oz = Math.sin(this.shakeTime * 0.89 + 1.3) * shake;
      this.camera.position.x += ox;
      this.camera.position.y += oy;
      this.camera.position.z += oz;
    }

    this.camera.lookAt(this.currentTarget);
  }

  getGroundBasis(): { fwdX: number; fwdZ: number; rightX: number; rightZ: number } {
    const dx = this.currentTarget.x - this.currentPos.x;
    const dz = this.currentTarget.z - this.currentPos.z;
    const len = Math.hypot(dx, dz) || 1;
    const fwdX = dx / len;
    const fwdZ = dz / len;
    // Right vector in XZ plane: fwd × up(0,1,0) = (-fwdZ, fwdX) -> wait: (fwdX,0,fwdZ) x (0,1,0) = (-fwdZ, 0, fwdX)
    const rightX = -fwdZ;
    const rightZ = fwdX;
    return { fwdX, fwdZ, rightX, rightZ };
  }
}
