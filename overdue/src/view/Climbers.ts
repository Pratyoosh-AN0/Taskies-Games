import * as THREE from 'three';
import type { ClimbSim } from '../sim/ClimbSim.ts';
import { HAMSTER, MOUSE, TUNING as T, type Character } from '../data/tuning.ts';
import { Parts } from './MountainView.ts';

const FRONT_Z = 0.68;

/** What the view needs to show about the player's input this frame. */
export interface AimHint {
  /** Show the aim marker (touch control for the noodle; always for hamster pulls and mouse aim). */
  show: boolean;
}

export interface ClimberView {
  readonly group: THREE.Group;
  land(speed: number): void;
  update(sim: ClimbSim, dt: number, hint: AimHint): void;
  dispose(): void;
}

const rubber = () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.4, clearcoatRoughness: 0.3 });
const plain = (rough = 0.5) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough });

/** Squash and stretch on landing, shared by all three. */
class Squash {
  value = 0;
  private v = 0;
  kick(speed: number): void { this.v -= Math.min(9, speed * 0.75); }
  step(dt: number): number {
    const h = Math.min(dt, 0.03);
    this.v += (-this.value * 420 - this.v * 17) * h;
    this.value = THREE.MathUtils.clamp(this.value + this.v * h, -0.38, 0.3);
    return this.value;
  }
}

function eyes(p: Parts, x: number, y: number, z: number, r: number, gap: number): void {
  for (const s of [-1, 1]) {
    p.add(new THREE.SphereGeometry(r, 16, 12), '#ffffff', x, y, z + s * gap)
      .add(new THREE.SphereGeometry(r * 0.58, 12, 10), '#15171c', x + r * 0.62, y, z + s * (gap + r * 0.45));
  }
  p.add(new THREE.SphereGeometry(r * 0.2, 8, 6), '#ffffff', x + r * 0.95, y + r * 0.3, z + gap + r * 0.7);
}

function disposeGroup(g: THREE.Object3D): void {
  g.traverse((o) => {
    if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
      o.geometry.dispose();
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.dispose();
    }
  });
}

// ------------------------------------------------------------------ noodle cup

/** A cup of instant noodles with a face, holding a fork it climbs with. */
class NoodleView implements ClimberView {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly fork: THREE.Mesh;
  private readonly aim: THREE.Mesh;
  private readonly lids: THREE.Mesh;
  private readonly steam: THREE.Mesh;
  private readonly squash = new Squash();
  private lean = 0;
  private face = 1;
  private blink = 2;

