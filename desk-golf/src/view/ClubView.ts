import * as THREE from 'three';
import type { Club } from '../sim/GolfSim';

const LENGTH = 2.5;

/** The club behind the ball. It draws back as you pull and swings through when you let go. */
export class ClubView {
  readonly group = new THREE.Group();
  private readonly pivot = new THREE.Group();
  private readonly heads: Record<Club, THREE.Mesh>;
  private angle = 0;
  private swing = -1;
  private from = 0;
  /** Drawn invisibly small for the first frames, so the first aim does not stall on a GPU upload. */
  private warm = 3;

  constructor() {
    const steel = new THREE.MeshStandardMaterial({ color: '#cfd5dc', roughness: 0.25, metalness: 0.55 });
    const grip = new THREE.MeshStandardMaterial({ color: '#24272d', roughness: 0.8 });
    this.pivot.position.y = LENGTH;
    // The shaft leans towards the player's side, as if someone were standing beside the ball
    const lean = 0.34, L = LENGTH / Math.cos(lean);
    const shaft = new THREE.Group();
    shaft.position.y = -LENGTH + 0.06;
    shaft.rotation.x = lean;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, L * 0.74, 10).translate(0, L * 0.37, 0), steel);
    const hand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, L * 0.28, 12).translate(0, L * 0.86, 0), grip);
    rod.castShadow = hand.castShadow = true;
    shaft.add(rod, hand);
    const putter = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.17, 0.62), steel);
    putter.position.set(0, -LENGTH + 0.12, -0.08);
    const face = new THREE.Shape([new THREE.Vector2(-0.22, 0), new THREE.Vector2(0.24, 0), new THREE.Vector2(0.27, 0.4), new THREE.Vector2(-0.12, 0.2)]);
    const wedge = new THREE.Mesh(new THREE.ExtrudeGeometry(face, { depth: 0.06, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 }).rotateY(Math.PI / 2).rotateZ(0.75).translate(-0.02, 0, 0.1), steel);
    wedge.position.set(0, -LENGTH + 0.05, 0);
    putter.castShadow = wedge.castShadow = true;
    this.heads = { putter, chip: wedge };
    this.pivot.add(shaft, putter, wedge);
    this.group.add(this.pivot);
    this.group.scale.setScalar(0.001);
  }

  /** Called on release; the follow-through plays while the ball is already on its way. */
  strike(): void {
    this.from = this.angle;
    this.swing = 0;
  }

  update(dt: number, club: Club, ball: { x: number; y: number; z: number }, aim: { dirX: number; dirZ: number; pull: number } | null): void {
    if (this.warm > 0) {
      this.warm -= 1;
      this.group.position.set(ball.x, ball.y, ball.z);
      return;
    }
    this.heads.putter.visible = club === 'putter';
    this.heads.chip.visible = club === 'chip';
    if (this.swing >= 0) {
      this.swing += dt;
      const t = Math.min(1, this.swing / 0.2), ease = t * t * (3 - 2 * t);
      this.pivot.rotation.z = this.from + (0.62 - this.from) * ease;
      const out = Math.max(0, (this.swing - 0.34) / 0.2);
      this.group.scale.setScalar(Math.max(0.001, 1 - out));
      if (out >= 1) {
        this.swing = -1;
        this.group.visible = false;
      }
      return;
    }
    this.group.visible = aim !== null;
    if (!aim) return;
    this.group.scale.setScalar(1);
    this.group.position.set(ball.x - aim.dirX * 0.32, ball.y, ball.z - aim.dirZ * 0.32);
    this.group.rotation.y = Math.atan2(-aim.dirZ, aim.dirX);
    const goal = -(0.05 + aim.pull * (club === 'chip' ? 0.95 : 0.6));
    this.angle += (goal - this.angle) * (1 - Math.exp(-dt * 18));
    this.pivot.rotation.z = this.angle;
  }
}
