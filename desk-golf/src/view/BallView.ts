import * as THREE from 'three';
import { PHYSICS } from '../data/physics';
import { PALETTE } from '../data/palette';
import { WORLD } from '../data/world';

export interface AimVisual {
  active: boolean;
  dirX: number;
  dirZ: number;
  pull: number;
}

/**
 * The rolling ball plus the drag-aim indicator: an arrow pointing in the shot
 * direction whose length tracks pull distance, and a flat power ring around
 * the ball. Both shift from green (low power) to red (full power).
 */
export class BallView {
  readonly group = new THREE.Group();
  private readonly ball: THREE.Mesh;
  private readonly aimArrow: THREE.ArrowHelper;
  private readonly powerRing: THREE.Mesh;
  private readonly ringMaterial: THREE.MeshLambertMaterial;
  private readonly aimColor = new THREE.Color();
  private readonly green = new THREE.Color(PALETTE.felt);
  private readonly red = new THREE.Color(PALETTE.flag);
  private readonly dir = new THREE.Vector3();

  constructor() {
    this.ball = new THREE.Mesh(
      new THREE.SphereGeometry(PHYSICS.ballRadius, 32, 24),
      new THREE.MeshLambertMaterial({ color: PALETTE.paper }),
    );
    this.ball.position.set(WORLD.tee.x, PHYSICS.ballRadius, WORLD.tee.z);
    this.group.add(this.ball);

    this.aimArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 0, -1),
      new THREE.Vector3(),
      1,
      0x2fae7a,
    );
    this.aimArrow.visible = false;
    this.group.add(this.aimArrow);

    this.ringMaterial = new THREE.MeshLambertMaterial({ color: PALETTE.felt });
    this.powerRing = new THREE.Mesh(
      new THREE.TorusGeometry(PHYSICS.ballRadius + 0.24, 0.03, 8, 48),
      this.ringMaterial,
    );
    this.powerRing.rotation.x = Math.PI / 2;
    this.powerRing.visible = false;
    this.group.add(this.powerRing);
  }

  update(x: number, z: number, aim: AimVisual | null): void {
    this.ball.position.set(x, PHYSICS.ballRadius, z);

    const active = aim !== null && aim.active && aim.pull > 0;
    this.aimArrow.visible = active;
    this.powerRing.visible = active;
    if (!active) return;

    const length = Math.hypot(aim.dirX, aim.dirZ);
    if (length > 1e-6) {
      this.dir.set(aim.dirX / length, 0, aim.dirZ / length);
    } else {
      this.dir.set(0, 0, -1);
    }

    const powerFraction = Math.min(1, Math.max(0, aim.pull / PHYSICS.maxPull));
    this.aimColor.lerpColors(this.green, this.red, powerFraction);

    const displayLength = Math.max(0.05, aim.pull);
    const headLength = Math.min(displayLength * 0.3, 0.25);
    this.aimArrow.position.set(x, PHYSICS.ballRadius, z);
    this.aimArrow.setDirection(this.dir);
    this.aimArrow.setLength(displayLength, headLength, 0.06);
    this.aimArrow.setColor(this.aimColor);

    this.powerRing.position.set(x, PHYSICS.ballRadius, z);
    this.ringMaterial.color.copy(this.aimColor);
  }
}