  constructor() {
    const p = new Parts();
    // Paper cup, wider at the top, with a red band and a peeled-back lid
    const cup = new THREE.LatheGeometry([[0, -0.47], [0.36, -0.47], [0.38, -0.44], [0.47, 0.34], [0.5, 0.38], [0.5, 0.42], [0.46, 0.42], [0.44, 0.36]].map(([x, y]) => new THREE.Vector2(x, y)), 32);
    p.add(cup, '#fbf6ec').add(new THREE.CylinderGeometry(0.455, 0.425, 0.24, 32, 1, true), '#d8402f', 0, 0.02, 0)
      .add(new THREE.CylinderGeometry(0.462, 0.432, 0.05, 32, 1, true), '#f2c14e', 0, 0.16, 0)
      .add(new THREE.CircleGeometry(0.44, 28), '#f3c675', 0, 0.37, 0, -Math.PI / 2);
    // Noodles: a tangle of short tubes poking above the rim
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7, r = 0.12 + (i % 3) * 0.1;
      p.add(new THREE.TorusGeometry(0.09, 0.025, 6, 12, Math.PI), '#f6d38a', Math.cos(a) * r, 0.39, Math.sin(a) * r, Math.PI / 2, 0, a);
    }
    p.add(new THREE.BoxGeometry(0.16, 0.012, 0.12), '#7fb069', 0.12, 0.4, -0.15).add(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 12), '#f08a8a', -0.15, 0.405, 0.12);
    // Lid flap, folded back
    p.add(new THREE.CircleGeometry(0.42, 24, 0, Math.PI).scale(1, 1, 1), '#e9e3d6', -0.3, 0.62, 0, 0, Math.PI / 2, -1.25);
    eyes(p, 0.36, -0.08, 0, 0.085, 0.14);
    p.add(new THREE.TorusGeometry(0.06, 0.016, 6, 12, Math.PI), '#4a2a18', 0.45, -0.25, 0, 0, Math.PI / 2, Math.PI);
    const cupMesh = new THREE.Mesh(p.bake(), plain(0.55));
    cupMesh.castShadow = true;
    cupMesh.rotation.y = -Math.PI / 2;
    this.body.add(cupMesh);
    for (const s of [-1, 1]) p.add(new THREE.SphereGeometry(0.095, 12, 8, 0, 6.3, 0, 1.6), '#efe7d6', 0.36, -0.07, s * 0.14);
    this.lids = new THREE.Mesh(p.bake(), plain(0.6));
    this.lids.rotation.y = -Math.PI / 2;
    this.body.add(this.lids);
    // A wisp of steam
    this.steam = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 16, Math.PI * 1.5), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 }));
    this.steam.position.set(0.05, 0.75, 0);
    this.body.add(this.steam);
    this.group.add(this.body);

    // Fork: tine tips at the origin, handle trailing along -x
    const L = 2.7;
    for (const z of [-0.105, -0.035, 0.035, 0.105]) p.add(new THREE.CylinderGeometry(0.022, 0.03, 0.5, 6).rotateZ(Math.PI / 2), '#d7dce2', -0.25, 0, z);
    p.add(new THREE.SphereGeometry(T.tipRadius * 0.55, 10, 8).scale(1, 0.4, 1.3), '#cfd5dc', -0.02, 0, 0)
      .add(new THREE.BoxGeometry(0.22, 0.05, 0.27), '#cfd5dc', -0.58, 0, 0)
      .add(new THREE.CylinderGeometry(0.06, 0.13, 0.3, 10).rotateZ(Math.PI / 2).scale(1, 0.45, 1), '#cfd5dc', -0.82, 0, 0)
      .add(new THREE.CylinderGeometry(0.07, 0.055, L - 1.0, 10).rotateZ(Math.PI / 2).scale(1, 0.5, 1), '#bfc6ce', -0.97 - (L - 1.0) / 2, 0, 0)
      .add(new THREE.CylinderGeometry(0.085, 0.085, 0.5, 12).rotateZ(Math.PI / 2), '#e2564a', -L + 0.3, 0, 0);
    this.fork = new THREE.Mesh(p.bake(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.6 }));
    this.fork.castShadow = true;
    this.group.add(this.fork);

    this.aim = aimRing();
    this.group.add(this.aim);
  }

  land(speed: number): void { this.squash.kick(speed); }

  update(sim: ClimbSim, dt: number, hint: AimHint): void {
    const dx = sim.tx - sim.bx, dy = sim.ty - sim.by, a = Math.atan2(dy, dx);
    if (dx > 0.35) this.face = 1; else if (dx < -0.35) this.face = -1;
    const k = 1 - Math.exp(-dt * 12);
    this.lean += (THREE.MathUtils.clamp(-sim.bvx * 0.035 - sim.armX * 0.0035, -0.5, 0.5) - this.lean) * k;
    const sq = this.squash.step(dt);
    this.body.position.set(sim.bx, sim.by + sq * 0.35, 0);
    this.body.rotation.order = 'ZYX';
    this.body.rotation.set(0, THREE.MathUtils.lerp(this.body.rotation.y, this.face > 0 ? -0.3 : Math.PI + 0.3, k), this.lean);
    this.body.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    this.blink -= dt;
    if (this.blink < 0) this.blink = 1.6 + ((sim.time * 7.3) % 3);
    this.lids.visible = this.blink < 0.11 && sim.bvy > -9;
    this.steam.position.y = 0.75 + ((sim.time * 0.6) % 0.4);
    (this.steam.material as THREE.MeshBasicMaterial).opacity = 0.35 * (1 - ((sim.time * 0.6) % 0.4) / 0.4);
    this.fork.position.set(sim.tx, sim.ty, FRONT_Z);
    this.fork.rotation.set(0, 0, a);
    this.aim.visible = hint.show;
    this.aim.position.set(sim.bx + sim.aimX, sim.by + sim.aimY, FRONT_Z + 0.2);
  }

  dispose(): void { disposeGroup(this.group); }
}

