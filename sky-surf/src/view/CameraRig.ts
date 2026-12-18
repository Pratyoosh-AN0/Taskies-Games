import * as THREE from 'three';
import { EYE_OFFSET_Y, PHYSICS } from '../data/physics';
import type { TrailTheme } from '../data/trails';
import type { SurfSnapshot } from '../sim/SurfSim';

export type CameraMode = 'first-person' | 'third-person';

const CHASE_DISTANCE = 4.6;
const CHASE_HEIGHT = 1.65;

function computeAdaptiveVerticalFov(targetHfovDeg: number, aspect: number): number {
  const safeAspect = Math.max(0.35, aspect);
  const hRad = (targetHfovDeg * Math.PI) / 180;
  const vRad = 2 * Math.atan(Math.tan(hRad * 0.5) / safeAspect);
  const vDeg = (vRad * 180) / Math.PI;
  return Math.max(72, Math.min(118, vDeg));
}

export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  readonly playerMesh: THREE.Group;
  private readonly orbMat: THREE.MeshStandardMaterial;
  private readonly finMat: THREE.MeshStandardMaterial;

  private mode: CameraMode;
  private currentRoll = 0;
  private currentHfov = PHYSICS.targetHfovMin;
  private aspect = 16 / 9;
  private chasePos = new THREE.Vector3();
  private initialized = false;
  private trauma = 0;
  private traumaTime = 0;
  private reducedMotion = false;

  constructor(aspect: number, defaultMode: CameraMode = 'first-person') {
    this.aspect = Math.max(0.35, aspect);
    this.mode = defaultMode;
    const initialVfov = computeAdaptiveVerticalFov(PHYSICS.targetHfovMin, this.aspect);
    this.camera = new THREE.PerspectiveCamera(initialVfov, this.aspect, 0.1, 700);
    this.camera.rotation.order = 'YXZ';

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Stylized glowing glider/orb for 3rd-person mode
    this.playerMesh = new THREE.Group();
    const orbGeo = new THREE.SphereGeometry(0.45, 20, 16);
    this.orbMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.75,
      roughness: 0.25,
      metalness: 0.3,
    });
    const orb = new THREE.Mesh(orbGeo, this.orbMat);
    const finGeo = new THREE.BoxGeometry(1.15, 0.12, 0.48);
    this.finMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xdb2777,
      emissiveIntensity: 0.5,
      roughness: 0.3,
    });
    const fin = new THREE.Mesh(finGeo, this.finMat);
    fin.position.set(0, -0.05, 0.05);
    this.playerMesh.add(orb, fin);
    this.playerMesh.visible = this.mode === 'third-person';
  }

  setTrailTheme(theme: TrailTheme): void {
    this.orbMat.color.setHex(theme.orbColor);
    this.orbMat.emissive.setHex(theme.orbEmissive);
    this.finMat.color.setHex(theme.finColor);
    this.finMat.emissive.setHex(theme.finEmissive);
  }

  getMode(): CameraMode {
    return this.mode;
  }

  setMode(mode: CameraMode): void {
    this.mode = mode;
    this.playerMesh.visible = this.mode === 'third-person';
  }

  toggleMode(): CameraMode {
    this.setMode(this.mode === 'first-person' ? 'third-person' : 'first-person');
    return this.mode;
  }

  addTrauma(amount: number): void {
    if (this.reducedMotion) return;
    this.trauma = Math.min(1, this.trauma + amount);
  }

  applyOriginShift(dx: number, dy: number, dz: number): void {
    this.chasePos.x += dx;
    this.chasePos.y += dy;
    this.chasePos.z += dz;
  }

  resize(width: number, height: number): void {
    this.aspect = Math.max(0.35, width / Math.max(1, height));
    this.camera.aspect = this.aspect;
    this.camera.fov = computeAdaptiveVerticalFov(this.currentHfov, this.aspect);
    this.camera.updateProjectionMatrix();
  }

  update(snap: SurfSnapshot, alpha: number, dt: number, steer: number): void {
    const ix = snap.prevPos.x + (snap.pos.x - snap.prevPos.x) * alpha;
    const iy = snap.prevPos.y + (snap.pos.y - snap.prevPos.y) * alpha;
    const iz = snap.prevPos.z + (snap.pos.z - snap.prevPos.z) * alpha;

    // Aspect-adaptive speed-linked FOV
    const speedT = Math.max(
      0,
      Math.min(1, (snap.speedMs - PHYSICS.fovSpeedMin) / (PHYSICS.fovSpeedMax - PHYSICS.fovSpeedMin)),
    );
    const targetHfov =
      PHYSICS.targetHfovMin +
      (PHYSICS.targetHfovMax - PHYSICS.targetHfovMin) * speedT +
      snap.boostFlash * 4.0;
    this.currentHfov += (targetHfov - this.currentHfov) * Math.min(1, dt * 10);
    const nextVfov = computeAdaptiveVerticalFov(this.currentHfov, this.aspect);
    if (Math.abs(this.camera.fov - nextVfov) > 0.03) {
      this.camera.fov = nextVfov;
      this.camera.updateProjectionMatrix();
    }

    // Dynamic roll banking from ramp normal + steer carve
    const rightX = Math.cos(snap.yaw);
    const rightZ = -Math.sin(snap.yaw);
    let targetRollDeg = -steer * 6.5;
    if (snap.contactMode === 'surf') {
      const sideNormal = snap.surfNormal.x * rightX + snap.surfNormal.z * rightZ;
      targetRollDeg = sideNormal * PHYSICS.rollMaxDeg - steer * 4.0;
    }
    const clampedRollDeg = Math.max(-PHYSICS.rollMaxDeg, Math.min(PHYSICS.rollMaxDeg, targetRollDeg));
    const targetRoll = (clampedRollDeg * Math.PI) / 180;
    this.currentRoll += (targetRoll - this.currentRoll) * Math.min(1, dt * 12);

    // Trauma decay
    let shakeX = 0;
    let shakeY = 0;
    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - dt * 2.8);
      this.traumaTime += dt * 42;
      const mag = this.trauma * this.trauma * 0.08;
      shakeX = Math.sin(this.traumaTime * 1.3) * mag;
      shakeY = Math.cos(this.traumaTime * 1.7) * mag;
    }

    this.playerMesh.position.set(ix, iy, iz);
    this.playerMesh.rotation.set(0, snap.yaw, this.currentRoll * 0.8);

    const eyeX = ix + shakeX;
    const eyeY = iy + EYE_OFFSET_Y + shakeY;
    const eyeZ = iz;

    if (this.mode === 'first-person') {
      this.camera.position.set(eyeX, eyeY, eyeZ);
      this.camera.rotation.set(snap.pitch, snap.yaw, this.currentRoll);
      this.chasePos.set(eyeX, eyeY, eyeZ);
      this.initialized = true;
    } else {
      const backX = Math.sin(snap.yaw);
      const backZ = Math.cos(snap.yaw);
      const desiredX = eyeX + backX * CHASE_DISTANCE;
      const desiredY = eyeY + CHASE_HEIGHT - Math.sin(snap.pitch) * 1.4;
      const desiredZ = eyeZ + backZ * CHASE_DISTANCE;

      if (!this.initialized) {
        this.chasePos.set(desiredX, desiredY, desiredZ);
        this.initialized = true;
      } else {
        const follow = Math.min(1, dt * 16);
        this.chasePos.x += (desiredX - this.chasePos.x) * follow;
        this.chasePos.y += (desiredY - this.chasePos.y) * follow;
        this.chasePos.z += (desiredZ - this.chasePos.z) * follow;
      }

      this.camera.position.copy(this.chasePos);
      this.camera.lookAt(eyeX - backX * 4, eyeY + 0.35, eyeZ - backZ * 4);
      this.camera.rotation.z += this.currentRoll * 0.65;
    }
  }
}
