import * as THREE from 'three';
import { TOWER_ORDER, type TowerId } from '../data/towers';
import { createTowerPreviewMesh } from './TowerView';

const MAX_MERGE_HIGHLIGHTS = 24;

export class PreviewView {
  readonly group = new THREE.Group();
  private readonly ghosts: Record<TowerId, THREE.Group>;
  private readonly ringGroup = new THREE.Group();
  private readonly mergeMesh: THREE.InstancedMesh;
  private readonly mergePositions: { x: number; z: number }[] = [];
  private readonly dummy = new THREE.Object3D();
  private readonly zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor() {
    const ghosts = {} as Record<TowerId, THREE.Group>;
    for (const id of TOWER_ORDER) {
      const g = createTowerPreviewMesh(id);
      g.visible = false;
      this.group.add(g);
      ghosts[id] = g;
    }
    this.ghosts = ghosts;

    // Unit-radius ring scaled dynamically to tower range (bright cream/gold contrast over dark grass)
    const ringGeo = new THREE.RingGeometry(0.955, 1.0, 48);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfdf6e7,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.128;

    const fillGeo = new THREE.CircleGeometry(1.0, 48);
    fillGeo.rotateX(-Math.PI / 2);
    const fillMat = new THREE.MeshBasicMaterial({
      color: 0xffc857,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const fill = new THREE.Mesh(fillGeo, fillMat);
    fill.position.y = 0.12;

    this.ringGroup.add(ring, fill);
    this.group.add(this.ringGroup);
    this.group.visible = false;

    // Merge partner highlight rings live at world origin independently of selection ring
    const mGeo = new THREE.RingGeometry(0.36, 0.48, 24);
    mGeo.rotateX(-Math.PI / 2);
    const mMat = new THREE.MeshBasicMaterial({
      color: 0xffc857,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.mergeMesh = new THREE.InstancedMesh(mGeo, mMat, MAX_MERGE_HIGHLIGHTS);
    this.mergeMesh.frustumCulled = false;
    for (let i = 0; i < MAX_MERGE_HIGHLIGHTS; i += 1) {
      this.mergeMesh.setMatrixAt(i, this.zeroMatrix);
    }
    this.mergeMesh.instanceMatrix.needsUpdate = true;
    this.mergeMesh.visible = false;
  }

  get mergeHighlightMesh(): THREE.InstancedMesh {
    return this.mergeMesh;
  }

  showBuild(x: number, z: number, towerId: TowerId, range: number): void {
    this.group.position.set(x, 0, z);
    this.ringGroup.scale.set(range, 1, range);
    for (const id of TOWER_ORDER) {
      this.ghosts[id].visible = id === towerId;
    }
    this.group.visible = true;
  }

  showInspect(x: number, z: number, range: number): void {
    this.group.position.set(x, 0, z);
    this.ringGroup.scale.set(range, 1, range);
    for (const id of TOWER_ORDER) {
      this.ghosts[id].visible = false;
    }
    this.group.visible = true;
  }

  showMergeHighlights(coords: { x: number; z: number }[]): void {
    this.mergePositions.length = 0;
    for (let i = 0; i < Math.min(MAX_MERGE_HIGHLIGHTS, coords.length); i += 1) {
      this.mergePositions.push(coords[i]);
    }
    this.mergeMesh.visible = this.mergePositions.length > 0;
    this.updateMergeHighlights(0, true);
  }

  clearMergeHighlights(): void {
    this.mergePositions.length = 0;
    this.mergeMesh.visible = false;
    for (let i = 0; i < MAX_MERGE_HIGHLIGHTS; i += 1) {
      this.mergeMesh.setMatrixAt(i, this.zeroMatrix);
    }
    this.mergeMesh.instanceMatrix.needsUpdate = true;
  }

  updateMergeHighlights(elapsed: number, reducedMotion: boolean): void {
    if (this.mergePositions.length === 0) return;
    const pulse = reducedMotion ? 1.0 : 0.94 + Math.sin(elapsed * 7) * 0.1;
    for (let i = 0; i < MAX_MERGE_HIGHLIGHTS; i += 1) {
      if (i < this.mergePositions.length) {
        const p = this.mergePositions[i];
        this.dummy.position.set(p.x, 0.145, p.z);
        this.dummy.rotation.set(0, 0, 0);
        this.dummy.scale.set(pulse, 1, pulse);
        this.dummy.updateMatrix();
        this.mergeMesh.setMatrixAt(i, this.dummy.matrix);
      } else {
        this.mergeMesh.setMatrixAt(i, this.zeroMatrix);
      }
    }
    this.mergeMesh.instanceMatrix.needsUpdate = true;
  }

  hide(): void {
    this.group.visible = false;
    this.clearMergeHighlights();
  }
}