function aimRing(): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.145, 24), new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.55, depthTest: false }));
  m.renderOrder = 9;
  return m;
}

// ------------------------------------------------------------------ hamster

/** A hamster running inside a clear ball. The ball rolls with the physics; the hamster stays upright. */
class HamsterView implements ClimberView {
  readonly group = new THREE.Group();
  private readonly ball = new THREE.Group();
  private readonly hamster = new THREE.Group();
  private readonly legs: THREE.Mesh[] = [];
  private readonly arrow: THREE.Group;
  private readonly arrowBody: THREE.Mesh;
  private readonly dots: THREE.Mesh[] = [];
  private readonly squash = new Squash();
  private stride = 0;
  private face = 1;

  constructor() {
    const p = new Parts();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.5, 36, 24), new THREE.MeshPhysicalMaterial({ color: '#cfefff', roughness: 0.05, transmission: 0.0, transparent: true, opacity: 0.22, depthWrite: false }));
    shell.renderOrder = 4;
    // Ribs and air holes make the spin readable
    for (let i = 0; i < 3; i++) p.add(new THREE.TorusGeometry(0.5, 0.018, 6, 48), '#8fd3f4', 0, 0, 0, 0, (i * Math.PI) / 3, 0);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      p.add(new THREE.CircleGeometry(0.04, 10), '#5fb4dc', Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0.25, 0, 0, 0);
    }
    const ribs = new THREE.Mesh(p.bake(), plain(0.3));
    this.ball.add(shell, ribs);

    // Hamster: round body, white belly, little ears, big eyes
    p.add(new THREE.SphereGeometry(0.27, 24, 18).scale(1.15, 0.92, 0.95), '#e7a35a', 0, -0.13, 0)
      .add(new THREE.SphereGeometry(0.2, 18, 12).scale(1, 0.85, 0.9), '#fff2de', 0.1, -0.17, 0)
      .add(new THREE.SphereGeometry(0.17, 18, 14), '#e7a35a', 0.2, 0.05, 0)
      .add(new THREE.SphereGeometry(0.11, 14, 10), '#fff2de', 0.3, 0.0, 0)
      .add(new THREE.SphereGeometry(0.03, 8, 6), '#ff8aa0', 0.39, 0.02, 0);
    for (const s of [-1, 1]) {
      p.add(new THREE.SphereGeometry(0.06, 10, 8).scale(1, 1, 0.5), '#d98a45', 0.13, 0.2, s * 0.1)
        .add(new THREE.SphereGeometry(0.035, 8, 6).scale(1, 1, 0.4), '#ffb3c0', 0.14, 0.2, s * 0.105)
        .add(new THREE.SphereGeometry(0.035, 10, 8), '#15171c', 0.3, 0.09, s * 0.08)
        .add(new THREE.SphereGeometry(0.012, 6, 4), '#ffffff', 0.32, 0.1, s * 0.09);
    }
    const body = new THREE.Mesh(p.bake(), rubber());
    body.castShadow = true;
    this.hamster.add(body);
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6).scale(1.3, 0.8, 1), new THREE.MeshStandardMaterial({ color: '#f5b9b0', roughness: 0.6 }));
      leg.position.set(i < 2 ? 0.12 : -0.12, -0.36, i % 2 ? 0.1 : -0.1);
      this.legs.push(leg);
      this.hamster.add(leg);
    }
    this.group.add(this.ball, this.hamster);

    // Jump arrow: direction and power while you pull back
    this.arrow = new THREE.Group();
    this.arrowBody = new THREE.Mesh(new THREE.BoxGeometry(1, 0.09, 0.02).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.85, depthTest: false }));
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.26, 3).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.85, depthTest: false }));
    head.name = 'head';
    this.arrowBody.renderOrder = head.renderOrder = 9;
    this.arrow.add(this.arrowBody, head);
    this.group.add(this.arrow);
    // Where the jump would go if nothing were in the way, so a pull can be judged before letting go
    const dotGeo = new THREE.CircleGeometry(0.075, 10), dotMat = new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.9, depthTest: false });
    for (let i = 0; i < 12; i++) {
      const d = new THREE.Mesh(dotGeo, dotMat);
      d.renderOrder = 9;
      this.dots.push(d);
      this.group.add(d);
    }
  }

  land(speed: number): void { this.squash.kick(speed); }

  update(sim: ClimbSim, dt: number, hint: AimHint): void {
    const sq = this.squash.step(dt);
    this.ball.position.set(sim.bx, sim.by, 0);
    this.ball.rotation.z = sim.bang;
    this.ball.scale.set(1 - sq * 0.35, 1 + sq * 0.7, 1);
    if (sim.mx > 0) this.face = 1; else if (sim.mx < 0) this.face = -1; else if (Math.abs(sim.bvx) > 0.8) this.face = Math.sign(sim.bvx);
    // The hamster runs at the speed the ball turns, and slides towards the front a little
    this.stride += -sim.bw * dt * 1.4 * this.face;
    this.hamster.position.set(sim.bx + this.face * 0.04, sim.by + sq * 0.15 + Math.abs(Math.sin(this.stride * 2)) * 0.02, 0.02);
    this.hamster.rotation.set(0, this.face > 0 ? -0.35 : Math.PI + 0.35, THREE.MathUtils.clamp(-sim.bvx * 0.02, -0.25, 0.25));
    this.legs.forEach((l, i) => { l.position.x = (i < 2 ? 0.12 : -0.12) + Math.sin(this.stride + i * 1.6) * 0.06; });
    const pull = Math.hypot(sim.aimX, sim.aimY), power = Math.min(1, pull / T.armMax);
    this.arrow.visible = hint.show && sim.act && power > 0.05;
    if (this.arrow.visible) {
      const L = 0.6 + power * 2.4;
      this.arrow.position.set(sim.bx, sim.by, FRONT_Z + 0.3);
      this.arrow.rotation.z = Math.atan2(sim.aimY, sim.aimX);
      this.arrowBody.scale.x = L;
      this.arrow.getObjectByName('head')!.position.x = L + 0.1;
      const c = new THREE.Color().setHSL(0.14 - power * 0.14, 0.9, 0.62);
      (this.arrowBody.material as THREE.MeshBasicMaterial).color.copy(c);
      ((this.arrow.getObjectByName('head') as THREE.Mesh).material as THREE.MeshBasicMaterial).color.copy(c);
    }
    const arc = this.arrow.visible && power >= HAMSTER.minPower;
    const vx = arc ? (sim.aimX / pull) * power * HAMSTER.jumpSpeed : 0, vy = arc ? (sim.aimY / pull) * power * HAMSTER.jumpSpeed : 0;
    (this.dots[0].material as THREE.MeshBasicMaterial).opacity = sim.grounded ? 0.9 : 0.3;
    this.dots.forEach((d, i) => {
      d.visible = arc;
      if (!arc) return;
      const t = (i + 1) * 0.06;
      d.position.set(sim.bx + vx * t, sim.by + vy * t - 0.5 * T.gravity * t * t, FRONT_Z + 0.3);
      d.scale.setScalar(1 - i * 0.05);
    });
  }

  dispose(): void { disposeGroup(this.group); }
}

