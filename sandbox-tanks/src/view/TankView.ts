import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TANK } from '../data/tuning.ts';
import type { Tank } from '../sim/TankSim.ts';
import { toonRamp } from './World.ts';

const RAMP = toonRamp();
const OUTLINE = new THREE.MeshBasicMaterial({ color: '#1d1a17', side: THREE.BackSide });
/** Drawn a little bigger than its hitbox reads, the way cartoon games do. */
const VISUAL = 1.12;

/** A toon mesh with a bold outline: a slightly bigger copy drawn inside out. */
function part(geo: THREE.BufferGeometry, mat: THREE.Material, outline = 0.06): THREE.Group {
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  g.add(m);
  if (outline > 0) {
    geo.computeBoundingBox();
    const size = new THREE.Vector3();
    geo.boundingBox!.getSize(size);
    const centre = new THREE.Vector3();
    geo.boundingBox!.getCenter(centre);
    const o = new THREE.Mesh(geo, OUTLINE);
    const sx = 1 + (outline * 2) / Math.max(0.05, size.x), sy = 1 + (outline * 2) / Math.max(0.05, size.y), sz = 1 + (outline * 2) / Math.max(0.05, size.z);
    o.scale.set(sx, sy, sz);
    // Scale about the geometry's centre, not its origin
    o.position.set(centre.x * (1 - sx), centre.y * (1 - sy), centre.z * (1 - sz));
    g.add(o);
  }
  return g;
}

