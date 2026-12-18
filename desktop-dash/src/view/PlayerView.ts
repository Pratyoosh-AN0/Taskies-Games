import * as THREE from 'three';
import { BlobShadow } from '@shell/three';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import type { PlayerSkin } from '../data/skins';

export interface PlayerVisualState {
  overdrive: boolean;
  postGrace: boolean;
  simTime: number;
  supportY: number | null;
  ghostX: number;
  ghostY: number;
  ghostVisible: boolean;
  dt: number;
}

export class PlayerView {
  readonly group = new THREE.Group();
  readonly mesh: THREE.Group;
  private readonly feetPivot = new THREE.Group();
  private readonly bodyGeo: THREE.CapsuleGeometry;
  private readonly eyeGeo: THREE.BoxGeometry;
  private readonly bodyMat: THREE.MeshStandardMaterial;
  private readonly eyeMat: THREE.MeshBasicMaterial;
  private readonly ghostGeo: THREE.CapsuleGeometry;
  private readonly ghostMesh: THREE.Mesh;
  private readonly ghostMaterial: THREE.MeshBasicMaterial;
  private readonly shadow: BlobShadow;

  private skinColor: number = PALETTE.brand;
  private eyeColor: number = PALETTE.ink;
  private scaleX = 1;
  private scaleY = 1;
  private scaleZ = 1;

  constructor() {
    this.mesh = new THREE.Group();
    this.mesh.name = 'player-blob';

    // Feet-anchored pivot at y = -halfHeight so squash/stretch never floats or sinks.
    const halfH = PHYSICS.playerHeight / 2;
    this.feetPivot.position.set(0, -halfH, 0);
    this.mesh.add(this.feetPivot);

    this.bodyGeo = new THREE.CapsuleGeometry(0.32, 0.16, 6, 14);
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: this.skinColor,
      roughness: 0.45,
      metalness: 0,
    });
    const body = new THREE.Mesh(this.bodyGeo, this.bodyMat);
    body.position.set(0, halfH, 0);
    body.frustumCulled = false;

    this.eyeGeo = new THREE.BoxGeometry(0.08, 0.13, 0.08);
    this.eyeMat = new THREE.MeshBasicMaterial({ color: this.eyeColor });
    const eyeL = new THREE.Mesh(this.eyeGeo, this.eyeMat);
    eyeL.position.set(0.24, halfH + 0.09, 0.11);
    const eyeR = new THREE.Mesh(this.eyeGeo, this.eyeMat);
    eyeR.position.set(0.24, halfH + 0.09, -0.11);

    this.feetPivot.add(body, eyeL, eyeR);

    this.ghostGeo = new THREE.CapsuleGeometry(0.3, 0.14, 4, 10);
    this.ghostMaterial = new THREE.MeshBasicMaterial({
      color: PALETTE.ghost,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    this.ghostMesh = new THREE.Mesh(this.ghostGeo, this.ghostMaterial);
    this.ghostMesh.name = 'ghost-blob';
    this.ghostMesh.frustumCulled = false;
    this.ghostMesh.visible = false;

    this.shadow = new BlobShadow({
      radius: 0.45,
      color: PALETTE.ink,
      baseOpacity: 0.28,
    });

    this.group.add(this.shadow.mesh, this.ghostMesh, this.mesh);
  }

  setSkin(skin: PlayerSkin): void {
    this.skinColor = skin.bodyColor;
    this.eyeColor = skin.eyeColor;
    this.bodyMat.color.setHex(this.skinColor);
    this.eyeMat.color.setHex(this.eyeColor);
  }

  triggerJumpStretch(isDouble = false): void {
    this.scaleX = isDouble ? 0.85 : 0.82;
    this.scaleY = isDouble ? 1.2 : 1.24;
    this.scaleZ = isDouble ? 0.85 : 0.82;
  }

  triggerLandSquash(isSlam = false): void {
    this.scaleX = isSlam ? 1.34 : 1.24;
    this.scaleY = isSlam ? 0.66 : 0.76;
    this.scaleZ = isSlam ? 1.34 : 1.24;
  }

  resetScale(): void {
    this.scaleX = 1;
    this.scaleY = 1;
    this.scaleZ = 1;
    this.feetPivot.scale.set(1, 1, 1);
  }

  getScale(): { x: number; y: number; z: number } {
    return { x: this.scaleX, y: this.scaleY, z: this.scaleZ };
  }

  update(x: number, y: number, visual?: PlayerVisualState): void {
    this.mesh.position.set(x, y, 0);

    const dt = visual?.dt ?? 1 / 60;
    const recover = 1 - Math.exp(-14 * Math.max(0, dt));
    this.scaleX += (1 - this.scaleX) * recover;
    this.scaleY += (1 - this.scaleY) * recover;
    this.scaleZ += (1 - this.scaleZ) * recover;
    this.feetPivot.scale.set(this.scaleX, this.scaleY, this.scaleZ);

    if (!visual) {
      this.shadow.update(x, 0, y - PHYSICS.playerHeight / 2, true);
      this.ghostMesh.visible = false;
      return;
    }

    if (visual.overdrive) {
      this.bodyMat.color.setHex(PALETTE.overdrive);
      this.mesh.visible = true;
    } else if (visual.postGrace) {
      this.bodyMat.color.setHex(this.skinColor);
      this.mesh.visible = Math.floor(visual.simTime * 20) % 2 === 0;
    } else {
      this.bodyMat.color.setHex(this.skinColor);
      this.mesh.visible = true;
    }

    const bottomY = y - PHYSICS.playerHeight / 2;
    const heightAbove = visual.supportY !== null ? bottomY - visual.supportY : 0;
    this.shadow.update(x, visual.supportY, heightAbove, true);

    this.ghostMesh.visible = visual.ghostVisible;
    if (visual.ghostVisible) {
      this.ghostMesh.position.set(visual.ghostX, visual.ghostY, -0.35);
    }
  }

  dispose(): void {
    this.bodyGeo.dispose();
    this.eyeGeo.dispose();
    this.bodyMat.dispose();
    this.eyeMat.dispose();
    this.ghostGeo.dispose();
    this.ghostMaterial.dispose();
    this.shadow.dispose();
  }
}
