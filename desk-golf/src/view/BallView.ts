import * as THREE from 'three';
import { BlobShadow } from '@shell/three';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import { WORLD } from '../data/world';

export interface AimVisual {
  active: boolean;
  inDeadZone: boolean;
  dirX: number;
  dirZ: number;
  pullFraction: number;
  /** Chips get a landing ring on the last dot. */
  landing?: boolean;
  dots?: readonly { x: number; y: number; z: number }[];
}

const MAX_AIM_DOTS = 18;
const MAX_TRAIL_BEADS = 20;
const TRAIL_SPEED_THRESHOLD = 6.5;
const TRAIL_LIFETIME = 0.36;

function createDimpleBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#c8c8c8';
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#606060';
  for (let y = 8; y < 64; y += 12) {
    const offset = ((y / 12) | 0) % 2 === 0 ? 0 : 6;
    for (let x = 6 + offset; x < 64; x += 12) {
      ctx.beginPath();
      ctx.arc(x, y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Dimpled 3D golf ball, BlobShadow, ghost sphere, and Miniclip 1st-bounce aim preview.
 */
export class BallView {
  readonly group = new THREE.Group();
  private readonly ballRoot = new THREE.Group();
  private readonly squashPivot = new THREE.Group();
  private readonly ball: THREE.Mesh;
  private readonly dimpleTex: THREE.CanvasTexture;
  private readonly ghostBall: THREE.Mesh;
  private readonly shadow: BlobShadow;
  private readonly aimArrow: THREE.ArrowHelper;
  private readonly powerRing: THREE.Mesh;
  private readonly landingRing: THREE.Mesh;
  private readonly ringMaterial: THREE.MeshBasicMaterial;
  private readonly dotMesh: THREE.InstancedMesh;
  private readonly dotMat: THREE.MeshBasicMaterial;
  private readonly trailMesh: THREE.InstancedMesh;
  private readonly trailMat: THREE.MeshBasicMaterial;
  private readonly trailPositions = new Float32Array(MAX_TRAIL_BEADS * 3);
  private readonly trailAges = new Float32Array(MAX_TRAIL_BEADS);
  private trailCursor = 0;
  private trailEmitAccum = 0;
  private prevBallX: number = WORLD.tee.x;
  private prevBallZ: number = WORLD.tee.z;
  private hasPrevBall = false;
  private squashTimer = 0;
  private squashIntensity = 0;
  private squashAngle = 0;
  private readonly reducedMotion: boolean;
  private readonly rollAxis = new THREE.Vector3();
  private readonly aimColor = new THREE.Color();
  private readonly green = new THREE.Color('#2fae7a');
  private readonly yellow = new THREE.Color('#ffc83d');
  private readonly red = new THREE.Color('#e5484d');
  private readonly cancelGray = new THREE.Color('#cfd8d3');
  private readonly dir = new THREE.Vector3();
  private readonly dotMat4 = new THREE.Matrix4();
  private readonly dotPos = new THREE.Vector3();
  private readonly dotQuat = new THREE.Quaternion();
  private readonly dotScale = new THREE.Vector3(1, 1, 1);

  constructor(dimpleBump?: THREE.CanvasTexture, reducedMotion = false) {
    this.reducedMotion = reducedMotion;
    this.dimpleTex = dimpleBump ?? createDimpleBumpTexture();
    this.ball = new THREE.Mesh(
      new THREE.SphereGeometry(PHYSICS.ballRadius, 32, 24),
      new THREE.MeshStandardMaterial({
        color: PALETTE.paper,
        bumpMap: this.dimpleTex,
        bumpScale: 0.012,
        roughness: 0.16,
        metalness: 0.05,
        envMapIntensity: 1.3,
      }),
    );
    this.ball.castShadow = true;
    this.squashPivot.add(this.ball);
    this.ballRoot.position.set(WORLD.tee.x, PHYSICS.ballRadius, WORLD.tee.z);
    this.ballRoot.add(this.squashPivot);
    this.group.add(this.ballRoot);

    this.ghostBall = new THREE.Mesh(
      new THREE.SphereGeometry(PHYSICS.ballRadius * 0.92, 20, 14),
      new THREE.MeshBasicMaterial({
        color: '#88E7FF',
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    );
    this.ghostBall.scale.set(0, 0, 0);
    this.group.add(this.ghostBall);

    this.shadow = new BlobShadow({
      radius: PHYSICS.ballRadius * 1.15,
      color: 0x0f261e,
      baseOpacity: 0.36,
      maxHeight: 2.0,
      yOffset: 0.005,
    });
    this.group.add(this.shadow.mesh);

    this.aimArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 0, -1),
      new THREE.Vector3(),
      1,
      0x2fae7a,
    );
    this.aimArrow.visible = false;
    this.group.add(this.aimArrow);

    this.ringMaterial = new THREE.MeshBasicMaterial({ color: PALETTE.felt });
    this.powerRing = new THREE.Mesh(
      new THREE.TorusGeometry(PHYSICS.ballRadius + 0.24, 0.032, 8, 48),
      this.ringMaterial,
    );
    this.powerRing.rotation.x = Math.PI / 2;
    this.powerRing.scale.setScalar(0);
    this.group.add(this.powerRing);

    this.landingRing = new THREE.Mesh(this.powerRing.geometry, this.ringMaterial); // shares the power ring's geometry
    this.landingRing.scale.setScalar(0.72);
    this.landingRing.rotation.x = Math.PI / 2;
    this.landingRing.visible = false;
    this.group.add(this.landingRing);

    this.dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.dotMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.055, 10, 8),
      this.dotMat,
      MAX_AIM_DOTS,
    );
    this.dotMesh.name = 'aim-dots';
    this.dotMesh.frustumCulled = false;
    this.hideDots();
    this.group.add(this.dotMesh);

    this.trailMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    this.trailMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(PHYSICS.ballRadius * 0.72, 10, 8),
      this.trailMat,
      MAX_TRAIL_BEADS,
    );
    this.trailMesh.name = 'ball-trail';
    this.trailMesh.frustumCulled = false;
    this.trailAges.fill(TRAIL_LIFETIME + 1);
    this.dotScale.set(0, 0, 0);
    this.dotPos.set(0, -10, 0);
    this.dotMat4.compose(this.dotPos, this.dotQuat, this.dotScale);
    for (let i = 0; i < MAX_TRAIL_BEADS; i++) {
      this.trailMesh.setMatrixAt(i, this.dotMat4);
    }
    this.trailMesh.instanceMatrix.needsUpdate = true;
    this.group.add(this.trailMesh);
  }

  /** Keeps one zero-sized dot drawn, so the first aim never waits for a GPU upload. */
  private hideDots(): void {
    this.dotMat4.makeScale(0, 0, 0);
    this.dotMesh.setMatrixAt(0, this.dotMat4);
    this.dotMesh.instanceMatrix.needsUpdate = true;
    this.dotMesh.count = 1;
  }

  clearTrail(): void {
    this.trailAges.fill(TRAIL_LIFETIME + 1);
    this.trailEmitAccum = 0;
    this.dotScale.set(0, 0, 0);
    this.dotPos.set(0, -10, 0);
    this.dotMat4.compose(this.dotPos, this.dotQuat, this.dotScale);
    for (let i = 0; i < MAX_TRAIL_BEADS; i++) {
      this.trailMesh.setMatrixAt(i, this.dotMat4);
    }
    this.trailMesh.instanceMatrix.needsUpdate = true;
  }

  triggerImpactSquash(nx: number, nz: number, impactSpeed: number): void {
    if (this.reducedMotion || impactSpeed < 1.2) return;
    const mag = Math.min(1, impactSpeed / 14);
    this.squashIntensity = Math.max(this.squashIntensity * 0.4, mag * 0.24);
    this.squashTimer = 0.18;
    const len = Math.hypot(nx, nz);
    this.squashAngle = len > 1e-4 ? Math.atan2(nz, nx) : 0;
  }

  resetTo(x: number, y: number, z: number): void {
    this.ghostBall.scale.set(0, 0, 0);
    this.hideDots();
    this.squashTimer = 0;
    this.squashIntensity = 0;
    this.squashPivot.scale.set(1, 1, 1);
    this.squashPivot.rotation.set(0, 0, 0);
    this.ball.quaternion.identity();
    this.prevBallX = x;
    this.prevBallZ = z;
    this.hasPrevBall = true;
    this.clearTrail();
    this.update(x, y, z, null, false, 0, 0);
  }

  updateGhost(pos: { x: number; y?: number; z: number } | null): void {
    if (!pos) {
      this.ghostBall.scale.set(0, 0, 0);
      return;
    }
    this.ghostBall.scale.set(1, 1, 1);
    this.ghostBall.position.set(pos.x, (pos.y ?? 0) + PHYSICS.ballRadius, pos.z);
  }

  update(
    x: number,
    y: number,
    z: number,
    aim: AimVisual | null,
    holed = false,
    dt = 0,
    speed = 0,
    groundY = 0,
  ): void {
    const ballCenterY = y + PHYSICS.ballRadius;
    this.ballRoot.position.set(x, ballCenterY, z);

    // Physical rolling spin on inner dimpled sphere (separate from outer squash pivot)
    if (this.hasPrevBall && !holed) {
      const dx = x - this.prevBallX;
      const dz = z - this.prevBallZ;
      const dist = Math.hypot(dx, dz);
      if (dist > 1e-5 && dist < 1.5) {
        this.rollAxis.set(dz / dist, 0, -dx / dist);
        this.ball.rotateOnWorldAxis(this.rollAxis, dist / PHYSICS.ballRadius);
      }
    }
    this.prevBallX = x;
    this.prevBallZ = z;
    this.hasPrevBall = true;

    // Damped elastic impact squash-and-stretch on outer pivot aligned to impact normal
    if (this.squashTimer > 0 && dt > 0 && !this.reducedMotion) {
      this.squashTimer = Math.max(0, this.squashTimer - dt);
      const t = 1 - this.squashTimer / 0.18;
      const wave = Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 4.5);
      const sAlong = 1 - this.squashIntensity * wave;
      const sPerp = 1 / Math.sqrt(Math.max(0.55, sAlong));
      this.squashPivot.rotation.set(0, -this.squashAngle, 0);
      this.squashPivot.scale.set(sAlong, sPerp, sPerp);
    } else if (this.squashTimer <= 0) {
      this.squashIntensity = 0;
      this.squashPivot.scale.set(1, 1, 1);
    }

    // High-speed fading ball trail (zero per-frame allocations)
    if (dt > 0) {
      let dirtyTrail = false;
      for (let i = 0; i < MAX_TRAIL_BEADS; i++) {
        if (this.trailAges[i] <= TRAIL_LIFETIME) {
          this.trailAges[i] += dt;
          dirtyTrail = true;
        }
      }
      if (!holed && !this.reducedMotion && speed > TRAIL_SPEED_THRESHOLD) {
        this.trailEmitAccum += dt;
        if (this.trailEmitAccum >= 0.018) {
          this.trailEmitAccum = 0;
          const idx = this.trailCursor;
          this.trailCursor = (this.trailCursor + 1) % MAX_TRAIL_BEADS;
          this.trailPositions[idx * 3] = x;
          this.trailPositions[idx * 3 + 1] = ballCenterY;
          this.trailPositions[idx * 3 + 2] = z;
          this.trailAges[idx] = 0;
          dirtyTrail = true;
        }
      } else {
        this.trailEmitAccum = 0;
      }
      if (dirtyTrail) {
        for (let i = 0; i < MAX_TRAIL_BEADS; i++) {
          const age = this.trailAges[i];
          if (age > TRAIL_LIFETIME) {
            this.dotScale.set(0, 0, 0);
            this.dotPos.set(0, -10, 0);
          } else {
            const frac = 1 - age / TRAIL_LIFETIME;
            const s = frac * 0.9;
            this.dotScale.set(s, s, s);
            this.dotPos.set(
              this.trailPositions[i * 3],
              this.trailPositions[i * 3 + 1],
              this.trailPositions[i * 3 + 2],
            );
          }
          this.dotMat4.compose(this.dotPos, this.dotQuat, this.dotScale);
          this.trailMesh.setMatrixAt(i, this.dotMat4);
        }
        this.trailMesh.instanceMatrix.needsUpdate = true;
      }
    }

    this.shadow.update(x, y, groundY, !holed);
    this.shadow.mesh.position.z = z;

    this.landingRing.visible = false;
    if (!aim || !aim.active) {
      this.aimArrow.visible = false;
      this.powerRing.scale.setScalar(0);
      this.hideDots();
      return;
    }

    if (aim.inDeadZone) {
      // Dimmed cancel ring inside dead-zone
      this.aimArrow.visible = false;
      this.hideDots();
      this.powerRing.scale.setScalar(1);
      this.powerRing.position.set(x, y + 0.04, z);
      this.ringMaterial.color.copy(this.cancelGray);
      return;
    }

    const length = Math.hypot(aim.dirX, aim.dirZ);
    if (length > 1e-6) {
      this.dir.set(aim.dirX / length, 0, aim.dirZ / length);
    } else {
      this.dir.set(0, 0, -1);
    }

    const f = Math.min(1, Math.max(0, aim.pullFraction));
    if (f < 0.5) {
      this.aimColor.lerpColors(this.green, this.yellow, f * 2);
    } else {
      this.aimColor.lerpColors(this.yellow, this.red, (f - 0.5) * 2);
    }

    // The club shows direction and power now; an arrow on the ball looked like a cue
    this.aimArrow.visible = false;

    this.powerRing.scale.setScalar(1);
    this.powerRing.position.set(x, y + 0.04, z);
    this.ringMaterial.color.copy(this.aimColor);

    const dots = aim.dots ?? [];
    const count = Math.min(MAX_AIM_DOTS, dots.length);
    for (let i = 0; i < count; i++) {
      const d = dots[i];
      const s = 1 - (i / MAX_AIM_DOTS) * 0.45;
      this.dotPos.set(d.x, d.y + 0.07, d.z);
      this.dotScale.set(s, s, s);
      this.dotMat4.compose(this.dotPos, this.dotQuat, this.dotScale);
      this.dotMesh.setMatrixAt(i, this.dotMat4);
    }
    if (aim.landing && count > 0) {
      const end = dots[count - 1];
      this.landingRing.visible = true;
      this.landingRing.position.set(end.x, end.y + 0.05, end.z);
    }
    this.dotMesh.count = count;
    if (count > 0) {
      this.dotMesh.instanceMatrix.needsUpdate = true;
    }
    this.dotMat.color.copy(this.aimColor);
  }

  dispose(): void {
    // Shared dimple texture is disposed by PbrTextureLibrary when passed in
  }
}
