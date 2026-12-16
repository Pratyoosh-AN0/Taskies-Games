import * as THREE from 'three';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';

export class PlayerView {
  readonly mesh: THREE.Mesh;
  private readonly geometry: THREE.BoxGeometry;
  private readonly material: THREE.MeshStandardMaterial;

  constructor() {
    this.geometry = new THREE.BoxGeometry(
      PHYSICS.playerWidth,
      PHYSICS.playerHeight,
      PHYSICS.playerWidth,
    );
    this.material = new THREE.MeshStandardMaterial({
      color: PALETTE.brand,
      roughness: 0.55,
      metalness: 0,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'player-cube';
    this.mesh.frustumCulled = false;
  }

  update(x: number, y: number): void {
    this.mesh.position.set(x, y, 0);
  }
}
