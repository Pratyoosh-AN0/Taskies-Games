import * as THREE from 'three';

const MAX_CHUNKS = 96;
const MAX_RINGS = 24;
const MAX_SPARKS = 32;

interface ChunkParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  vrx: number;
  vry: number;
  size: number;
  age: number;
  life: number;
  color: number;
}

interface RingParticle {
  active: boolean;
  x: number;
  z: number;
  maxRadius: number;
  age: number;
  life: number;
  color: number;
}

interface SparkParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  size: number;
  color: number;
}

export class VfxView {
  readonly group = new THREE.Group();

  private readonly chunkMesh: THREE.InstancedMesh;
  private readonly ringMesh: THREE.InstancedMesh;
  private readonly sparkMesh: THREE.InstancedMesh;

  private readonly chunks: ChunkParticle[] = [];
  private readonly rings: RingParticle[] = [];
  private readonly sparks: SparkParticle[] = [];

  private readonly dummy = new THREE.Object3D();
  private readonly tmpColor = new THREE.Color();
  private rngState = 0x517cc1b7;

  constructor() {
    const white = new THREE.Color(0xffffff);

    const chunkGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const chunkMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.55,
      metalness: 0.08,
    });
    this.chunkMesh = new THREE.InstancedMesh(chunkGeo, chunkMat, MAX_CHUNKS);
    this.chunkMesh.frustumCulled = false;
    for (let i = 0; i < MAX_CHUNKS; i += 1) {
      this.chunkMesh.setColorAt(i, white);
      this.chunks.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        vrx: 0,
        vry: 0,
        size: 1,
        age: 0,
        life: 0.5,
        color: 0xffffff,
      });
    }
    this.chunkMesh.count = 0;

    const ringGeo = new THREE.RingGeometry(0.76, 1.0, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.ringMesh = new THREE.InstancedMesh(ringGeo, ringMat, MAX_RINGS);
    this.ringMesh.frustumCulled = false;
    for (let i = 0; i < MAX_RINGS; i += 1) {
      this.ringMesh.setColorAt(i, white);
      this.rings.push({
        active: false,
        x: 0,
        z: 0,
        maxRadius: 1,
        age: 0,
        life: 0.3,
        color: 0xffffff,
      });
    }
    this.ringMesh.count = 0;

    const sparkGeo = new THREE.OctahedronGeometry(0.065, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
    });
    this.sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
    this.sparkMesh.frustumCulled = false;
    for (let i = 0; i < MAX_SPARKS; i += 1) {
      this.sparkMesh.setColorAt(i, white);
      this.sparks.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        age: 0,
        life: 0.4,
        size: 1,
        color: 0xffffff,
      });
    }
    this.sparkMesh.count = 0;

    this.group.add(this.chunkMesh, this.ringMesh, this.sparkMesh);
  }

  get activeCount(): number {
    let n = 0;
    for (let i = 0; i < this.chunks.length; i += 1) if (this.chunks[i].active) n += 1;
    for (let i = 0; i < this.rings.length; i += 1) if (this.rings[i].active) n += 1;
    for (let i = 0; i < this.sparks.length; i += 1) if (this.sparks[i].active) n += 1;
    return n;
  }

  private nextRand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  spawnBurst(x: number, y: number, z: number, count: number, colorHex: number, speed = 2.8): void {
    let spawned = 0;
    for (let i = 0; i < this.chunks.length && spawned < count; i += 1) {
      const p = this.chunks[i];
      if (p.active) continue;
      const ang = this.nextRand() * Math.PI * 2;
      const spd = speed * (0.45 + this.nextRand() * 0.75);
      p.active = true;
      p.x = x;
      p.y = Math.max(0.18, y + 0.12);
      p.z = z;
      p.vx = Math.cos(ang) * spd;
      p.vy = 1.8 + this.nextRand() * 2.4;
      p.vz = Math.sin(ang) * spd;
      p.rx = this.nextRand() * Math.PI;
      p.ry = this.nextRand() * Math.PI;
      p.vrx = (this.nextRand() - 0.5) * 12;
      p.vry = (this.nextRand() - 0.5) * 12;
      p.size = 0.7 + this.nextRand() * 0.55;
      p.age = 0;
      p.life = 0.4 + this.nextRand() * 0.2;
      p.color = colorHex;
      spawned += 1;
    }
  }

  spawnRing(x: number, z: number, maxRadius: number, colorHex: number, life = 0.3): void {
    for (let i = 0; i < this.rings.length; i += 1) {
      const r = this.rings[i];
      if (r.active) continue;
      r.active = true;
      r.x = x;
      r.z = z;
      r.maxRadius = Math.max(0.25, maxRadius);
      r.age = 0;
      r.life = life;
      r.color = colorHex;
      return;
    }
  }

  spawnSparks(x: number, y: number, z: number, count: number, colorHex: number): void {
    let spawned = 0;
    for (let i = 0; i < this.sparks.length && spawned < count; i += 1) {
      const s = this.sparks[i];
      if (s.active) continue;
      const ang = this.nextRand() * Math.PI * 2;
      const spd = 0.4 + this.nextRand() * 1.2;
      s.active = true;
      s.x = x + (this.nextRand() - 0.5) * 0.25;
      s.y = Math.max(0.15, y + 0.1);
      s.z = z + (this.nextRand() - 0.5) * 0.25;
      s.vx = Math.cos(ang) * spd;
      s.vy = 1.0 + this.nextRand() * 1.5;
      s.vz = Math.sin(ang) * spd;
      s.age = 0;
      s.life = 0.28 + this.nextRand() * 0.18;
      s.size = 0.75 + this.nextRand() * 0.5;
      s.color = colorHex;
      spawned += 1;
    }
  }

  update(dt: number, reducedMotion: boolean): void {
    const step = reducedMotion ? Math.min(dt, 0.05) : dt;

    let chunkWritten = 0;
    for (let i = 0; i < this.chunks.length; i += 1) {
      const p = this.chunks[i];
      if (!p.active) continue;
      p.age += step;
      if (p.age >= p.life) {
        p.active = false;
        continue;
      }
      p.vy -= 11.5 * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.z += p.vz * step;
      if (p.y < 0.14) {
        p.y = 0.14;
        p.vy = Math.abs(p.vy) * 0.4;
        p.vx *= 0.7;
        p.vz *= 0.7;
      }
      p.rx += p.vrx * step;
      p.ry += p.vry * step;

      const fade = Math.max(0, 1 - p.age / p.life);
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.rx, p.ry, 0);
      this.dummy.scale.setScalar(p.size * fade);
      this.dummy.updateMatrix();
      this.chunkMesh.setMatrixAt(chunkWritten, this.dummy.matrix);
      this.tmpColor.setHex(p.color);
      this.chunkMesh.setColorAt(chunkWritten, this.tmpColor);
      chunkWritten += 1;
    }
    if (chunkWritten > 0 || this.chunkMesh.count > 0) {
      this.chunkMesh.count = chunkWritten;
      if (chunkWritten > 0) {
        this.chunkMesh.instanceMatrix.needsUpdate = true;
        if (this.chunkMesh.instanceColor) this.chunkMesh.instanceColor.needsUpdate = true;
      }
    }

    let ringWritten = 0;
    for (let i = 0; i < this.rings.length; i += 1) {
      const r = this.rings[i];
      if (!r.active) continue;
      r.age += step;
      if (r.age >= r.life) {
        r.active = false;
        continue;
      }
      const t = r.age / r.life;
      const rad = r.maxRadius * (0.25 + 0.75 * t);
      this.dummy.position.set(r.x, 0.14, r.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(rad, 1, rad);
      this.dummy.updateMatrix();
      this.ringMesh.setMatrixAt(ringWritten, this.dummy.matrix);
      this.tmpColor.setHex(r.color).multiplyScalar(1 - t * 0.5);
      this.ringMesh.setColorAt(ringWritten, this.tmpColor);
      ringWritten += 1;
    }
    if (ringWritten > 0 || this.ringMesh.count > 0) {
      this.ringMesh.count = ringWritten;
      if (ringWritten > 0) {
        this.ringMesh.instanceMatrix.needsUpdate = true;
        if (this.ringMesh.instanceColor) this.ringMesh.instanceColor.needsUpdate = true;
      }
    }

    let sparkWritten = 0;
    for (let i = 0; i < this.sparks.length; i += 1) {
      const s = this.sparks[i];
      if (!s.active) continue;
      s.age += step;
      if (s.age >= s.life) {
        s.active = false;
        continue;
      }
      s.x += s.vx * step;
      s.y += s.vy * step;
      s.z += s.vz * step;
      const fade = Math.max(0, 1 - s.age / s.life);
      this.dummy.position.set(s.x, s.y, s.z);
      this.dummy.rotation.set(s.age * 6, s.age * 4, 0);
      this.dummy.scale.setScalar(s.size * fade);
      this.dummy.updateMatrix();
      this.sparkMesh.setMatrixAt(sparkWritten, this.dummy.matrix);
      this.tmpColor.setHex(s.color);
      this.sparkMesh.setColorAt(sparkWritten, this.tmpColor);
      sparkWritten += 1;
    }
    if (sparkWritten > 0 || this.sparkMesh.count > 0) {
      this.sparkMesh.count = sparkWritten;
      if (sparkWritten > 0) {
        this.sparkMesh.instanceMatrix.needsUpdate = true;
        if (this.sparkMesh.instanceColor) this.sparkMesh.instanceColor.needsUpdate = true;
      }
    }
  }

  reset(): void {
    for (let i = 0; i < this.chunks.length; i += 1) this.chunks[i].active = false;
    for (let i = 0; i < this.rings.length; i += 1) this.rings[i].active = false;
    for (let i = 0; i < this.sparks.length; i += 1) this.sparks[i].active = false;
    this.chunkMesh.count = 0;
    this.ringMesh.count = 0;
    this.sparkMesh.count = 0;
  }

  dispose(): void {
    this.chunkMesh.geometry.dispose();
    (this.chunkMesh.material as THREE.Material).dispose();
    this.ringMesh.geometry.dispose();
    (this.ringMesh.material as THREE.Material).dispose();
    this.sparkMesh.geometry.dispose();
    (this.sparkMesh.material as THREE.Material).dispose();
  }
}