// ------------------------------------------------------------------ computer mouse

/** A computer mouse with a face, scooting on its wheels and slinging its cable. */
class MouseView implements ClimberView {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly cable: THREE.Mesh;
  private readonly cablePts = Array.from({ length: 24 }, () => new THREE.Vector3());
  private readonly curve = new THREE.CatmullRomCurve3(this.cablePts);
  private readonly plug: THREE.Mesh;
  private readonly aimLine: THREE.Mesh;
  private readonly aimEnd: THREE.Mesh;
  private readonly squash = new Squash();
  private readonly tail = new THREE.Vector3();
  private readonly dangle = new THREE.Vector3();
  private face = 1;
  private tilt = 0;
  private tubeGeo: THREE.TubeGeometry;

  constructor() {
    const p = new Parts();
    // Shell: a squashed egg, with two buttons and a scroll wheel on top
    const shell = new THREE.SphereGeometry(0.5, 32, 22);
    const pos = shell.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      pos.setXYZ(i, x * 1.0 * (1 + Math.max(0, -x) * 0.25), Math.max(-0.42, y * 0.72 - 0.04), z * 0.68);
    }
    shell.computeVertexNormals();
    // A dark gaming mouse: two-tone shell, split buttons, a glowing wheel, big eyes on the nose
    p.add(shell, '#353a44').add(new THREE.BoxGeometry(0.03, 0.07, 0.5), '#1d2027', 0.2, 0.27, 0)
      .add(new THREE.BoxGeometry(0.56, 0.03, 0.03), '#1d2027', 0.2, 0.3, 0)
      .add(new THREE.BoxGeometry(0.62, 0.05, 0.5), '#20242b', -0.05, -0.39, 0);
    eyes(p, 0.38, 0.04, 0, 0.11, 0.16);
    p.add(new THREE.TorusGeometry(0.06, 0.016, 6, 12, Math.PI), '#f2f4f7', 0.48, -0.14, 0, 0, Math.PI / 2, Math.PI);
    const mesh = new THREE.Mesh(p.bake(), rubber());
    mesh.castShadow = true;
    this.body.add(mesh);
    const glowMat = new THREE.MeshBasicMaterial({ color: '#39d0ff', toneMapped: false });
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.025, 0.54), glowMat);
    strip.position.set(-0.04, -0.35, 0);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.08, 16).rotateX(Math.PI / 2), glowMat);
    wheel.position.set(0.22, 0.31, 0);
    this.body.add(strip, wheel);
    this.group.add(this.body);

    this.tubeGeo = new THREE.TubeGeometry(this.curve, 40, 0.05, 6);
    this.cable = new THREE.Mesh(this.tubeGeo, new THREE.MeshStandardMaterial({ color: '#1b1e24', roughness: 0.45 }));
    this.cable.castShadow = true;
    this.cable.frustumCulled = false;
    this.group.add(this.cable);
    p.add(new THREE.BoxGeometry(0.32, 0.16, 0.2), '#2a2e36', -0.16, 0, 0).add(new THREE.BoxGeometry(0.22, 0.11, 0.15), '#c9ced6', 0.11, 0, 0).add(new THREE.BoxGeometry(0.06, 0.04, 0.1), '#39d0ff', 0.11, 0.08, 0);
    this.plug = new THREE.Mesh(p.bake(), plain(0.3));
    this.plug.castShadow = true;
    this.group.add(this.plug);

    const lineMat = new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.5, depthTest: false });
    this.aimLine = new THREE.Mesh(new THREE.BoxGeometry(1, 0.035, 0.02).translate(0.5, 0, 0), lineMat);
    this.aimEnd = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.18, 24), new THREE.MeshBasicMaterial({ color: '#7CFFB2', transparent: true, opacity: 0.9, depthTest: false }));
    this.aimLine.renderOrder = this.aimEnd.renderOrder = 9;
    this.group.add(this.aimLine, this.aimEnd);
  }

  land(speed: number): void { this.squash.kick(speed); }

  update(sim: ClimbSim, dt: number, hint: AimHint): void {
    const sq = this.squash.step(dt);
    const attached = sim.cableSolid >= 0;
    const hanging = attached && !sim.grounded;
    const k = 1 - Math.exp(-dt * 10);
    // The cable comes out of the nose, like a real mouse: it faces its plug, and dangles nose-up when hanging
    if (attached) this.face = sim.plugX >= sim.bx ? 1 : -1;
    else if (sim.mx > 0) this.face = 1; else if (sim.mx < 0) this.face = -1; else if (Math.abs(sim.bvx) > 1) this.face = Math.sign(sim.bvx);
    const toPlug = Math.atan2(sim.plugY - sim.by, (sim.plugX - sim.bx) * this.face);
    const goal = hanging ? toPlug : THREE.MathUtils.clamp(-sim.bvx * 0.03 * this.face, -0.3, 0.3);
    this.tilt += Math.atan2(Math.sin(goal - this.tilt), Math.cos(goal - this.tilt)) * k;
    this.body.position.set(sim.bx, sim.by + sq * 0.2, 0);
    this.body.rotation.order = 'YZX';
    this.body.rotation.set(0, this.face > 0 ? -0.25 : Math.PI + 0.25, this.tilt);
    this.body.scale.set(1 - sq * 0.4, 1 + sq * 0.8, 1);
    this.body.updateMatrixWorld();
    const nose = this.tail.set(0.49, -0.12, 0).applyMatrix4(this.body.matrixWorld);
    const noseX = nose.x, noseY = nose.y, noseZ = nose.z;

    const pts = this.cablePts, n = pts.length, z = FRONT_Z - 0.2;
    const zAt = (t: number) => noseZ + (z - noseZ) * Math.min(1, t * 6);
    if (attached) {
      const d = Math.hypot(sim.plugX - noseX, sim.plugY - noseY), slack = Math.max(0, sim.cableLen - d);
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        pts[i].set(noseX + (sim.plugX - noseX) * t, noseY + (sim.plugY - noseY) * t - Math.sin(t * Math.PI) * Math.min(1.4, slack * 0.6), zAt(t));
      }
      this.plug.position.set(sim.plugX, sim.plugY, z);
      this.plug.rotation.z = Math.atan2(sim.plugY - noseY, sim.plugX - noseX);
    } else {
      // Loose: the cable hangs from the nose and trails behind as the mouse moves
      const tx = noseX + this.face * 0.35 - sim.bvx * 0.09, ty = noseY - 0.75 - Math.max(0, sim.bvy) * 0.05;
      this.dangle.x += (tx - this.dangle.x) * (1 - Math.exp(-dt * 9));
      this.dangle.y += (ty - this.dangle.y) * (1 - Math.exp(-dt * 9));
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        pts[i].set(noseX + (this.dangle.x - noseX) * t + this.face * Math.sin(t * Math.PI) * 0.18, noseY + (this.dangle.y - noseY) * t, zAt(t));
      }
      this.plug.position.set(this.dangle.x, this.dangle.y, z);
      this.plug.rotation.z = -Math.PI / 2;
    }
    // The curve caches its length; without this it keeps the length from the first frame (zero)
    this.curve.updateArcLengths();
    this.tubeGeo.dispose();
    this.tubeGeo = new THREE.TubeGeometry(this.curve, 40, 0.05, 6);
    this.cable.geometry = this.tubeGeo;

    // Aim preview: a line to where the cable would stick (green ring), or to its full length (red)
    const showAim = hint.show && !attached;
    this.aimLine.visible = this.aimEnd.visible = showAim;
    if (showAim) {
      const a = Math.atan2(sim.aimY, sim.aimX), hit = sim.castCable(sim.aimX, sim.aimY), L = hit > 0 ? hit : MOUSE.cableMax;
      this.aimLine.position.set(sim.bx, sim.by, FRONT_Z + 0.25);
      this.aimLine.rotation.z = a;
      this.aimLine.scale.x = L;
      this.aimEnd.position.set(sim.bx + Math.cos(a) * L, sim.by + Math.sin(a) * L, FRONT_Z + 0.26);
      (this.aimEnd.material as THREE.MeshBasicMaterial).color.set(hit > 0 ? '#7CFFB2' : '#ff6b6b');
    }
  }

  dispose(): void { this.tubeGeo.dispose(); disposeGroup(this.group); }
}

