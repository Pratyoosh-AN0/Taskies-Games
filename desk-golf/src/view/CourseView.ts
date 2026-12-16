import * as THREE from 'three';
import { PALETTE } from '../data/palette';
import { WORLD } from '../data/world';

/**
 * Static course for Desk Golf Phase 1: a flat felt rectangle, four wooden
 * walls and a dark cup. The felt top sits at y = 0; the ball rolls on it.
 */
export class CourseView {
  readonly group = new THREE.Group();

  constructor() {
    const felt = new THREE.Mesh(
      new THREE.BoxGeometry(WORLD.halfWidth * 2, WORLD.feltThickness, WORLD.halfDepth * 2),
      new THREE.MeshLambertMaterial({ color: PALETTE.felt }),
    );
    felt.position.y = -WORLD.feltThickness / 2;
    this.group.add(felt);

    const wallMaterial = new THREE.MeshLambertMaterial({ color: PALETTE.wood });
    const wallLengthX = WORLD.halfWidth * 2 + WORLD.wallThickness * 2;
    const wallLengthZ = WORLD.halfDepth * 2 + WORLD.wallThickness * 2;
    const wallY = WORLD.wallHeight / 2;

    const left = new THREE.Mesh(
      new THREE.BoxGeometry(WORLD.wallThickness, WORLD.wallHeight, wallLengthZ),
      wallMaterial,
    );
    left.position.set(-WORLD.halfWidth, wallY, 0);
    this.group.add(left);

    const right = new THREE.Mesh(
      new THREE.BoxGeometry(WORLD.wallThickness, WORLD.wallHeight, wallLengthZ),
      wallMaterial,
    );
    right.position.set(WORLD.halfWidth, wallY, 0);
    this.group.add(right);

    const far = new THREE.Mesh(
      new THREE.BoxGeometry(wallLengthX, WORLD.wallHeight, WORLD.wallThickness),
      wallMaterial,
    );
    far.position.set(0, wallY, -WORLD.halfDepth);
    this.group.add(far);

    const near = new THREE.Mesh(
      new THREE.BoxGeometry(wallLengthX, WORLD.wallHeight, WORLD.wallThickness),
      wallMaterial,
    );
    near.position.set(0, wallY, WORLD.halfDepth);
    this.group.add(near);

    const cup = new THREE.Mesh(
      new THREE.CircleGeometry(WORLD.cupVisualRadius, 32),
      new THREE.MeshBasicMaterial({ color: PALETTE.ink }),
    );
    cup.rotation.x = -Math.PI / 2;
    cup.position.set(WORLD.cup.x, 0.002, WORLD.cup.z);
    this.group.add(cup);
  }
}
