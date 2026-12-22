import * as THREE from 'three';
import type { ThemeTextureBundle } from './PbrTextures';
import type { ThemeDef } from './ThemeConfig';

const HILL_COUNT = 10;
const TREE_COUNT = 18;
const PETAL_COUNT = 36;

interface PetalState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  phase: number;
}

/**
 * Miniclip / Golf Battle perimeter diorama:
 * Procedural sky dome, wide ground plane, distant layered hills, instanced
 * perimeter trees/ruins, and drifting Sakura blossom petals.
 */
export class EnvironmentView {
  readonly group = new THREE.Group();
  private readonly skyMat: THREE.MeshBasicMaterial;
  private readonly groundMat: THREE.MeshStandardMaterial;
  private readonly hillMat: THREE.MeshStandardMaterial;
  private readonly treeMat: THREE.MeshStandardMaterial;
  private readonly trunkMat: THREE.MeshStandardMaterial;
  private readonly petalMesh: THREE.InstancedMesh;
  private readonly petalMat: THREE.MeshBasicMaterial;
  private readonly petals: PetalState[] = [];
  private readonly scratchMat = new THREE.Matrix4();
  private readonly scratchPos = new THREE.Vector3();
  private readonly scratchQuat = new THREE.Quaternion();
  private readonly scratchEuler = new THREE.Euler();
  private readonly scratchScale = new THREE.Vector3(1, 1, 1);
  private petalsActive = false;
  private elapsed = 0;

  constructor(initialTheme: ThemeDef, initialBundle: ThemeTextureBundle) {
    // Procedural sky dome
    this.skyMat = new THREE.MeshBasicMaterial({
      map: initialBundle.sky,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(85, 24, 16), this.skyMat);
    skyDome.name = 'sky-dome';
    this.group.add(skyDome);

    // Wide horizon ground plane well beyond viewport edges
    this.groundMat = new THREE.MeshStandardMaterial({
      color: initialTheme.groundColor,
      roughness: 0.92,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.65;
    ground.receiveShadow = true;
    this.group.add(ground);

    // Studio desk props: distant stacked notebooks & organizers (InstancedMesh)
    this.hillMat = new THREE.MeshStandardMaterial({
      color: initialTheme.hillColor,
      roughness: 0.72,
    });
    const notebooks = new THREE.InstancedMesh(
      new THREE.BoxGeometry(3.8, 0.52, 2.7),
      this.hillMat,
      HILL_COUNT,
    );
    notebooks.frustumCulled = false;
    this.scratchQuat.identity();
    for (let i = 0; i < HILL_COUNT; i++) {
      const a = (i / HILL_COUNT) * Math.PI * 2 + 0.35;
      const dist = 12.6 + (i % 3) * 2.2;
      this.scratchEuler.set(0, (i * 0.6) % Math.PI, 0);
      this.scratchQuat.setFromEuler(this.scratchEuler);
      this.scratchPos.set(Math.cos(a) * dist, -0.39 + (i % 2) * 0.28, Math.sin(a) * (dist * 0.76));
      this.scratchScale.set(1.0 + (i % 2) * 0.25, 1 + (i % 3) * 0.25, 1.0 + (i % 2) * 0.2);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      notebooks.setMatrixAt(i, this.scratchMat);
    }
    notebooks.instanceMatrix.needsUpdate = true;
    this.group.add(notebooks);

    // Instanced desk accessories outside play corridor (pencil cups, rulers, erasers)
    this.treeMat = new THREE.MeshStandardMaterial({
      color: initialTheme.propColor,
      roughness: 0.6,
    });
    this.trunkMat = new THREE.MeshStandardMaterial({
      color: '#e6dcc8',
      roughness: 0.55,
    });
    const coasters = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.14, 18),
      this.trunkMat,
      TREE_COUNT,
    );
    const deskProps = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1.15, 0.42, 0.65),
      this.treeMat,
      TREE_COUNT,
    );
    deskProps.castShadow = false;
    deskProps.frustumCulled = false;
    coasters.frustumCulled = false;

    for (let i = 0; i < TREE_COUNT; i++) {
      const a = ((i / TREE_COUNT) * Math.PI * 1.9) - Math.PI * 0.95;
      const dist = 10.6 + (i % 3) * 1.9;
      const tx = Math.cos(a) * dist;
      const tz = Math.sin(a) * (dist * 0.78);
      this.scratchEuler.set(0, a * 0.7, 0);
      this.scratchQuat.setFromEuler(this.scratchEuler);

      this.scratchPos.set(tx, -0.58, tz);
      this.scratchScale.set(0.85, 1, 0.85);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      coasters.setMatrixAt(i, this.scratchMat);

      this.scratchPos.set(tx, -0.31, tz);
      this.scratchScale.set(0.95 + (i % 2) * 0.35, 1 + (i % 3) * 0.45, 0.95);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      deskProps.setMatrixAt(i, this.scratchMat);
    }
    coasters.instanceMatrix.needsUpdate = true;
    deskProps.instanceMatrix.needsUpdate = true;
    this.group.add(coasters);
    this.group.add(deskProps);

    // Preallocated Sakura blossom petal pool
    this.petalMat = new THREE.MeshBasicMaterial({
      color: '#ffb7cc',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    this.petalMesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.18, 0.12),
      this.petalMat,
      PETAL_COUNT,
    );
    this.petalMesh.frustumCulled = false;
    this.petalMesh.count = 0;
    this.group.add(this.petalMesh);

    for (let i = 0; i < PETAL_COUNT; i++) {
      this.petals.push({
        x: ((i * 37) % 22) - 11,
        y: 1.5 + ((i * 17) % 6),
        z: ((i * 29) % 16) - 8,
        vx: 0.45 + (i % 4) * 0.15,
        vy: -0.55 - (i % 3) * 0.18,
        phase: i * 0.65,
      });
    }

    this.applyTheme(initialTheme, initialBundle);
  }

  applyTheme(theme: ThemeDef, bundle: ThemeTextureBundle): void {
    this.skyMat.map = bundle.sky;
    this.skyMat.needsUpdate = true;
    this.groundMat.color.set(theme.groundColor);
    this.hillMat.color.set(theme.hillColor);
    this.treeMat.color.set(theme.propColor);
    this.petalsActive = theme.petals;
    if (!this.petalsActive) {
      this.petalMesh.count = 0;
    } else {
      this.update(0, false);
    }
  }

  update(dt: number, reducedMotion: boolean): void {
    if (!this.petalsActive) return;
    if (!reducedMotion) {
      this.elapsed += dt;
    }
    for (let i = 0; i < PETAL_COUNT; i++) {
      const p = this.petals[i];
      if (!reducedMotion) {
        p.x += (p.vx + Math.sin(this.elapsed + p.phase) * 0.35) * dt;
        p.y += p.vy * dt;
        if (p.y < -0.2) {
          p.y = 7.2;
          p.x = ((i * 37) % 22) - 11;
        }
        if (p.x > 12) p.x = -12;
      }
      this.scratchPos.set(p.x, p.y, p.z);
      this.scratchEuler.set(this.elapsed * 1.4 + p.phase, this.elapsed + p.phase, 0);
      this.scratchQuat.setFromEuler(this.scratchEuler);
      this.scratchScale.set(1, 1, 1);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.petalMesh.setMatrixAt(i, this.scratchMat);
    }
    this.petalMesh.count = PETAL_COUNT;
    this.petalMesh.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
