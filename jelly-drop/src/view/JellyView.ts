import * as THREE from 'three';
import { disposeObject3D, InstancedBatchManager } from '@shell/three';
import {
  BLOB_LEVELS,
  COLOUR_SETS,
  type ColourSetSpec,
  JAR,
  PALETTE,
  RULES,
  SHAKE,
} from '../data/jelly';
import type { JellySim } from '../sim/JellySim';
import { ParticlePool } from './ParticlePool';

const WORLD_CENTER_Y = 4.35;
const WORLD_FIT_HEIGHT = 10.6;
const WORLD_FIT_WIDTH = 7.4;

interface BgCloud {
  x: number;
  y: number;
  z: number;
  scale: number;
  speed: number;
}

const BG_CLOUDS: readonly BgCloud[] = [
  { x: -7.5, y: 8.6, z: -3.6, scale: 0.9, speed: 0.22 },
  { x: -2.4, y: 6.4, z: -3.9, scale: 1.15, speed: 0.16 },
  { x: 4.8, y: 8.9, z: -3.4, scale: 0.85, speed: 0.26 },
  { x: 8.2, y: 4.2, z: -3.8, scale: 1.05, speed: 0.18 },
  { x: -6.2, y: 2.3, z: -3.5, scale: 0.8, speed: 0.24 },
  { x: 2.1, y: 1.6, z: -4.0, scale: 1.1, speed: 0.14 },
];

export class JellyView {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly particles: ParticlePool;

  private readonly batches = new InstancedBatchManager();
  private readonly toonGradient: THREE.DataTexture;
  private readonly jarGroup = new THREE.Group();
  private readonly cloudGroup = new THREE.Group();
  private readonly guideDotsGroup = new THREE.Group();
  private readonly dangerLineMat: THREE.MeshBasicMaterial;
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly playPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private readonly tmpHit = new THREE.Vector3();

  private baseCamPos = new THREE.Vector3(0, WORLD_CENTER_Y, 18);
  private camShakeTimer = 0;
  private camShakeAmp = 0;
  private camPunch = 0;
  private dropSquishTimer = 0;
  private colourSet: ColourSetSpec = COLOUR_SETS[0];

  constructor() {
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(0, WORLD_CENTER_Y, 0);

    // Warm bright cartoon lighting (no real-time shadow maps)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xffd6b3, 1.15);
    const key = new THREE.DirectionalLight(0xfff8e7, 1.0);
    key.position.set(4, 9, 10);
    this.scene.add(hemi, key);

    // 3-step cel-shading gradient map
    this.toonGradient = new THREE.DataTexture(
      new Uint8Array([155, 225, 255]),
      3,
      1,
      THREE.RedFormat,
    );
    this.toonGradient.minFilter = THREE.NearestFilter;
    this.toonGradient.magFilter = THREE.NearestFilter;
    this.toonGradient.generateMipmaps = false;
    this.toonGradient.needsUpdate = true;

    const capacity = RULES.maxBlobs + 6;
    const sphereGeo = new THREE.SphereGeometry(1, 24, 18);

    // Background drifting pastel clouds (1 draw call)
    this.batches.register(
      'bgClouds',
      new THREE.SphereGeometry(1, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 }),
      BG_CLOUDS.length * 3,
      { hasColor: false, ownsGeometry: true, ownsMaterial: true },
    );

    // Opaque cel-shaded toon jellies (zero depth-sorting / eye bleed-through)
    const sphereMat = new THREE.MeshToonMaterial({
      color: 0xffffff,
      gradientMap: this.toonGradient,
      depthWrite: true,
    });
    this.batches.register('blobs', sphereGeo, sphereMat, capacity, {
      hasColor: true,
      ownsGeometry: true,
      ownsMaterial: true,
    });

    // 1-draw-call inverted-hull cartoon ink outlines
    const outlineMat = new THREE.MeshBasicMaterial({
      color: PALETTE.ink,
      side: THREE.BackSide,
    });
    this.batches.register('outlines', sphereGeo, outlineMat, capacity, {
      hasColor: false,
      ownsGeometry: false,
      ownsMaterial: true,
    });

