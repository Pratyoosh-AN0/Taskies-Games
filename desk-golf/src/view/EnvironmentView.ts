import * as THREE from 'three';
import { createDeskProps } from './DeskProps';
import type { ThemeTextureBundle } from './PbrTextures';
import type { ThemeDef } from './ThemeConfig';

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
 * The desk the course sits on: wood top, real desk props, and drifting petals for one theme.
 */
export class EnvironmentView {
  readonly group = new THREE.Group();
  private readonly skyMat: THREE.MeshBasicMaterial;
  private readonly groundMat: THREE.MeshStandardMaterial;
  private readonly propsLit: THREE.Mesh;
  private readonly propsGlow: THREE.Mesh;
  private propsTheme: string;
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

    // Desk top: wood planks under a pool of lamp light that falls away towards the edges
    this.groundMat = new THREE.MeshStandardMaterial({ map: initialBundle.desk, roughness: 0.62, metalness: 0 });
    this.groundMat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vDesk;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDesk = position.xy;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vDesk;')
        .replace(
          '#include <map_fragment>',
          '#include <map_fragment>\ndiffuseColor.rgb *= mix(1.05, 0.34, smoothstep(5.0, 21.0, length(vDesk * vec2(0.92, 1.1))));',
        );
    };
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.65;
    ground.receiveShadow = true;
    this.group.add(ground);

    // Desk props: two draw calls for everything on the desk
    const props = createDeskProps(initialTheme);
    this.propsLit = new THREE.Mesh(
      props.lit,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0, side: THREE.DoubleSide }),
    );
    this.propsLit.castShadow = true;
    this.propsLit.receiveShadow = true;
    this.propsGlow = new THREE.Mesh(props.glow, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    this.propsTheme = initialTheme.id;
    this.group.add(this.propsLit, this.propsGlow);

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
    this.groundMat.map = bundle.desk;
    this.groundMat.needsUpdate = true;
    if (this.propsTheme !== theme.id) {
      const props = createDeskProps(theme);
      this.propsLit.geometry.dispose();
      this.propsGlow.geometry.dispose();
      this.propsLit.geometry = props.lit;
      this.propsGlow.geometry = props.glow;
      this.propsTheme = theme.id;
    }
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
