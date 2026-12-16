import * as THREE from 'three';
import { PALETTE } from '../data/palette';
import { WORLD } from '../data/world';

export class WorldView {
  readonly group = new THREE.Group();
  private readonly slab: THREE.Mesh;
  private readonly seams: THREE.InstancedMesh;
  private readonly seamGeometry: THREE.BoxGeometry;
  private readonly seamMaterial: THREE.MeshStandardMaterial;
  private readonly slabGeometry: THREE.BoxGeometry;
  private readonly slabMaterial: THREE.MeshStandardMaterial;

  constructor() {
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
      matrix.makeTranslation(
        x,
        WORLD.groundLevel + WORLD.seamHeight / 2,
        0,
      );
      this.seams.setMatrixAt(index, matrix);
    }
    this.seams.instanceMatrix.needsUpdate = true;
    this.group.add(this.seams);
  }

  update(cameraCenterX: number): void {
    this.group.position.x =
      Math.round(cameraCenterX / WORLD.seamSpacing) * WORLD.seamSpacing;
  }
}