    // Kawaii faces (dark ink eyes + mouths)
    const faceGeo = new THREE.CircleGeometry(1, 12);
    const faceMat = new THREE.MeshBasicMaterial({ color: PALETTE.ink });
    this.batches.register('faces', faceGeo, faceMat, capacity * 3, {
      hasColor: false,
      ownsGeometry: true,
      ownsMaterial: true,
    });

    // White eye sparkles
    this.batches.register(
      'eyeShine',
      new THREE.CircleGeometry(1, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      capacity * 2,
      { hasColor: false, ownsGeometry: true, ownsMaterial: true },
    );

    // Rosy cheek blushes
    this.batches.register(
      'blush',
      new THREE.CircleGeometry(1, 10),
      new THREE.MeshBasicMaterial({ color: 0xff8fab, transparent: true, opacity: 0.75 }),
      capacity * 2,
      { hasColor: false, ownsGeometry: true, ownsMaterial: true },
    );

    // Worried sweat drops for breaching blobs
    this.batches.register(
      'sweat',
      new THREE.CircleGeometry(1, 8),
      new THREE.MeshBasicMaterial({ color: 0x5db7ff }),
      16,
      { hasColor: false, ownsGeometry: true, ownsMaterial: true },
    );

    // Danger-blob warning rings
    const warnGeo = new THREE.RingGeometry(1.04, 1.15, 24);
    const warnMat = new THREE.MeshBasicMaterial({
      color: PALETTE.dangerWarn,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    this.batches.register('warnRings', warnGeo, warnMat, 12, {
      hasColor: false,
      ownsGeometry: true,
      ownsMaterial: true,
    });

    this.scene.add(this.batches.group);
    this.particles = new ParticlePool(this.scene);

    // Illustrated comic-ink glass jar + dashed pulsing danger line
    this.dangerLineMat = new THREE.MeshBasicMaterial({
      color: PALETTE.dangerIdle,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });
    this.buildGlassJar();
    this.scene.add(this.jarGroup);

    // Animated cartoon Cloud Dropper + comic plumb line
    this.buildCloudDropper();
    this.scene.add(this.cloudGroup, this.guideDotsGroup);
  }

  triggerDropSquish(): void {
    this.dropSquishTimer = 0.22;
  }

  setColourSet(set: ColourSetSpec): void {
    this.colourSet = set;
  }

  private buildGlassJar(): void {
    const backGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(JAR.width, JAR.height),
      new THREE.MeshBasicMaterial({
        color: PALETTE.jarInterior,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
    );
    backGlass.position.set(0, JAR.bottom + JAR.height * 0.5, -1.1);

    const wallMat = new THREE.MeshBasicMaterial({
      color: PALETTE.jarWall,
      transparent: true,
      opacity: 0.62,
    });
    const inkMat = new THREE.MeshBasicMaterial({
      color: PALETTE.ink,
    });
    const shineMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });

    const t = 0.16;
    const depth = 2.2;

    const floorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(JAR.width + t * 2, t, depth),
      wallMat,
    );
    floorMesh.position.set(0, JAR.bottom - t * 0.5, 0);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(t, JAR.height + t, depth),
      wallMat,
    );
    leftWall.position.set(JAR.left - t * 0.5, JAR.bottom + JAR.height * 0.5 - t * 0.5, 0);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(t, JAR.height + t, depth),
      wallMat,
    );
    rightWall.position.set(JAR.right + t * 0.5, JAR.bottom + JAR.height * 0.5 - t * 0.5, 0);

    // Bold comic ink outer borders
    const borderT = 0.055;
    const zFront = depth * 0.5 + 0.02;
    const leftInk = new THREE.Mesh(
      new THREE.PlaneGeometry(borderT, JAR.height + t + 0.04),
      inkMat,
    );
    leftInk.position.set(JAR.left - t - borderT * 0.5, JAR.bottom + JAR.height * 0.5 - t * 0.5, zFront);

    const rightInk = new THREE.Mesh(
      new THREE.PlaneGeometry(borderT, JAR.height + t + 0.04),
      inkMat,
    );
    rightInk.position.set(JAR.right + t + borderT * 0.5, JAR.bottom + JAR.height * 0.5 - t * 0.5, zFront);

    const bottomInk = new THREE.Mesh(
      new THREE.PlaneGeometry(JAR.width + (t + borderT) * 2, borderT),
      inkMat,
    );
    bottomInk.position.set(0, JAR.bottom - t - borderT * 0.5, zFront);

    // Crisp comic glass specular highlight stripes
    const shineLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.14, JAR.height * 0.72), shineMat);
    shineLeft.position.set(JAR.left + 0.28, JAR.bottom + JAR.height * 0.48, zFront + 0.02);

    const shineDiag = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 1.35), shineMat);
    shineDiag.position.set(JAR.right - 0.35, JAR.bottom + JAR.height * 0.68, zFront + 0.02);
    shineDiag.rotation.z = -0.32;

    // Dashed warning line at y = dangerY
    const dashCount = 14;
    const dashGeo = new THREE.PlaneGeometry(0.26, 0.065);
    const dashMesh = new THREE.InstancedMesh(dashGeo, this.dangerLineMat, dashCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < dashCount; i += 1) {
      const dx = JAR.left + 0.28 + (i / (dashCount - 1)) * (JAR.width - 0.56);
      dummy.position.set(dx, JAR.dangerY, zFront + 0.03);
      dummy.updateMatrix();
      dashMesh.setMatrixAt(i, dummy.matrix);
    }
    dashMesh.instanceMatrix.needsUpdate = true;

    this.jarGroup.add(
      backGlass,
      floorMesh,
      leftWall,
      rightWall,
      leftInk,
      rightInk,
      bottomInk,
      shineLeft,
      shineDiag,
      dashMesh,
    );
  }

  private buildCloudDropper(): void {
    const puffGeo = new THREE.SphereGeometry(0.25, 14, 10);
    const puffMat = new THREE.MeshToonMaterial({
      color: 0xffffff,
      gradientMap: this.toonGradient,
    });
    const inkMat = new THREE.MeshBasicMaterial({
      color: PALETTE.ink,
      side: THREE.BackSide,
    });

    const puffs = [
      { x: 0, y: 0, sx: 1.3, sy: 0.96, sz: 0.85 },
      { x: -0.27, y: -0.05, sx: 0.88, sy: 0.82, sz: 0.8 },
      { x: 0.27, y: -0.05, sx: 0.88, sy: 0.82, sz: 0.8 },
    ];
    for (const p of puffs) {
      const m = new THREE.Mesh(puffGeo, puffMat);
      m.position.set(p.x, p.y, 0);
      m.scale.set(p.sx, p.sy, p.sz);
      const outline = new THREE.Mesh(puffGeo, inkMat);
      outline.position.set(p.x, p.y, 0);
      outline.scale.set(p.sx * 1.1, p.sy * 1.1, p.sz * 1.1);
      this.cloudGroup.add(m, outline);
    }

    // Cute cartoon eyes on the cloud dropper
    const eyeGeo = new THREE.CircleGeometry(0.036, 10);
    const eyeMat = new THREE.MeshBasicMaterial({ color: PALETTE.ink });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.09, -0.01, 0.25);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.09, -0.01, 0.25);
    this.cloudGroup.add(leftEye, rightEye);

    const dotGeo = new THREE.CircleGeometry(0.034, 8);
    const dotMat = new THREE.MeshBasicMaterial({
      color: PALETTE.guideLine,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    const steps = 20;
    const dotsMesh = new THREE.InstancedMesh(dotGeo, dotMat, steps);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < steps; i += 1) {
      dummy.position.set(0, JAR.bottom + 0.25 + (i / (steps - 1)) * (JAR.spawnY - 0.35), -0.15);
      dummy.updateMatrix();
      dotsMesh.setMatrixAt(i, dummy.matrix);
    }
    dotsMesh.instanceMatrix.needsUpdate = true;
    this.guideDotsGroup.add(dotsMesh);
  }

  triggerCameraShake(amp: number, durationSec: number, punch = 0): void {
    this.camShakeAmp = Math.max(this.camShakeAmp, amp);
    this.camShakeTimer = Math.max(this.camShakeTimer, durationSec);
    this.camPunch = Math.max(this.camPunch, punch);
  }

  updateCameraEffects(dt: number, reducedMotion: boolean): void {
    if (this.dropSquishTimer > 0) {
      this.dropSquishTimer = Math.max(0, this.dropSquishTimer - dt);
    }

    if (reducedMotion) {
      this.camShakeTimer = 0;
      this.camShakeAmp = 0;
      this.camPunch = 0;
      this.camera.position.copy(this.baseCamPos);
      return;
    }

    if (this.camPunch > 0) {
      this.camPunch = Math.max(0, this.camPunch - dt * 2.5);
    }

    if (this.camShakeTimer > 0) {
      this.camShakeTimer = Math.max(0, this.camShakeTimer - dt);
      const t = performance.now() * 0.045;
      const sx = Math.sin(t * 1.7) * this.camShakeAmp;
      const sy = Math.cos(t * 2.3) * this.camShakeAmp * 0.7;
      this.camera.position.set(
        this.baseCamPos.x + sx,
        this.baseCamPos.y + sy,
        this.baseCamPos.z - this.camPunch,
      );
      if (this.camShakeTimer === 0) {
        this.camShakeAmp = 0;
      }
    } else {
      this.camera.position.set(
        this.baseCamPos.x,
        this.baseCamPos.y,
        this.baseCamPos.z - this.camPunch,
      );
    }
  }

  resize(cssWidth: number, cssHeight: number): void {
    const aspect = Math.max(0.25, cssWidth / Math.max(1, cssHeight));
    this.camera.aspect = aspect;

    const isPortrait = aspect < 0.9;
    const fitH = isPortrait ? WORLD_FIT_HEIGHT + 1.45 : WORLD_FIT_HEIGHT;
    const fitW = isPortrait ? WORLD_FIT_WIDTH : WORLD_FIT_WIDTH + 1.2;

    const vFovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const tanHalfV = Math.tan(vFovRad * 0.5);
    const distForH = fitH / (2 * tanHalfV);
    const distForW = fitW / (2 * tanHalfV * aspect);
    const dist = Math.max(distForH, distForW);

    const centerY = isPortrait ? WORLD_CENTER_Y + 0.45 : WORLD_CENTER_Y;
    this.baseCamPos.set(0, centerY, dist);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(0, centerY, 0);
    this.camera.updateProjectionMatrix();
  }

  screenToWorldX(clientX: number, clientY: number, canvas: HTMLCanvasElement): number | null {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (!this.raycaster.ray.intersectPlane(this.playPlane, this.tmpHit)) {
      return null;
    }
    return this.tmpHit.x;
  }

  worldToScreen(
    worldX: number,
    worldY: number,
    canvas: HTMLCanvasElement,
  ): { x: number; y: number } {
    const rect = canvas.getBoundingClientRect();
    this.tmpHit.set(worldX, worldY, 0).project(this.camera);
    return {
      x: rect.left + ((this.tmpHit.x + 1) * 0.5) * rect.width,
      y: rect.top + ((1 - this.tmpHit.y) * 0.5) * rect.height,
    };
  }

  sync(sim: JellySim, alpha: number, elapsedSec: number): void {
    const snap = sim.getSnapshot();

    // Physical jar jiggle during Shake
    if (snap.shakeTimer > 0) {
      const elapsed = SHAKE.durationSec - snap.shakeTimer;
      const decay = snap.shakeTimer / SHAKE.durationSec;
      this.jarGroup.position.x = Math.sin(elapsed * Math.PI * 2 * SHAKE.freqHz) * 0.13 * decay;
    } else {
      this.jarGroup.position.x = 0;
    }

    this.batches.beginFrame();

    // Drifting 3D storybook background clouds
    for (let i = 0; i < BG_CLOUDS.length; i += 1) {
      const c = BG_CLOUDS[i];
      const span = 22;
      const cx = ((c.x + elapsedSec * c.speed + span * 0.5) % span) - span * 0.5;
      const s = c.scale;
      this.batches.push('bgClouds', cx, c.y, c.z, s * 0.75, s * 0.52, s * 0.5, 0);
      this.batches.push('bgClouds', cx - s * 0.55, c.y - s * 0.1, c.z, s * 0.52, s * 0.42, s * 0.45, 0);
      this.batches.push('bgClouds', cx + s * 0.55, c.y - s * 0.08, c.z, s * 0.55, s * 0.44, s * 0.45, 0);
    }

    for (const b of sim.blobs) {
      const ix = b.prevX + (b.x - b.prevX) * alpha;
      const iy = b.prevY + (b.y - b.prevY) * alpha;
      const iAngle = b.prevAngle + (b.angle - b.prevAngle) * alpha;
      const spec = BLOB_LEVELS[b.level];

      // Spring-damped wobble + merge pop + alive idle breathing
      const pop = b.popTimer > 0 ? 1 + (b.popTimer / 0.22) * 0.28 : 1;
      const wobble = Math.sin(b.ageSec * 22) * b.squashAmt * 0.24;
      const breathe = Math.sin(elapsedSec * 2.6 + b.id * 1.3) * 0.022;
      const deform = wobble + breathe;
      const sx = b.radius * pop * (1 + deform);
      const sy = b.radius * pop * (1 - deform * 0.85);
      const sz = b.radius * pop;

      this.batches.push(
        'blobs',
        ix,
        iy,
        0,
        sx,
        sy,
        sz,
        iAngle,
        this.colourSet.colors[b.level]?.hex ?? spec.colorHex,
      );
      this.batches.push('outlines', ix, iy, 0, sx * 1.075, sy * 1.075, sz * 1.075, iAngle);

      // Front-hemisphere Kawaii faces (zero bleed-through)
      const faceZ = sz * 1.02;
      const eyeR = Math.max(0.028, b.radius * 0.115);
      const happy = b.popTimer > 0;
      const blink = !happy && (elapsedSec + b.id * 0.73) % 3.6 < 0.12;
      const eyeSy = happy ? eyeR * 0.32 : blink ? eyeR * 0.18 : eyeR;
      const cosA = Math.cos(iAngle * 0.35);
      const sinA = Math.sin(iAngle * 0.35);
      const ex = b.radius * 0.28;
      const ey = b.radius * 0.1;

      const lx = ix - ex * cosA - ey * sinA;
      const ly = iy - ex * sinA + ey * cosA;
      const rx = ix + ex * cosA - ey * sinA;
      const ry = iy + ex * sinA + ey * cosA;

      this.batches.push('faces', rx, ry, faceZ, eyeR, eyeSy, 1);
      this.batches.push('faces', lx, ly, faceZ, eyeR, eyeSy, 1);

      if (!blink && !happy) {
        const shineR = eyeR * 0.36;
        this.batches.push('eyeShine', rx + eyeR * 0.25, ry + eyeR * 0.25, faceZ + 0.01, shineR, shineR, 1);
        this.batches.push('eyeShine', lx + eyeR * 0.25, ly + eyeR * 0.25, faceZ + 0.01, shineR, shineR, 1);
      }

      // Rosy cheek blushes
      const bx = b.radius * 0.43;
      const by = -b.radius * 0.06;
      const blushRx = eyeR * 1.05;
      const blushRy = eyeR * 0.62;
      this.batches.push(
        'blush',
        ix + bx * cosA - by * sinA,
        iy + bx * sinA + by * cosA,
        faceZ,
        blushRx,
        blushRy,
        1,
      );
      this.batches.push(
        'blush',
        ix - bx * cosA - by * sinA,
        iy - bx * sinA + by * cosA,
        faceZ,
        blushRx,
        blushRy,
        1,
      );

      // Mouth: surprised 'O' when falling/squashing/breaching, happy smile otherwise
      const surprised = !happy && (!b.hasContacted || b.squashAmt > 0.22 || b.isBreaching);
      const my = -b.radius * 0.14;
      const mouthSx = surprised ? eyeR * 0.95 : happy ? eyeR * 1.45 : eyeR * 1.15;
      const mouthSy = surprised ? eyeR * 1.05 : happy ? eyeR * 0.72 : eyeR * 0.48;
      this.batches.push(
        'faces',
        ix - my * sinA,
        iy + my * cosA,
        faceZ,
        mouthSx,
        mouthSy,
        1,
      );

      if (b.isBreaching) {
        // Animated worried sweat drop + pulsing warning ring
        const dropPhase = (elapsedSec * 2.4 + b.id * 0.3) % 1;
        this.batches.push(
          'sweat',
          ix + b.radius * 0.45,
          iy + b.radius * 0.45 - dropPhase * b.radius * 0.35,
          faceZ + 0.01,
          eyeR * 0.55,
          eyeR * 0.85,
          1,
        );
        if (snap.dangerProgress > 0) {
          const pulse = 1 + 0.08 * Math.sin(elapsedSec * 14);
          this.batches.push('warnRings', ix, iy, sz * 0.65, b.radius * pulse, b.radius * pulse, 1);
        }
      }
    }

    // Held blob + Animated Cloud Dropper + 3D Next orb beside dropper
    const showHeld = snap.state === 'playing';
    this.cloudGroup.visible = showHeld;
    this.guideDotsGroup.visible = showHeld;
    if (showHeld) {
      const heldSpec = BLOB_LEVELS[snap.heldLevel];
      const nextSpec = BLOB_LEVELS[snap.nextLevel];
      const bob = Math.sin(elapsedSec * 3.5) * 0.045;
      const sqT = this.dropSquishTimer > 0 ? Math.sin((this.dropSquishTimer / 0.22) * Math.PI) : 0;

      this.cloudGroup.position.set(snap.heldX, JAR.spawnY + heldSpec.radius + 0.36 + bob, 0.1);
      this.cloudGroup.scale.set(1 + sqT * 0.24, 1 - sqT * 0.2, 1);
      this.guideDotsGroup.position.x = snap.heldX;

      const previewScale = snap.canDrop ? heldSpec.radius : heldSpec.radius * 0.72;
      this.batches.push(
        'blobs',
        snap.heldX,
        JAR.spawnY,
        0.04,
        previewScale,
        previewScale,
        previewScale,
        0,
        this.colourSet.colors[snap.heldLevel]?.hex ?? heldSpec.colorHex,
      );
      this.batches.push(
        'outlines',
        snap.heldX,
        JAR.spawnY,
        0.04,
        previewScale * 1.075,
        previewScale * 1.075,
        previewScale * 1.075,
        0,
      );
      if (snap.canDrop) {
        const eyeR = Math.max(0.028, previewScale * 0.115);
        const fz = previewScale * 1.02 + 0.04;
        this.batches.push('faces', snap.heldX - previewScale * 0.28, JAR.spawnY + previewScale * 0.1, fz, eyeR, eyeR, 1);
        this.batches.push('faces', snap.heldX + previewScale * 0.28, JAR.spawnY + previewScale * 0.1, fz, eyeR, eyeR, 1);
        this.batches.push('eyeShine', snap.heldX - previewScale * 0.25, JAR.spawnY + previewScale * 0.13, fz + 0.01, eyeR * 0.35, eyeR * 0.35, 1);
        this.batches.push('eyeShine', snap.heldX + previewScale * 0.31, JAR.spawnY + previewScale * 0.13, fz + 0.01, eyeR * 0.35, eyeR * 0.35, 1);
      }

      // Crisp 3D Next jelly orb perched beside the right shoulder of the dropper
      const miniR = Math.min(0.24, Math.max(0.16, nextSpec.radius * 0.48));
      const nextX = Math.min(JAR.right - 0.1, snap.heldX + heldSpec.radius + 0.56);
      const nextY = JAR.spawnY + heldSpec.radius + 0.42 + bob;
      const nextColorHex = this.colourSet.colors[snap.nextLevel]?.hex ?? nextSpec.colorHex;
      this.batches.push('blobs', nextX, nextY, 0.12, miniR, miniR, miniR, 0, nextColorHex);
      this.batches.push('outlines', nextX, nextY, 0.12, miniR * 1.09, miniR * 1.09, miniR * 1.09, 0);
    }

    this.batches.endFrame();

    // Dashed danger line fades in on nearDanger and pulses urgently when breaching
    if (snap.dangerProgress > 0) {
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * (9 + snap.dangerProgress * 12));
      this.dangerLineMat.color.setHex(PALETTE.dangerWarn);
      this.dangerLineMat.opacity = 0.6 + pulse * 0.4;
    } else if (snap.nearDanger) {
      this.dangerLineMat.color.setHex(PALETTE.dangerIdle);
      this.dangerLineMat.opacity = 0.55;
    } else {
      this.dangerLineMat.color.setHex(PALETTE.dangerIdle);
      this.dangerLineMat.opacity = 0.18;
    }
  }

  dispose(): void {
    this.toonGradient.dispose();
    this.particles.dispose();
    this.batches.dispose();
    disposeObject3D(this.scene);
  }
}