export function createClimber(c: Character): ClimberView {
  return c === 'hamster' ? new HamsterView() : c === 'mouse' ? new MouseView() : new NoodleView();
}

export const CLIMBER_INFO: Record<Character, { name: string; line: string; hintMouse: string; hintTouch: string }> = {
  noodle: {
    name: 'Noodle cup',
    line: 'Climbs with a fork. Push, hook, pull.',
    hintMouse: 'Move the mouse. The fork follows.<br />Push off things. Hook ledges. Pull.',
    hintTouch: 'Drag anywhere to swing the fork.<br />Push off things. Hook ledges. Pull.',
  },
  hamster: {
    name: 'Hamster ball',
    line: 'Rolls, and jumps like a slingshot. A little steering in the air.',
    hintMouse: 'A and D roll the ball, and steer a little in the air.<br />Drag back and let go to jump.',
    hintTouch: 'The arrow buttons roll the ball.<br />Drag back and let go to jump.',
  },
  mouse: {
    name: 'Computer mouse',
    line: 'Fires its cable at ledges, then reels in and swings.',
    hintMouse: 'Hold the button to fire your cable at the green ring.<br />Move closer to reel in. A and D swing.',
    hintTouch: 'Touch and hold a ledge to fire your cable.<br />Slide in to reel in. The arrows swing.',
  },
};
