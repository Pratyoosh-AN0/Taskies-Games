import * as THREE from 'three';
import type { HoleDef } from '../data/holes';
import { sampleSurface } from '../sim/terrain';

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
  private readonly scratch = new THREE.Vector3();
  private readonly points = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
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

  /**
   * Pulls the camera back just far enough to keep every point inside the safe part of the screen
   * (below the HUD, above the hint). Closed form, so it costs nothing per frame.
   */
  private frame(points: readonly THREE.Vector3[], yaw: number, pitch: number, minDist: number, maxDist: number, course?: HoleDef): void {
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const back = this.baseOffset.set(Math.sin(yaw) * cp, sp, Math.cos(yaw) * cp);
    const tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) * 0.5);
    const tanH = tanV * this.camera.aspect;
    let dist = minDist;
    for (const p of points) {
      const v = this.scratch.copy(p).sub(this.desiredTarget);
      const side = v.x * Math.cos(yaw) - v.z * Math.sin(yaw);
      const up = -v.x * Math.sin(yaw) * sp + v.y * cp - v.z * Math.cos(yaw) * sp;
      const toward = v.dot(back);
      dist = Math.max(dist, Math.abs(side) / (tanH * 0.86) + toward, Math.abs(up) / (tanV * (up > 0 ? 0.66 : this.camera.aspect < 1 ? 0.8 : 0.72)) + toward);
    }
    if (course) {
      // Show the way round as well: walls often lead off to one side of the ball-cup line.
      // Capped, so an upright phone never shrinks the ball to a dot to fit a wide course.
      let all = dist;
      for (let i = 0; i < 4; i++) {
        const v = this.scratch.set(i & 1 ? course.halfWidth : -course.halfWidth, 0.6, i & 2 ? course.halfDepth : -course.halfDepth).sub(this.desiredTarget);
        const side = v.x * Math.cos(yaw) - v.z * Math.sin(yaw);
        const up = -v.x * Math.sin(yaw) * sp + v.y * cp - v.z * Math.cos(yaw) * sp;
        const toward = v.dot(back);
        all = Math.max(all, Math.abs(side) / (tanH * 0.98) + toward, Math.abs(up) / (tanV * 0.98) + toward);
      }
      dist = Math.min(all, dist * (this.camera.aspect < 1 ? 1.3 : 1.7));
    }
    this.desiredPos.copy(this.desiredTarget).addScaledVector(back, Math.min(maxDist, dist));
  }

  private computeFollowDesired(bx: number, by: number, bz: number, hole: HoleDef): void {
    // Ball and cup are always both on screen: you should never putt at something you cannot see.
    const cupY = sampleSurface(hole, hole.cup.x, hole.cup.z).y;
    this.desiredTarget.set((bx + hole.cup.x) * 0.5, (by + cupY) * 0.5, (bz + hole.cup.z) * 0.5);
    // Lean towards the middle of the course, so detours to one side stay in view
    const rx = Math.cos(this.yawOffset), rz = -Math.sin(this.yawOffset);
    const off = -(this.desiredTarget.x * rx + this.desiredTarget.z * rz) * 0.5;
    this.desiredTarget.x += rx * off;
    this.desiredTarget.z += rz * off;
    this.points[0].set(bx, by, bz);
    this.points[1].set(hole.cup.x, cupY + 1.1, hole.cup.z);
    const px = Math.cos(this.yawOffset) * 1.7, pz = -Math.sin(this.yawOffset) * 1.7;
    const qx = Math.sin(this.yawOffset) * 0.9, qz = Math.cos(this.yawOffset) * 0.9;
    this.points[2].set(bx + px + qx, by, bz + pz + qz);
    this.points[3].set(bx - px + qx, by, bz - pz + qz);
    // An upright phone needs more room: the course is wider than the screen
    this.frame(this.points, this.yawOffset, 0.83, 8.2, this.camera.aspect < 1 ? 36 : 24, hole);
  }

  private computeOverviewDesired(hole: HoleDef): void {
    this.desiredTarget.set(0, 0.4, 0);
    const portrait = this.camera.aspect < 1;
    const x = hole.halfWidth + 0.4, z = hole.halfDepth + 0.4;
    this.points[0].set(-x, 1, -z);
    this.points[1].set(x, 1, -z);
    this.points[2].set(x, 0, z);
    this.points[3].set(-x, 0, z);
    this.frame(this.points, portrait ? Math.PI / 2 : 0, 1.05, 8, 34);
  }

  update(dt: number, bx: number, by: number, bz: number, hole: HoleDef, ballSpeed = 0): void {
    if (this.introTimer > 0) {
      this.introTimer = Math.max(0, this.introTimer - dt);
      const t = 1 - this.introTimer / INTRO_DURATION;
      const smooth = t * t * (3 - 2 * t);
      this.desiredTarget.lerpVectors(this.introStartTarget, this.introEndTarget, smooth);
      this.baseOffset.set(0, 8.6, 9.6);
      this.baseOffset.applyAxisAngle(this.upAxis, this.yawOffset);
      this.desiredPos.copy(this.desiredTarget).add(this.baseOffset);
    } else if (this.mode === 'overview') {
      this.computeOverviewDesired(hole);
    } else {
      this.computeFollowDesired(bx, by, bz, hole);
    }

    // Keeps up with a fast ball, then settles gently once it slows
    const rate = this.introTimer > 0 ? 7.5 : 4.2 + Math.min(1, ballSpeed / 9) * 5;
    const alpha = 1 - Math.exp(-rate * dt);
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
