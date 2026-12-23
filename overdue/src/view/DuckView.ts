import * as THREE from 'three';
import type { ClimbSim } from '../sim/ClimbSim.ts';
import { TUNING as T } from '../data/tuning.ts';
import { Parts } from './MountainView.ts';

const PENCIL_Z = 0.68;

/** The duck, its tie, and the pencil it holds eraser-first. */
export class DuckView {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly lids: THREE.Mesh;
  private readonly wing: THREE.Mesh;
  private readonly pencil: THREE.Mesh;
  private readonly aim: THREE.Mesh;
  private lean = 0;
  private squash = 0;
  private squashV = 0;
  private blink = 2;
  private face = 1;

  constructor() {
    const rubber = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.25 });
    const y = '#ffc91f', o = '#ff7a1a';
    const b = new Parts();
    const torso = new THREE.SphereGeometry(0.5, 32, 22);
    const p = torso.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      // Flat belly, and a tail pulled out of the back
      const x = p.getX(i), yy = p.getY(i), tail = Math.max(0, -x - 0.2);
      p.setXYZ(i, x * 1.06, Math.max(-0.44, yy * 0.86 - 0.04) + tail * tail * 2.1, p.getZ(i) * (1 - tail * 0.9));
    }
    torso.computeVertexNormals();
    b.add(torso, y).add(new THREE.CylinderGeometry(0.3, 0.33, 0.05, 24), '#e8a900', 0, -0.47, 0);
    // Intern's tie
    b.add(new THREE.ConeGeometry(0.085, 0.13, 4), '#c8323c', 0.36, 0.13, 0.27, 0, 0.8, Math.PI).add(new THREE.ConeGeometry(0.115, 0.4, 4), '#d63b46', 0.43, -0.1, 0.28, -0.05, 0.8, 0.12);
    const torsoMesh = new THREE.Mesh(b.bake(), rubber);
    torsoMesh.castShadow = true;
    this.body.add(torsoMesh);

    b.add(new THREE.SphereGeometry(0.33, 28, 20), y, 0, 0, 0)
      .add(new THREE.SphereGeometry(0.17, 18, 12).scale(1.25, 0.42, 1.0), o, 0.36, -0.03, 0)
      .add(new THREE.SphereGeometry(0.15, 18, 12).scale(1.15, 0.36, 0.9), '#e8650e', 0.33, -0.11, 0)
      .add(new THREE.SphereGeometry(0.1, 10, 8).scale(0.6, 1, 0.6), y, -0.05, 0.36, 0, 0, 0, 0.5)
      .add(new THREE.SphereGeometry(0.105, 18, 14), '#ffffff', 0.17, 0.1, 0.23).add(new THREE.SphereGeometry(0.105, 18, 14), '#ffffff', 0.17, 0.1, -0.23)
      .add(new THREE.SphereGeometry(0.062, 14, 10), '#15171c', 0.235, 0.1, 0.285).add(new THREE.SphereGeometry(0.062, 14, 10), '#15171c', 0.235, 0.1, -0.285)
      .add(new THREE.SphereGeometry(0.02, 8, 6), '#ffffff', 0.265, 0.135, 0.33);
    const headMesh = new THREE.Mesh(b.bake(), rubber);
    headMesh.castShadow = true;
    this.head.add(headMesh);
    b.add(new THREE.SphereGeometry(0.115, 16, 10, 0, 6.3, 0, 1.7), '#f0b400', 0.17, 0.1, 0.23).add(new THREE.SphereGeometry(0.115, 16, 10, 0, 6.3, 0, 1.7), '#f0b400', 0.17, 0.1, -0.23);
    this.lids = new THREE.Mesh(b.bake(), rubber);
    this.head.add(this.lids);
    this.head.position.set(0.16, 0.52, 0);
    this.body.add(this.head);

    this.wing = new THREE.Mesh(b.add(new THREE.SphereGeometry(0.2, 18, 12).scale(1.5, 0.62, 0.55).translate(0.14, 0, 0), '#ffb80a').bake(), rubber);
    this.wing.castShadow = true;
    this.group.add(this.body, this.wing);

    // Pencil: eraser at the origin, body trailing along -x
    const L = 2.75;
    b.add(new THREE.SphereGeometry(T.tipRadius, 18, 12), '#ff8f9f').add(new THREE.CylinderGeometry(T.tipRadius, T.tipRadius, 0.2, 18).rotateZ(Math.PI / 2), '#ff8f9f', -0.1)
      .add(new THREE.CylinderGeometry(0.175, 0.175, 0.26, 18).rotateZ(Math.PI / 2), '#cfd4da', -0.32)
      .add(new THREE.CylinderGeometry(0.182, 0.182, 0.04, 18).rotateZ(Math.PI / 2), '#8d949d', -0.27).add(new THREE.CylinderGeometry(0.182, 0.182, 0.04, 18).rotateZ(Math.PI / 2), '#8d949d', -0.37)
      .add(new THREE.CylinderGeometry(0.13, 0.13, L - 0.9, 6).rotateZ(Math.PI / 2), '#3fb68b', -0.45 - (L - 0.9) / 2)
      .add(new THREE.CylinderGeometry(0.128, 0.03, 0.34, 6).rotateZ(-Math.PI / 2), '#edcfa0', -L + 0.28).add(new THREE.ConeGeometry(0.035, 0.12, 6).rotateZ(Math.PI / 2), '#2b2f36', -L + 0.06);
    this.pencil = new THREE.Mesh(b.bake(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }));
    this.pencil.castShadow = true;
    this.group.add(this.pencil);

    this.aim = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.145, 24), new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.55, depthTest: false }));
    this.aim.renderOrder = 9;
    this.group.add(this.aim);
  }

  land(speed: number): void { this.squashV -= Math.min(9, speed * 0.75); }

  update(sim: ClimbSim, dt: number, showAim: boolean): void {
    const dx = sim.tx - sim.bx, dy = sim.ty - sim.by, a = Math.atan2(dy, dx);
    // Turn to face the pencil, with a dead zone so it does not flicker overhead
    if (dx > 0.35) this.face = 1; else if (dx < -0.35) this.face = -1;
    const k = 1 - Math.exp(-dt * 12);
    const goal = THREE.MathUtils.clamp(-sim.bvx * 0.035 - sim.armX * 0.0035, -0.5, 0.5);
    this.lean += (goal - this.lean) * k;
    this.squashV += (-this.squash * 420 - this.squashV * 17) * Math.min(dt, 0.03);
    this.squash = THREE.MathUtils.clamp(this.squash + this.squashV * Math.min(dt, 0.03), -0.38, 0.3);

    this.body.position.set(sim.bx, sim.by + this.squash * 0.35, 0);
    const turn = this.face > 0 ? 0.32 : Math.PI - 0.32;
    this.body.rotation.set(0, THREE.MathUtils.lerp(this.body.rotation.y, -turn, k), this.lean);
    this.body.rotation.order = 'ZYX';
    this.body.scale.set(1 - this.squash * 0.5, 1 + this.squash, 1 - this.squash * 0.5);
    this.head.rotation.z = THREE.MathUtils.clamp(this.face > 0 ? a : Math.atan2(dy, -dx), -0.55, 0.75) * 0.7;
    this.blink -= dt;
    if (this.blink < 0) this.blink = 1.6 + ((sim.time * 7.3) % 3);
    const scared = sim.bvy < -9;
    this.lids.visible = this.blink < 0.11 && !scared;

    this.pencil.position.set(sim.tx, sim.ty, PENCIL_Z);
    this.pencil.rotation.z = a;
    this.pencil.rotation.x = 0;
    this.wing.position.set(sim.bx + Math.cos(a) * 0.12, sim.by + 0.02 + Math.sin(a) * 0.12, 0.5);
    this.wing.rotation.z = a;
    this.aim.visible = showAim;
    this.aim.position.set(sim.bx + sim.aimX, sim.by + sim.aimY, PENCIL_Z + 0.2);
  }
}
