import * as THREE from 'three';
import { InstancedBatchManager } from '@shell/three';
import { CONTENT } from '../data/content';
import { OBSTACLES } from '../data/obstacles';
import { PALETTE } from '../data/palette';
import { WORLD } from '../data/world';
import type { ActiveChunk } from '../sim/CourseSim';

export class WorldView {
  readonly group = new THREE.Group();
  private readonly slab: THREE.Mesh;
  private readonly seams: THREE.InstancedMesh;
  private readonly seamGeometry: THREE.BoxGeometry;
  private readonly seamMaterial: THREE.MeshStandardMaterial;
  private readonly slabGeometry: THREE.BoxGeometry;
  private readonly slabMaterial: THREE.MeshStandardMaterial;

  private readonly batches = new InstancedBatchManager();
  private readonly boxGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly cylinderGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 16);
  private readonly torusGeo = new THREE.TorusGeometry(0.42, 0.13, 8, 18);

  // 3D Personal Best flag (hidden when pbDistance <= 0)
  private readonly pbGroup = new THREE.Group();
  private readonly pbPoleMat = new THREE.MeshStandardMaterial({ color: PALETTE.ink, roughness: 0.7 });
  private readonly pbFlagMat = new THREE.MeshStandardMaterial({ color: PALETTE.pbFlag, roughness: 0.45 });

  constructor() {
    // Phase 1 flat slab + seams
    this.slabGeometry = new THREE.BoxGeometry(
      WORLD.groundWidth,
      WORLD.groundHeight,
      WORLD.groundDepth,
    );
    this.slabMaterial = new THREE.MeshStandardMaterial({
      color: PALETTE.white,
      roughness: 0.9,
      metalness: 0,
    });
    this.slab = new THREE.Mesh(this.slabGeometry, this.slabMaterial);
    this.slab.position.set(0, WORLD.groundLevel - WORLD.groundHeight / 2, 0);
    this.slab.name = 'ground-slab';
    this.group.add(this.slab);

    this.seamGeometry = new THREE.BoxGeometry(
      WORLD.seamWidth,
      WORLD.seamHeight,
      WORLD.seamDepth,
    );
    this.seamMaterial = new THREE.MeshStandardMaterial({
      color: PALETTE.ink,
      roughness: 0.85,
      metalness: 0,
    });
    this.seams = new THREE.InstancedMesh(this.seamGeometry, this.seamMaterial, WORLD.seamCount);
    this.seams.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    this.seams.name = 'ground-seams';
    this.seams.frustumCulled = false;

    const span = WORLD.seamSpacing * WORLD.seamCount;
    const matrix = new THREE.Matrix4();
    for (let index = 0; index < WORLD.seamCount; index += 1) {
      const x = -span / 2 + index * WORLD.seamSpacing;
      matrix.makeTranslation(x, WORLD.groundLevel + WORLD.seamHeight / 2, 0);
      this.seams.setMatrixAt(index, matrix);
    }
    this.seams.instanceMatrix.needsUpdate = true;
    this.group.add(this.seams);

    const mat = (color: number, roughness = 0.7) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

    // Pooled multi-part desktop toy-block batches (< 35 draw calls total)
    this.batches.register('solid', this.boxGeo, mat(PALETTE.white, 0.85), WORLD.solidCap, {
      hasColor: true,
      ownsGeometry: false,
    });
    this.batches.register('trim', this.boxGeo, mat(PALETTE.ink, 0.8), WORLD.solidCap, {
      ownsGeometry: false,
    });
    this.batches.register('titlebar', this.boxGeo, mat(PALETTE.brand, 0.6), WORLD.solidCap, {
      ownsGeometry: false,
    });
    this.batches.register('moving', this.boxGeo, mat(PALETTE.moving, 0.65), WORLD.movingCap, {
      ownsGeometry: false,
    });
    this.batches.register('crumble', this.boxGeo, mat(PALETTE.white, 0.8), WORLD.crumbleCap, {
      hasColor: true,
      ownsGeometry: false,
    });
    this.batches.register('folderTab', this.boxGeo, mat(PALETTE.checkGold, 0.6), WORLD.crumbleCap, {
      ownsGeometry: false,
    });
    this.batches.register('spring', this.boxGeo, mat(PALETTE.spring, 0.45), WORLD.springCap, {
      ownsGeometry: false,
    });
    this.batches.register('boost', this.boxGeo, mat(PALETTE.boost, 0.4), WORLD.boostCap, {
      ownsGeometry: false,
    });
    this.batches.register('cpPole', this.boxGeo, mat(PALETTE.checkpointPole, 0.7), WORLD.checkpointCap, {
      ownsGeometry: false,
    });
    this.batches.register('cpFlag', this.boxGeo, mat(PALETTE.white, 0.5), WORLD.checkpointCap, {
      hasColor: true,
      ownsGeometry: false,
    });
    this.batches.register('seesaw', this.boxGeo, mat(PALETTE.seesaw, 0.55), WORLD.seesawCap, {
      ownsGeometry: false,
    });
    this.batches.register('seesawFulcrum', this.boxGeo, mat(PALETTE.ink, 0.8), WORLD.seesawCap, {
      ownsGeometry: false,
    });
    this.batches.register(
      'rollingProp',
      this.cylinderGeo,
      mat(PALETTE.rollingProp, 0.45),
      WORLD.rollingPropCap,
      { ownsGeometry: false },
    );
    this.batches.register('errorPopup', this.boxGeo, mat(PALETTE.error, 0.55), WORLD.hazardCap, {
      ownsGeometry: false,
    });
    this.batches.register('errorCross', this.boxGeo, mat(PALETTE.white, 0.4), WORLD.hazardCap * 2, {
      ownsGeometry: false,
    });
    this.batches.register(
      'loadingCircle',
      this.torusGeo,
      mat(PALETTE.loadingCircle, 0.45),
      WORLD.hazardCap,
      { ownsGeometry: false },
    );
    this.batches.register(
      'swingingCursor',
      this.boxGeo,
      mat(PALETTE.swingingCursor, 0.5),
      WORLD.hazardCap,
      { ownsGeometry: false },
    );
    this.batches.register('cursorRope', this.boxGeo, mat(PALETTE.ink, 0.8), WORLD.hazardCap, {
      ownsGeometry: false,
    });
    this.batches.register('checkmark', this.boxGeo, mat(PALETTE.checkGold, 0.35), WORLD.checkmarkCap, {
      ownsGeometry: false,
    });
    this.batches.register('bgBlock', this.boxGeo, mat(0xb8e6d4, 0.95), 24, {
      ownsGeometry: false,
    });

    this.group.add(this.batches.group);

    // 3D PB flag
    const pbPole = new THREE.Mesh(this.boxGeo, this.pbPoleMat);
    pbPole.scale.set(0.12, CONTENT.pbFlag.height, 0.12);
    pbPole.position.set(0, CONTENT.pbFlag.height / 2, -2.0);
    const pbBanner = new THREE.Mesh(this.boxGeo, this.pbFlagMat);
    pbBanner.scale.set(0.95, 0.5, 0.12);
    pbBanner.position.set(0.5, CONTENT.pbFlag.height - 0.3, -2.0);
    this.pbGroup.add(pbPole, pbBanner);
    this.pbGroup.visible = false;
    this.group.add(this.pbGroup);
  }

  setMode(mode: 'flat' | 'course'): void {
    const isFlat = mode === 'flat';
    this.slab.visible = isFlat;
    this.seams.visible = isFlat;
    this.batches.group.visible = !isFlat;
    if (isFlat) {
      this.pbGroup.visible = false;
    } else {
      this.group.position.x = 0;
    }
  }

  update(cameraCenterX: number): void {
    this.group.position.x =
      Math.round(cameraCenterX / WORLD.seamSpacing) * WORLD.seamSpacing;
  }

  updateCourse(
    chunks: readonly ActiveChunk[],
    alpha: number,
    simTime: number,
    pbDistance: number,
    cameraCenterX = 0,
  ): void {
    this.batches.beginFrame();

    if (pbDistance > 0) {
      this.pbGroup.visible = true;
      this.pbGroup.position.set(pbDistance, 0, 0);
    } else {
      this.pbGroup.visible = false;
    }

    // Subtle background desktop toy blocks (recycled every 16 units)
    const bgBase = Math.floor(cameraCenterX / 16) * 16 - 32;
    for (let i = 0; i < 10; i += 1) {
      const bx = bgBase + i * 10;
      const bh = 2.5 + ((i * 7) % 5) * 0.8;
      this.batches.push('bgBlock', bx, bh / 2 - 2, -11 - (i % 3) * 2, 4.2, bh, 1.5);
    }

    for (let c = 0; c < chunks.length; c += 1) {
      const chunk = chunks[c];

      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (!surf.active) continue;

        const left =
          surf.kind === 'moving'
            ? THREE.MathUtils.lerp(surf.prevLeft, surf.currLeft, alpha)
            : surf.currLeft + surf.shakeOffsetX;
        const top =
          surf.kind === 'moving' || surf.kind === 'crumble'
            ? THREE.MathUtils.lerp(surf.prevTop, surf.currTop, alpha)
            : surf.currTop;
        const cx = left + surf.w / 2;

        if (surf.kind === 'solid') {
          this.batches.push(
            'solid',
            cx,
            top - surf.h / 2,
            0,
            surf.w,
            surf.h,
            WORLD.platformDepth,
            0,
            surf.optional ? PALETTE.platformThin : PALETTE.white,
          );
          // Taskbar / window front trim strip
          if (surf.optional || top > 0.1) {
            this.batches.push(
              'titlebar',
              cx,
              top - 0.1,
              WORLD.platformDepth / 2 + 0.01,
              surf.w,
              0.16,
              0.04,
            );
          } else {
            this.batches.push(
              'trim',
              cx,
              top - 0.12,
              WORLD.platformDepth / 2 + 0.01,
              surf.w,
              0.18,
              0.04,
            );
          }
        } else if (surf.kind === 'moving') {
          this.batches.push(
            'moving',
            cx,
            top - surf.h / 2,
            0,
            surf.w,
            surf.h,
            WORLD.platformDepth,
          );
        } else {
          this.batches.push(
            'crumble',
            cx,
            top - surf.h / 2,
            0,
            surf.w,
            surf.h,
            WORLD.platformDepth,
            0,
            surf.crumbleState === 'shaking' ? PALETTE.crumbleShaking : PALETTE.crumble,
          );
          // Tabbed folder ear
          this.batches.push(
            'folderTab',
            left + Math.min(0.9, surf.w * 0.3),
            top + 0.06,
            -WORLD.platformDepth / 2 + 0.6,
            Math.min(1.4, surf.w * 0.4),
            0.12,
            0.4,
          );
        }
      }

      for (let p = 0; p < chunk.padCount; p += 1) {
        const pad = chunk.pads[p];
        if (!pad.active) continue;
        this.batches.push(
          pad.kind === 'springboard' ? 'spring' : 'boost',
          pad.centerX,
          pad.baseY + pad.h / 2,
          0,
          pad.w,
          pad.h,
          WORLD.padDepth,
        );
      }

      for (let i = 0; i < chunk.seesawCount; i += 1) {
        const sw = chunk.seesaws[i];
        if (!sw.active) continue;
        const angle = THREE.MathUtils.lerp(sw.prevAngle, sw.angle, alpha);
        this.batches.push(
          'seesaw',
          sw.pivotX,
          sw.pivotY - sw.h / 2,
          0,
          sw.w,
          sw.h,
          WORLD.platformDepth * 0.65,
          angle,
        );
        this.batches.push('seesawFulcrum', sw.pivotX, sw.pivotY - 0.6, 0, 0.5, 0.8, 1.2);
      }

      for (let i = 0; i < chunk.rollingPropCount; i += 1) {
        const rp = chunk.rollingProps[i];
        if (!rp.active) continue;
        this.batches.push(
          'rollingProp',
          rp.x,
          rp.y,
          0,
          rp.radius * 2,
          0.9,
          rp.radius * 2,
        );
      }

      for (let i = 0; i < chunk.hazardCount; i += 1) {
        const hz = chunk.hazards[i];
        if (!hz.active) continue;
        if (hz.kind === 'error-popup') {
          this.batches.push(
            'errorPopup',
            hz.centerX,
            hz.centerY,
            0,
            CONTENT.hazards.errorPopup.visualW,
            CONTENT.hazards.errorPopup.visualH,
            0.9,
          );
          this.batches.push('errorCross', hz.centerX, hz.centerY, 0.48, 0.65, 0.16, 0.06, Math.PI / 4);
          this.batches.push('errorCross', hz.centerX, hz.centerY, 0.48, 0.65, 0.16, 0.06, -Math.PI / 4);
        } else if (hz.kind === 'loading-circle') {
          const d = CONTENT.hazards.loadingCircle.visualRadius * 1.4;
          this.batches.push('loadingCircle', hz.centerX, hz.centerY, 0, d, d, 0.9, hz.angle);
        } else {
          const cfg = CONTENT.hazards.swingingCursor;
          this.batches.push(
            'swingingCursor',
            hz.centerX,
            hz.centerY,
            0,
            cfg.visualW,
            cfg.visualH,
            0.7,
            hz.angle,
          );
          const midX = (hz.anchorX + hz.centerX) / 2;
          const midY = (cfg.pivotHeight + hz.centerY) / 2;
          this.batches.push(
            'cursorRope',
            midX,
            midY,
            0,
            0.08,
            cfg.ropeLength,
            0.08,
            hz.angle,
          );
        }
      }

      for (let i = 0; i < chunk.checkmarkCount; i += 1) {
        const mark = chunk.checkmarks[i];
        if (!mark.active || mark.collected) continue;
        const bob = Math.sin(simTime * 4 + mark.x) * 0.08;
        this.batches.push(
          'checkmark',
          mark.x,
          mark.y + bob,
          0,
          0.45,
          0.45,
          0.25,
          Math.PI / 4 + Math.sin(simTime * CONTENT.checkmark.spinSpeedRad) * 0.2,
        );
      }

      if (chunk.hasCheckpoint) {
        const flagH = OBSTACLES.checkpoint.flagHeight;
        this.batches.push(
          'cpPole',
          chunk.checkpointFlagX,
          chunk.checkpointFlagY + flagH / 2,
          -1.6,
          0.14,
          flagH,
          0.14,
        );
        this.batches.push(
          'cpFlag',
          chunk.checkpointFlagX + 0.45,
          chunk.checkpointFlagY + flagH - 0.3,
          -1.6,
          0.8,
          0.5,
          0.12,
          0,
          chunk.checkpointClaimed ? PALETTE.checkpointClaimed : PALETTE.checkpointFlag,
        );
      }
    }

    this.batches.endFrame();
  }

  dispose(): void {
    this.slabGeometry.dispose();
    this.slabMaterial.dispose();
    this.seamGeometry.dispose();
    this.seamMaterial.dispose();
    this.boxGeo.dispose();
    this.cylinderGeo.dispose();
    this.torusGeo.dispose();
    this.pbPoleMat.dispose();
    this.pbFlagMat.dispose();
    this.batches.dispose();
  }
}
