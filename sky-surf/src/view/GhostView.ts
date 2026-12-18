import * as THREE from 'three';
import type { GhostSample } from '../sim/GhostRecorder';

export class GhostView {
  readonly group = new THREE.Group();
  private visiblePref = true;

  constructor() {
    const orbGeo = new THREE.SphereGeometry(0.42, 16, 12);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);

    const finGeo = new THREE.BoxGeometry(1.1, 0.1, 0.44);
    const finMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.position.set(0, -0.05, 0.05);

    this.group.add(orb, fin);
    this.group.visible = false;
  }

  setVisiblePref(visible: boolean): void {
    this.visiblePref = visible;
    if (!visible) {
      this.group.visible = false;
    }
  }

  isVisiblePref(): boolean {
    return this.visiblePref;
  }

  update(sample: GhostSample | null): void {
    if (!this.visiblePref || !sample) {
      this.group.visible = false;
      return;
    }
    this.group.visible = true;
    this.group.position.set(sample.x, sample.y, sample.z);
    this.group.rotation.set(0, sample.yaw, 0);
  }
}