/** A camouflage pattern in shades of the team colour, drawn once per tank. */
function camo(base: string, seed: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const col = new THREE.Color(base);
  x.fillStyle = `#${col.getHexString()}`;
  x.fillRect(0, 0, 128, 128);
  let s = seed;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const shades = [col.clone().multiplyScalar(0.78), col.clone().lerp(new THREE.Color('#f4e6c8'), 0.22), col.clone().multiplyScalar(0.62)];
  for (let k = 0; k < 16; k++) {
    x.fillStyle = `#${shades[k % 3].getHexString()}`;
    x.beginPath();
    const cx = r() * 128, cy = r() * 128, rad = 10 + r() * 18;
    for (let a = 0; a < Math.PI * 2; a += 0.6) {
      const rr = rad * (0.6 + r() * 0.5);
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * 0.7;
      if (a === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.closePath();
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Track links: dark rubber with lighter treads. */
function treads(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 16;
  const x = c.getContext('2d')!;
  x.fillStyle = '#2b2a2e';
  x.fillRect(0, 0, 64, 16);
  x.fillStyle = '#4a4850';
  for (let i = 0; i < 8; i++) x.fillRect(i * 8 + 1, 0, 4, 16);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(4, 1);
  return t;
}

const toon = (c: string | THREE.Color, map?: THREE.Texture) => new THREE.MeshToonMaterial({ color: map ? '#ffffff' : c, map: map ?? null, gradientMap: RAMP });

/**
 * A chunky cartoon tank in the team's camouflage. One builder, shape set per type: scouts are small
 * with a whip aerial, heavies are boxy with skirts and a muzzle brake, the howitzer has a huge
 * barrel at the back, the anti-aircraft tank has twin guns and a spinning radar dish.
 */
export class TankView {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly turret = new THREE.Group();
  private readonly barrel = new THREE.Group();
  private readonly paint: THREE.MeshToonMaterial;
  private readonly plain: THREE.MeshToonMaterial;
  private readonly wheels: THREE.Object3D[] = [];
  private readonly treadTex: THREE.CanvasTexture;
  private readonly bar: THREE.Mesh;
  private readonly barBack: THREE.Mesh;
  private readonly dish: THREE.Object3D | null = null;
  private flash = 0;
  private recoil = 0;
  private shown: number;
  private wreck = 0;
  private bob = 0;
  angle: number;

  constructor(cls: string, team: string, accent: string, facing: number) {
    const c = TANK[cls];
    this.angle = facing > 0 ? 45 : 135;
    this.shown = c.health;
    this.paint = toon(team, camo(team, cls.length * 97 + (facing > 0 ? 1 : 7)));
    this.plain = toon(team);
    const accentMat = toon(accent);
    const dark = toon('#2e2c30'), metal = toon('#5b5e66'), light = toon('#d4d7dc'), steel = toon('#8a8e96');
    this.treadTex = treads();
    const trackMat = toon('#ffffff', this.treadTex);
    const shape = {
      scout: { len: 1.55, hullH: 0.4, turret: 'dome', tw: 0.55, barrel: 0.9, bore: 0.07, wheels: 4, wheelR: 0.19 },
      light: { len: 1.75, hullH: 0.44, turret: 'wedge', tw: 0.72, barrel: 1.05, bore: 0.08, wheels: 4, wheelR: 0.2 },
      mbt: { len: 2.0, hullH: 0.46, turret: 'flat', tw: 0.98, barrel: 1.45, bore: 0.1, wheels: 5, wheelR: 0.19 },
      heavy: { len: 2.05, hullH: 0.6, turret: 'box', tw: 1.02, barrel: 1.3, bore: 0.13, wheels: 5, wheelR: 0.19 },
      artillery: { len: 2.0, hullH: 0.46, turret: 'casemate', tw: 0.98, barrel: 1.5, bore: 0.1, wheels: 5, wheelR: 0.19 },
      howitzer: { len: 2.15, hullH: 0.5, turret: 'rear', tw: 1.0, barrel: 2.0, bore: 0.14, wheels: 6, wheelR: 0.17 },
      aa: { len: 1.9, hullH: 0.46, turret: 'aa', tw: 0.82, barrel: 1.2, bore: 0.06, wheels: 5, wheelR: 0.19 },
    }[cls] ?? { len: 2, hullH: 0.46, turret: 'flat', tw: 0.98, barrel: 1.4, bore: 0.1, wheels: 5, wheelR: 0.19 };
    const L = shape.len, H = shape.hullH;

    // Running gear: treaded track belt, big road wheels, drive sprocket and idler
    const track = part(new RoundedBoxGeometry(L, 0.44, 1.0, 4, 0.21), trackMat, 0.06);
    track.position.y = 0.23;
    this.body.add(track);
    for (let i = 0; i < shape.wheels; i++) {
      const x = (i / (shape.wheels - 1) - 0.5) * (L - 0.5);
      const wheel = part(new THREE.CylinderGeometry(shape.wheelR, shape.wheelR, 1.05, 16).rotateX(Math.PI / 2), light, 0.035);
      wheel.position.set(x, 0.22, 0);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(shape.wheelR * 0.45, shape.wheelR * 0.45, 1.07, 8).rotateX(Math.PI / 2), steel);
      const bolt = new THREE.Mesh(new THREE.BoxGeometry(shape.wheelR * 1.2, 0.04, 1.08), metal);
      wheel.add(hub, bolt);
      this.wheels.push(wheel);
      this.body.add(wheel);
    }
    for (const sx of [-1, 1]) {
      const sprocket = part(new THREE.CylinderGeometry(0.15, 0.15, 1.06, 10).rotateX(Math.PI / 2), metal, 0.03);
      sprocket.position.set(sx * (L / 2 - 0.08), 0.34, 0);
      this.wheels.push(sprocket);
      this.body.add(sprocket);
    }
    // Hull: a box with a sloped front plate and fenders over the tracks
    const hull = part(new RoundedBoxGeometry(L * 0.86, H, 0.9, 3, 0.1), this.paint);
    hull.position.set(-L * 0.03, 0.44 + H / 2, 0);
    this.body.add(hull);
    const glacis = part(new THREE.BoxGeometry(0.42, H * 0.95, 0.88), this.paint, 0.05);
    glacis.position.set(L * 0.42, 0.44 + H * 0.42, 0);
    glacis.rotation.z = 0.75;
    this.body.add(glacis);
    const fender = part(new RoundedBoxGeometry(L * 1.02, 0.08, 1.12, 2, 0.03), this.plain, 0.04);
    fender.position.y = 0.47;
    this.body.add(fender);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(L * 0.62, 0.08, 0.92), accentMat);
    stripe.position.set(-L * 0.05, 0.44 + H * 0.62, 0);
    this.body.add(stripe);
    // A star decal on the side, toward the camera
    const star = new THREE.Mesh(new THREE.CircleGeometry(0.13, 5), new THREE.MeshBasicMaterial({ color: '#fffaf0' }));
    star.position.set(-L * 0.2, 0.44 + H * 0.45, 0.461);
    this.body.add(star);
    // Exhausts and a stowage box at the back
    const exhaust = part(new THREE.CylinderGeometry(0.06, 0.07, 0.28, 8), dark, 0.03);
    exhaust.position.set(-L * 0.42, 0.44 + H + 0.08, 0.3);
    exhaust.rotation.z = 0.3;
    const box = part(new RoundedBoxGeometry(0.34, 0.18, 0.6, 2, 0.04), toon('#6b5a3a'), 0.035);
    box.position.set(-L * 0.36, 0.44 + H + 0.05, -0.1);
    this.body.add(exhaust, box);
    if (cls === 'heavy') {
      const skirt = part(new RoundedBoxGeometry(L * 0.98, 0.32, 1.1, 2, 0.05), this.paint);
      skirt.position.y = 0.32;
      this.body.add(skirt);
    }
    if (cls === 'artillery' || cls === 'howitzer') {
      const spade = part(new THREE.BoxGeometry(0.12, 0.55, 0.85), metal);
      spade.position.set(-L * 0.52, 0.25, 0);
      spade.rotation.z = -0.45;
      this.body.add(spade);
    }

    // Turret
    const top = 0.44 + H;
    const tw = shape.tw;
    let turretGeo: THREE.BufferGeometry;
    switch (shape.turret) {
      case 'dome': turretGeo = new THREE.SphereGeometry(tw * 0.55, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); break;
      case 'wedge': turretGeo = new RoundedBoxGeometry(tw, 0.36, 0.72, 2, 0.1); break;
      case 'box': turretGeo = new RoundedBoxGeometry(tw, 0.52, 0.84, 3, 0.1); break;
      case 'casemate': turretGeo = new RoundedBoxGeometry(tw, 0.56, 0.86, 2, 0.06); break;
      case 'rear': turretGeo = new RoundedBoxGeometry(tw, 0.52, 0.88, 3, 0.12); break;
      case 'aa': turretGeo = new RoundedBoxGeometry(tw, 0.44, 0.8, 3, 0.12); break;
      default: turretGeo = new RoundedBoxGeometry(tw, 0.4, 0.84, 3, 0.14);
    }
    const turretMesh = part(turretGeo, this.paint);
    if (shape.turret !== 'dome') turretMesh.position.y = 0.2;
    this.turret.add(turretMesh);
    const roof = shape.turret === 'dome' ? tw * 0.5 : 0.2 + (turretGeo instanceof RoundedBoxGeometry ? (turretGeo.parameters.height ?? 0.4) / 2 : 0.2);
    // Commander's cupola with a little machine gun
    const cupola = part(new THREE.CylinderGeometry(0.15, 0.17, 0.12, 14), this.plain, 0.03);
    cupola.position.set(-tw * 0.2, roof + 0.04, -0.12);
    const mg = part(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 6).rotateZ(-Math.PI / 2).translate(0.18, 0, 0), dark, 0.02);
    mg.position.set(-tw * 0.2, roof + 0.14, -0.12);
    this.turret.add(cupola, mg);
    // Gun mantlet
    if (shape.turret !== 'dome') {
      const mantlet = part(new RoundedBoxGeometry(0.22, 0.26, 0.5, 2, 0.06), this.plain, 0.04);
      mantlet.position.set(tw * 0.5, 0.22, 0);
      this.turret.add(mantlet);
    }
    const barrels = cls === 'aa' ? [-0.15, 0.15] : [0];
    for (const z of barrels) {
      const tube = part(new THREE.CylinderGeometry(shape.bore * 0.85, shape.bore, shape.barrel, 12).rotateZ(-Math.PI / 2).translate(shape.barrel / 2, 0, z), steel, 0.035);
      this.barrel.add(tube);
      if (cls === 'howitzer' || cls === 'heavy') {
        const brake = part(new RoundedBoxGeometry(0.26, shape.bore * 3, shape.bore * 3, 2, 0.03).translate(shape.barrel, 0, z), dark, 0.03);
        this.barrel.add(brake);
      } else {
        const tip = part(new THREE.CylinderGeometry(shape.bore * 1.25, shape.bore * 1.25, 0.14, 12).rotateZ(-Math.PI / 2).translate(shape.barrel - 0.04, 0, z), dark, 0.025);
        this.barrel.add(tip);
      }
      if (cls === 'mbt' || cls === 'artillery') {
        const bulge = part(new THREE.CylinderGeometry(shape.bore * 1.45, shape.bore * 1.45, 0.3, 12).rotateZ(-Math.PI / 2).translate(shape.barrel * 0.55, 0, z), this.plain, 0.03);
        this.barrel.add(bulge);
      }
    }
    this.barrel.position.set(tw * 0.45, shape.turret === 'dome' ? tw * 0.25 : 0.24, 0);
    this.turret.add(this.barrel);
    if (cls === 'aa') {
      const dish = new THREE.Group();
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), dark);
      mast.position.y = 0.21;
      const plate = part(new THREE.CylinderGeometry(0.3, 0.2, 0.06, 18).rotateZ(Math.PI / 2), light, 0.03);
      plate.position.y = 0.48;
      dish.add(mast, plate);
      dish.position.set(-tw * 0.35, roof, 0.15);
      this.turret.add(dish);
      this.dish = dish;
    }
    if (cls === 'scout' || cls === 'light' || cls === 'mbt') {
      const aerial = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.2, 4), dark);
      aerial.position.set(-tw * 0.42, roof + 0.55, 0.25);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.26), new THREE.MeshBasicMaterial({ color: accent, side: THREE.DoubleSide }));
      flag.position.set(-tw * 0.42 + 0.2 * facing, roof + 1.0, 0.25);
      this.turret.add(aerial, flag);
    }
    this.turret.position.set(shape.turret === 'rear' ? -L * 0.2 : shape.turret === 'casemate' ? -L * 0.12 : 0.02, top, 0);
    this.body.add(this.turret);
    this.body.scale.setScalar(c.size * VISUAL);
    this.group.add(this.body);

    // Health bar: thick, outlined, cartoon
    this.barBack = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.34), new THREE.MeshBasicMaterial({ color: '#1d1a17', depthTest: false }));
    this.bar = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.2).translate(0.93, 0, 0), new THREE.MeshBasicMaterial({ color: '#5ad17a', depthTest: false }));
    this.barBack.renderOrder = this.bar.renderOrder = 8;
    const yb = 2.45 * c.size * VISUAL + 0.25;
    this.barBack.position.set(0, yb, 1);
    this.bar.position.set(-0.93, yb, 1.01);
    this.group.add(this.barBack, this.bar);
  }

  hit(amount: number): void { this.flash = Math.min(1, 0.4 + amount / 40); }
  fired(): void { this.recoil = 1; }

  update(t: Tank, dt: number, time: number): void {
    this.group.position.set(t.x, t.y, 0);
    this.body.rotation.z = t.tilt;
    this.bob = t.drive !== 0 ? Math.sin(time * 28) * 0.025 : this.bob * 0.85;
    this.body.position.y = this.bob;
    this.angle += (t.angle - this.angle) * Math.min(1, dt * 10);
    const local = THREE.MathUtils.degToRad(this.angle) - t.tilt;
    const right = Math.cos(local) >= 0;
    this.turret.rotation.y = right ? 0 : Math.PI;
    this.barrel.rotation.z = right ? local : Math.PI - local;
    this.recoil = Math.max(0, this.recoil - dt * 5);
    this.barrel.children.forEach((c) => { c.position.x = -this.recoil * 0.22; });
    for (const w of this.wheels) w.rotation.z = -t.x * 4.4;
    this.treadTex.offset.x = -t.x * 0.9;
    if (this.dish) this.dish.rotation.y += dt * 2.5;
    this.flash = Math.max(0, this.flash - dt * 3);
    this.paint.emissive.setRGB(this.flash, this.flash * 0.8, this.flash * 0.6);
    this.plain.emissive.copy(this.paint.emissive);
    this.shown += (t.health - this.shown) * Math.min(1, dt * 6);
    const k = Math.max(0.001, this.shown / t.maxHealth);
    this.bar.scale.x = k;
    (this.bar.material as THREE.MeshBasicMaterial).color.set(k > 0.5 ? '#5ad17a' : k > 0.25 ? '#f2c14e' : '#e5383b');
    const out = t.health <= 0;
    this.wreck = out ? Math.min(1, this.wreck + dt * 1.5) : 0;
    if (out) { this.paint.color.lerp(new THREE.Color('#3a3330'), Math.min(1, dt * 2)); this.plain.color.lerp(new THREE.Color('#2a2523'), Math.min(1, dt * 2)); }
    this.turret.rotation.x = this.wreck * 0.9;
    this.bar.visible = this.barBack.visible = !out;
  }

  face(camera: THREE.Camera): void {
    this.barBack.quaternion.copy(camera.quaternion);
    this.bar.quaternion.copy(camera.quaternion);
  }

  dispose(): void {
    this.group.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        if (o.material !== OUTLINE) { const m = o.material as THREE.MeshToonMaterial; m.map?.dispose(); m.dispose(); }
      }
    });
  }
}
