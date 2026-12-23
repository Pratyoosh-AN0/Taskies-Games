import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { disposeObject3D } from '@shell/three';
import { LOT_BOUNDS } from '../data/buildings';
import { CELL_BUDGET, CITY_GRID } from '../data/city';
import { FIRE } from '../data/fire';
import { MATERIALS, MaterialId } from '../data/materials';
import { NPC } from '../data/npcs';
import { COLLAPSE, PALETTE, SOLVER } from '../data/physics';
import { MAX_PROPS, type PropKind } from '../data/props';
import type { CitySim } from '../sim/CitySim';
import { LotGroundKind } from '../sim/CityGenerator';
import { NpcState, RAGDOLL_NODES } from '../sim/NpcSim';
import { ART, CAR_COLORS, FACADES, GLASS_HEX } from './look/artDirection';
import { createCellMaterial, createKindBox } from './look/cellMaterial';
import {
  createBinGeometry,
  createCarGeometry,
  createChairGeometry,
  createCrateGeometry,
  createLampGeometry,
  createMailboxGeometry,
  createTreeGeometry,
} from './look/propGeometry';
import { SkyDome } from './look/SkyDome';
import { SoftParticles } from './look/SoftParticles';

const TREE_CAP = 32;
const STREET_DETAIL_CAP = 320;
const HORIZON_CAP = 96;
const NPC_BOXES_PER_NPC = 9;
const BASE_FOV = 70;

export class CityView {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly isMobile: boolean;

  private readonly maxStaticInstances: number;
  private readonly unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly cellMat = createCellMaterial();
  private readonly paintedMat = new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true });
  private readonly staticKinds: THREE.InstancedBufferAttribute;
  private readonly chunkKinds: THREE.InstancedBufferAttribute[] = [];
  private chunksWarm = false;
  private readonly chunkDustTimer: Float32Array;
  private readonly chunkWasActive: Uint8Array;
  private readonly chunkLast: Float32Array;
  private readonly sky: SkyDome;
  private readonly fx: SoftParticles;
  private readonly carsMesh: THREE.InstancedMesh;
  private readonly treesMesh: THREE.InstancedMesh;
  private readonly staticMesh: THREE.InstancedMesh;
  private readonly streetDetailsMesh: THREE.InstancedMesh;
  private readonly horizonMesh: THREE.InstancedMesh;
  private readonly chunkMeshes: THREE.InstancedMesh[] = [];
  private readonly propMeshes: Record<Exclude<PropKind, 'car'>, THREE.InstancedMesh>;
  private readonly propMeshList: THREE.InstancedMesh[];
  private readonly debrisMesh: THREE.InstancedMesh;
  private readonly projectilesMesh: THREE.InstancedMesh;
  private readonly npcsMesh: THREE.InstancedMesh;
  private readonly flashLight: THREE.PointLight;
  private readonly flamethrowerLight: THREE.PointLight;

  // Preallocated O(1) swap-remove / append bookkeeping across all 16 lot slots
  private staticCount = 0;
  private readonly cellToSlot: Int32Array[] = [];
  private readonly slotToBuilding: Uint8Array;
  private readonly slotToCell: Int32Array;

  private readonly dummy = new THREE.Object3D();
  private readonly tmpMatrix = new THREE.Matrix4();
  private readonly tmpColor = new THREE.Color();
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpNpcRootMat = new THREE.Matrix4();
  private readonly tmpNpcJointMat = new THREE.Matrix4();
  private readonly tmpNpcPartMat = new THREE.Matrix4();
  private readonly tmpNpcHeadMat = new THREE.Matrix4();
  private readonly tmpNpcScaleMat = new THREE.Matrix4();
  private readonly tmpNpcRotMat = new THREE.Matrix4();
  private readonly tmpNpcTransMat = new THREE.Matrix4();
  private readonly tmpEmberColor = new THREE.Color(0xff6622);

  private flashTimer = 0;
  private shakeTimer = 0;
  private shakeAmp = 0;
  private currentFov = BASE_FOV;

  constructor(isMobile = false) {
    this.isMobile = isMobile;
    this.maxStaticInstances = isMobile ? CELL_BUDGET.mobile : CELL_BUDGET.desktop;
    this.slotToBuilding = new Uint8Array(this.maxStaticInstances);
    this.slotToCell = new Int32Array(this.maxStaticInstances);
    for (let b = 0; b < CITY_GRID.maxLots; b += 1) {
      const map = new Int32Array(SOLVER.maxCellsPerBuilding);
      map.fill(-1);
      this.cellToSlot.push(map);
    }

    this.scene.fog = new THREE.FogExp2(ART.horizonHex, ART.fogDensity);
    this.camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.1, 220);

    // Block Buster Lighting: warm sunlit directional key + cool sky hemisphere fill
    const hemi = new THREE.HemisphereLight(ART.skyFillHex, ART.groundFillHex, ART.fillIntensity);
    const sun = new THREE.DirectionalLight(ART.sunHex, ART.sunIntensity);
    sun.position.set(...ART.sunDir).multiplyScalar(80);
    sun.position.z -= 15;
    sun.target.position.set(0, 0, -15);
    this.scene.add(sun.target);
    if (!isMobile) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.bias = -0.0006;
      sun.shadow.normalBias = 0.04;
      sun.shadow.camera.near = 5;
      sun.shadow.camera.far = 160;
      sun.shadow.camera.left = -52;
      sun.shadow.camera.right = 52;
      sun.shadow.camera.top = 45;
      sun.shadow.camera.bottom = -45;
    }
    this.scene.add(hemi, sun);
    this.sky = new SkyDome(isMobile);
    this.scene.add(this.sky.mesh);
    this.fx = new SoftParticles(isMobile ? 160 : 420, isMobile ? 120 : 200);
    this.scene.add(this.fx.mesh);
    this.flashLight = new THREE.PointLight(0xffa04a, 0, 26, 1.4);
    this.scene.add(this.flashLight);

    // Single reusable flamethrower muzzle light (visible=false when idle, no shadow map)
    this.flamethrowerLight = new THREE.PointLight(0xff8c33, 0, 9.5, 1.6);
    this.flamethrowerLight.visible = false;
    this.flamethrowerLight.castShadow = false;
    this.scene.add(this.flamethrowerLight);

    // Ground plane
    const asphaltTex = this.createAsphaltTexture();
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(LOT_BOUNDS.size, LOT_BOUNDS.size),
      new THREE.MeshLambertMaterial({ color: 0xffffff, map: asphaltTex }),
    );
    ground.rotation.x = -Math.PI * 0.5;
    ground.receiveShadow = !isMobile;
    this.scene.add(ground);

    // Street details InstancedMesh (sidewalks, curbs, crosswalks, centerlines, parks, plazas — 1 draw call)
    this.streetDetailsMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, STREET_DETAIL_CAP);
    this.streetDetailsMesh.frustumCulled = false;
    this.streetDetailsMesh.castShadow = false;
    this.streetDetailsMesh.receiveShadow = !isMobile;
    this.initInstanceColors(this.streetDetailsMesh, STREET_DETAIL_CAP);
    this.buildStreetDetails();
    this.scene.add(this.streetDetailsMesh);

    // Distant horizon hills, coastal embankments, and muted skyline silhouettes (1 draw call)
    this.horizonMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, HORIZON_CAP);
    this.horizonMesh.frustumCulled = false;
    this.horizonMesh.castShadow = false;
    this.horizonMesh.receiveShadow = false;
    this.initInstanceColors(this.horizonMesh, HORIZON_CAP);
    this.buildHorizon();
    this.scene.add(this.horizonMesh);

    // 1. Static city InstancedMesh (exposed cells only)
    const staticBox = createKindBox(this.maxStaticInstances);
    this.staticKinds = staticBox.kinds;
    this.staticMesh = new THREE.InstancedMesh(
      staticBox.geo,
      this.cellMat,
      this.maxStaticInstances,
    );
    this.staticMesh.frustumCulled = false;
    this.staticMesh.castShadow = !isMobile;
    this.staticMesh.receiveShadow = !isMobile;
    this.initInstanceColors(this.staticMesh, this.maxStaticInstances);
    this.scene.add(this.staticMesh);

    // 2. Pooled per-chunk InstancedMeshes (12 mobile / 16 desktop)
    const maxChunks = isMobile ? SOLVER.chunkPoolMobile : SOLVER.chunkPoolCapacity;
    this.chunkDustTimer = new Float32Array(maxChunks);
    this.chunkWasActive = new Uint8Array(maxChunks);
    this.chunkLast = new Float32Array(maxChunks * 3);
    for (let i = 0; i < maxChunks; i += 1) {
      const chunkBox = createKindBox(SOLVER.maxCellsPerBuilding);
      this.chunkKinds.push(chunkBox.kinds);
      const mesh = new THREE.InstancedMesh(
        chunkBox.geo,
        this.cellMat,
        SOLVER.maxCellsPerBuilding,
      );
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.castShadow = !isMobile && i < 4;
      mesh.receiveShadow = !isMobile;
      this.initInstanceColors(mesh, SOLVER.maxCellsPerBuilding);
      this.chunkMeshes.push(mesh);
      this.scene.add(mesh);
    }

    // 3. Street & plaza props InstancedMesh
    this.propMeshes = {
      trash_can: new THREE.InstancedMesh(createBinGeometry(), this.paintedMat, MAX_PROPS),
      crate: new THREE.InstancedMesh(createCrateGeometry(), this.paintedMat, MAX_PROPS),
      cafe_chair: new THREE.InstancedMesh(createChairGeometry(), this.paintedMat, MAX_PROPS),
      mailbox: new THREE.InstancedMesh(createMailboxGeometry(), this.paintedMat, MAX_PROPS),
      streetlamp: new THREE.InstancedMesh(createLampGeometry(), this.paintedMat, MAX_PROPS),
    };
    this.propMeshList = Object.values(this.propMeshes);
    for (const m of this.propMeshList) {
      m.count = 0;
      m.frustumCulled = false;
      m.castShadow = !isMobile;
      m.receiveShadow = !isMobile;
      this.initInstanceColors(m, MAX_PROPS);
      this.scene.add(m);
    }

    this.carsMesh = new THREE.InstancedMesh(createCarGeometry(), this.paintedMat, MAX_PROPS);
    this.treesMesh = new THREE.InstancedMesh(createTreeGeometry(), this.paintedMat, TREE_CAP);
    for (const m of [this.carsMesh, this.treesMesh]) {
      m.count = 0;
      m.frustumCulled = false;
      m.castShadow = !isMobile;
      m.receiveShadow = !isMobile;
      this.initInstanceColors(m, m === this.carsMesh ? MAX_PROPS : TREE_CAP);
      this.scene.add(m);
    }

    // 4. Debris ring-buffer InstancedMesh
    const debrisCap = isMobile ? COLLAPSE.debrisCapMobile : COLLAPSE.debrisCapDesktop;
    this.debrisMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, debrisCap);
    this.debrisMesh.count = 0;
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.castShadow = !isMobile;
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.debrisMesh, debrisCap);
    this.scene.add(this.debrisMesh);

    // 4b. Pooled throwables, clink sparks & 16 rocket/missile slots InstancedMesh (1 draw call)
    this.projectilesMesh = new THREE.InstancedMesh(this.unitBoxGeo, this.cellMat, 72);
    this.projectilesMesh.count = 0;
    this.projectilesMesh.frustumCulled = false;
    this.projectilesMesh.castShadow = false;
    this.projectilesMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.projectilesMesh, 72);
    this.scene.add(this.projectilesMesh);

    // 4d. Walking & Verlet Ragdoll NPCs InstancedMesh (9 boxes per NPC: 6 limbs + 3 face features, 1 draw call)
    const npcCap = (isMobile ? NPC.maxMobile : NPC.maxDesktop) * NPC_BOXES_PER_NPC;
    this.npcsMesh = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.15), this.cellMat, npcCap);
    this.npcsMesh.count = 0;
    this.npcsMesh.frustumCulled = false;
    this.npcsMesh.castShadow = !isMobile;
    this.npcsMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.initInstanceColors(this.npcsMesh, npcCap);
    this.scene.add(this.npcsMesh);

  }

  private initInstanceColors(mesh: THREE.InstancedMesh, capacity: number): void {
    this.tmpColor.setHex(0xffffff);
    for (let i = 0; i < capacity; i += 1) {
      mesh.setColorAt(i, this.tmpColor);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }

  private createAsphaltTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#565460';
      ctx.fillRect(0, 0, 256, 256);
      let s = 0x51a7f3;
      const next = () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
      };
      for (let i = 0; i < 2400; i += 1) {
        const x = Math.floor(next() * 256);
        const y = Math.floor(next() * 256);
        const v = 74 + Math.floor(next() * 22);
        ctx.fillStyle = `rgb(${v}, ${v - 1}, ${v + 8})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(28, 28);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  private buildHorizon(): void {
    let idx = 0;
    const addBlock = (
      x: number,
      y: number,
      z: number,
      sx: number,
      sy: number,
      sz: number,
      hex: number,
      yaw = 0,
    ) => {
      if (idx >= HORIZON_CAP) return;
      this.dummy.position.set(x, y, z);
      this.dummy.rotation.set(0, yaw, 0);
      this.dummy.scale.set(sx, sy, sz);
      this.dummy.updateMatrix();
      this.horizonMesh.setMatrixAt(idx, this.dummy.matrix);
      this.tmpColor.setHex(hex);
      this.horizonMesh.setColorAt(idx, this.tmpColor);
      idx += 1;
    };

    // Rolling perimeter green hills & coastal embankments (radius 60..108)
    for (let i = 0; i < 28; i += 1) {
      const angle = (i / 28) * Math.PI * 2;
      const dist = 74 + (i % 3) * 14;
      const hx = Math.cos(angle) * dist;
      const hz = Math.sin(angle) * dist;
      const h = 4.5 + (i % 4) * 2.2;
      const w = 18 + (i % 5) * 4;
      addBlock(hx, h * 0.5 - 0.5, hz, w, h, 14, i % 2 === 0 ? 0x5c8c5e : 0x679966, angle);
    }

    // Muted distant skyline silhouettes fading into FogExp2
    const skylinePalette = [0xb79aa0, 0xc7a79c, 0xa08fa6, 0xd2b3a0];
    for (let i = 0; i < 40; i += 1) {
      const angle = (i / 40) * Math.PI * 2 + 0.08;
      const dist = 62 + ((i * 13) % 36);
      const bx = Math.cos(angle) * dist;
      const bz = Math.sin(angle) * dist;
      const bh = 8 + ((i * 7) % 18);
      const bw = 6 + (i % 4) * 2.2;
      addBlock(bx, bh * 0.5 - 0.2, bz, bw, bh, bw, skylinePalette[i % skylinePalette.length], angle * 0.5);
    }

    this.horizonMesh.count = idx;
    this.horizonMesh.instanceMatrix.needsUpdate = true;
    if (this.horizonMesh.instanceColor) {
      this.horizonMesh.instanceColor.needsUpdate = true;
    }
  }

  private buildStreetDetails(sim?: CitySim): void {
    let idx = 0;
    let trees = 0;
    const addBox = (
      x: number,
      y: number,
      z: number,
      sx: number,
      sy: number,
      sz: number,
      hex: number,
    ) => {
      if (idx >= STREET_DETAIL_CAP) return;
      this.dummy.position.set(x, y, z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(sx, sy, sz);
      this.dummy.updateMatrix();
      this.streetDetailsMesh.setMatrixAt(idx, this.dummy.matrix);
      this.tmpColor.setHex(hex);
      this.streetDetailsMesh.setColorAt(idx, this.tmpColor);
      idx += 1;
    };

    // Raised sidewalks + lot terrain themes (Standard, Park, Plaza, Industrial)
    for (let r = 0; r < CITY_GRID.rows; r += 1) {
      for (let c = 0; c < CITY_GRID.cols; c += 1) {
        const cx = CITY_GRID.originX + c * CITY_GRID.lotPitch + 5;
        const cz = CITY_GRID.originZ + r * CITY_GRID.lotPitch + 5;
        const kind = sim ? sim.lotGroundKinds[r * CITY_GRID.cols + c] : LotGroundKind.STANDARD;

        if (kind === LotGroundKind.PARK) {
          addBox(cx, 0.04, cz, 11.6, 0.08, 11.6, 0xc9b8a4);
          addBox(cx, 0.09, cz, 10.6, 0.05, 10.6, 0x7fb24f);
          addBox(cx, 0.11, cz, 10.4, 0.03, 1.4, 0xead9bd);
          addBox(cx, 0.11, cz, 1.4, 0.03, 10.4, 0xead9bd);
          // Low-poly trees & planters in park corners
          for (const [ox, oz] of [[-3.3, -3.3], [3.3, -3.3], [-3.3, 3.3], [3.3, 3.3]]) {
            addBox(cx + ox, 0.25, cz + oz, 1.4, 0.3, 1.4, 0x9c8266);
            if (trees < TREE_CAP && this.treesMesh) {
              this.dummy.position.set(cx + ox, 0.3, cz + oz);
              this.dummy.rotation.set(0, trees * 1.9, 0);
              this.dummy.scale.setScalar(1.05 + (trees % 3) * 0.16);
              this.dummy.updateMatrix();
              this.treesMesh.setMatrixAt(trees, this.dummy.matrix);
              trees += 1;
            }
          }
        } else if (kind === LotGroundKind.PLAZA) {
          addBox(cx, 0.04, cz, 11.8, 0.08, 11.8, 0xbfae9c);
          addBox(cx, 0.09, cz, 10.8, 0.04, 10.8, 0xeadcc6);
          addBox(cx, 0.11, cz, 4.6, 0.03, 4.6, 0xd8a27e);
          for (const [bx, bz] of [[-4.8, -4.8], [4.8, -4.8], [-4.8, 4.8], [4.8, 4.8]]) {
            addBox(cx + bx, 0.42, cz + bz, 0.32, 0.68, 0.32, 0x5c6870);
          }
        } else if (kind === LotGroundKind.INDUSTRIAL) {
          addBox(cx, 0.04, cz, 11.4, 0.08, 11.4, 0xa39686);
          addBox(cx, 0.08, cz, 10.4, 0.04, 10.4, 0xb8a88f);
          for (let h = -4; h <= 4; h += 2) {
            addBox(cx + h, 0.11, cz + 5.1, 0.9, 0.03, 0.45, h % 4 === 0 ? 0xf2bf38 : 0x2b3036);
          }
        } else {
          addBox(cx, 0.035, cz, 11.6, 0.07, 11.6, 0xb9a996);
          addBox(cx, 0.075, cz, 11.0, 0.05, 11.0, 0xd8c8b2);
        }
      }
    }

    // Dashed road centerlines & stop bars between lots
    for (let k = 0; k < 3; k += 1) {
      const roadPosX = CITY_GRID.originX + k * CITY_GRID.lotPitch + 12.5;
      const roadPosZ = CITY_GRID.originZ + k * CITY_GRID.lotPitch + 12.5;
      for (let seg = -28; seg <= 24; seg += 7) {
        addBox(roadPosX, 0.015, seg, 0.28, 0.03, 3.0, 0xf3c64f);
        addBox(seg, 0.015, roadPosZ, 3.0, 0.03, 0.28, 0xf3c64f);
      }
      addBox(roadPosX, 0.016, 12.5, 0.9, 0.02, 0.9, 0x4f5a63);
    }

    // Crosswalk stripes near the spawn plaza
    const plazaX = CITY_GRID.originX + CITY_GRID.spawnCol * CITY_GRID.lotPitch + 5;
    const plazaZ = CITY_GRID.originZ + CITY_GRID.spawnRow * CITY_GRID.lotPitch + 5;
    for (let s = -3; s <= 3; s += 1) {
      addBox(plazaX + s * 1.1, 0.02, plazaZ - 7.5, 0.55, 0.03, 2.2, 0xe8edf0);
    }

    if (this.treesMesh) {
      this.treesMesh.count = trees;
      this.treesMesh.instanceMatrix.needsUpdate = true;
    }
    this.streetDetailsMesh.count = idx;
    this.streetDetailsMesh.instanceMatrix.needsUpdate = true;
    if (this.streetDetailsMesh.instanceColor) {
      this.streetDetailsMesh.instanceColor.needsUpdate = true;
    }
  }

  private facadeColorForCell(
    bIdx: number, mat: MaterialId, x: number, y: number, z: number, ny: number,
  ): number {
    if (mat === MaterialId.GLASS) return GLASS_HEX;
    const f = FACADES[(bIdx * 5 + 1) % FACADES.length];
    if (mat === MaterialId.WOOD) return y === ny - 1 ? 0x9c6236 : 0xd39a5c;
    if (y === 0) return f.base;
    if (y === ny - 1) return f.trim;
    if (mat === MaterialId.STEEL) return 0x66738c;
    if (mat === MaterialId.BRICK) return y === 1 || (x + z) % 5 === 0 ? f.accent : f.wall;
    return y % 6 === 0 ? f.trim : f.wall;
  }

  setFovPunch(extraDeg: number): void {
    const target = BASE_FOV + extraDeg;
    if (Math.abs(target - this.currentFov) > 0.05) {
      this.currentFov = target;
      this.camera.fov = target;
      this.camera.updateProjectionMatrix();
    }
  }

  rebuildStaticCity(sim: CitySim): void {
    this.staticCount = 0;
    this.fx.clear();
    this.projectilesMesh.count = 0;
    this.buildStreetDetails(sim);

    for (let b = 0; b < sim.activeBuildingCount; b += 1) {
      const g = sim.buildings[b];
      const map = this.cellToSlot[b];
      map.fill(-1, 0, g.totalCells);

      for (let y = 0; y < g.ny; y += 1) {
        for (let z = 0; z < g.nz; z += 1) {
          for (let x = 0; x < g.nx; x += 1) {
            const idx = g.cellIndex(x, y, z);
            if (g.exposed[idx] === 0) continue;
            const mat = g.material[idx] as MaterialId;
            if (mat === MaterialId.AIR) continue;
            const colorHex = sim.sliceMode
              ? MATERIALS[mat].colorHex
              : this.facadeColorForCell(b, mat, x, y, z, g.ny);
            this.appendStaticCell(
              b,
              idx,
              g.ox + x + 0.5,
              g.oy + y + 0.5,
              g.oz + z + 0.5,
              colorHex,
              mat,
            );
          }
        }
      }
      g.clearRenderDeltas();
    }

    this.staticMesh.count = this.staticCount;
    this.staticMesh.instanceMatrix.needsUpdate = true;
    this.staticKinds.needsUpdate = true;
    if (this.staticMesh.instanceColor) {
      this.staticMesh.instanceColor.needsUpdate = true;
    }
    if (this.staticCount > 0) {
      this.staticMesh.computeBoundingSphere();
    }

    for (const cm of this.chunkMeshes) {
      cm.visible = false;
      cm.count = 0;
    }
    this.debrisMesh.count = 0;
    this.flashLight.intensity = 0;
    this.chunkWasActive.fill(0);
    this.flamethrowerLight.visible = false;
    this.flashTimer = 0;
    this.shakeTimer = 0;
    this.syncProps(sim);
    this.syncNpcs(sim);
  }

  private appendStaticCell(
    buildingIndex: number,
    cellIdx: number,
    wx: number,
    wy: number,
    wz: number,
    colorHex: number,
    kind: number,
  ): void {
    if (this.staticCount >= this.maxStaticInstances) return;
    const slot = this.staticCount;
    this.staticCount += 1;
    this.cellToSlot[buildingIndex][cellIdx] = slot;
    this.slotToBuilding[slot] = buildingIndex;
    this.slotToCell[slot] = cellIdx;

    const arr = this.staticMesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    arr[o] = 1; arr[o + 1] = 0; arr[o + 2] = 0; arr[o + 3] = 0;
    arr[o + 4] = 0; arr[o + 5] = 1; arr[o + 6] = 0; arr[o + 7] = 0;
    arr[o + 8] = 0; arr[o + 9] = 0; arr[o + 10] = 1; arr[o + 11] = 0;
    arr[o + 12] = wx; arr[o + 13] = wy; arr[o + 14] = wz; arr[o + 15] = 1;

    this.tmpColor.setHex(colorHex);
    this.staticMesh.setColorAt(slot, this.tmpColor);
    (this.staticKinds.array as Float32Array)[slot] = kind;
  }

  private swapRemoveStaticCell(buildingIndex: number, cellIdx: number): void {
    const map = this.cellToSlot[buildingIndex];
    const slot = map[cellIdx];
    if (slot < 0) return;

    const lastSlot = this.staticCount - 1;
    if (slot !== lastSlot) {
      this.staticMesh.getMatrixAt(lastSlot, this.tmpMatrix);
      this.staticMesh.setMatrixAt(slot, this.tmpMatrix);
      this.staticMesh.getColorAt(lastSlot, this.tmpColor);
      this.staticMesh.setColorAt(slot, this.tmpColor);

      const kinds = this.staticKinds.array as Float32Array;
      kinds[slot] = kinds[lastSlot];
      const movedB = this.slotToBuilding[lastSlot];
      const movedC = this.slotToCell[lastSlot];
      this.slotToBuilding[slot] = movedB;
      this.slotToCell[slot] = movedC;
      this.cellToSlot[movedB][movedC] = slot;
    }

    map[cellIdx] = -1;
    this.staticCount -= 1;
  }

  triggerFlash(x: number, y: number, z: number, radius: number): void {
    this.fx.explosion(x, y, z, radius);
    this.flashLight.position.set(x, y + 0.5, z);
    this.flashTimer = 0.22;
  }

  triggerCameraShake(amp: number, durationSec: number): void {
    this.shakeAmp = Math.max(this.shakeAmp, amp);
    this.shakeTimer = Math.max(this.shakeTimer, durationSec);
  }

  getStaticInstanceCount(): number {
    return this.staticCount;
  }

  resize(width: number, height: number): void {
    this.camera.aspect = Math.max(0.25, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  sync(sim: CitySim, dt: number): void {
    // 1. Apply incremental static cell deltas (O(1) swap-remove & append)
    let staticDirty = false;
    let colorDirty = false;

    for (let b = 0; b < sim.activeBuildingCount; b += 1) {
      const g = sim.buildings[b];
      if (g.removedCount > 0) {
        staticDirty = true;
        for (let i = 0; i < g.removedCount; i += 1) {
          this.swapRemoveStaticCell(b, g.removedIndices[i]);
        }
      }
      if (g.addedExposedCount > 0) {
        staticDirty = true;
        for (let i = 0; i < g.addedExposedCount; i += 1) {
          const idx = g.addedExposedIndices[i];
          if (g.exposed[idx] === 0 || g.material[idx] === 0) continue;
          if (this.cellToSlot[b][idx] >= 0) continue;
          const y = Math.floor(idx / g.strideY);
          const rem = idx - y * g.strideY;
          const z = Math.floor(rem / g.nx);
          const x = rem - z * g.nx;
          const mat = g.material[idx] as MaterialId;
          const hex = sim.sliceMode
            ? MATERIALS[mat].colorHex
            : this.facadeColorForCell(b, mat, x, y, z, g.ny);
          this.appendStaticCell(b, idx, g.ox + x + 0.5, g.oy + y + 0.5, g.oz + z + 0.5, hex, mat);
        }
      }
      g.clearRenderDeltas();
    }

    // Zero-draw-call burning/charred facade tinting directly on staticMesh instanceColor
    const fire = sim.fire;
    for (let i = 0; i < fire.activeBurningCount; i += 1) {
      const b = fire.burnB[i];
      const c = fire.burnC[i];
      const slot = this.cellToSlot[b]?.[c] ?? -1;
      if (slot >= 0) {
        const isChar = fire.burnTimer[i] < 3.0;
        this.tmpColor.setHex(isChar ? 0x2c2422 : 0xff6a2b);
        this.staticMesh.setColorAt(slot, this.tmpColor);
        colorDirty = true;
      }
    }

    if (staticDirty) {
      this.staticMesh.count = this.staticCount;
      this.staticMesh.instanceMatrix.needsUpdate = true;
      this.staticKinds.needsUpdate = true;
      colorDirty = true;
    }
    if (colorDirty && this.staticMesh.instanceColor) {
      this.staticMesh.instanceColor.needsUpdate = true;
    }

    // 2. Sync pooled per-chunk InstancedMeshes
    for (let i = 0; i < this.chunkMeshes.length; i += 1) {
      const slot = sim.collapse.chunks[i];
      const mesh = this.chunkMeshes[i];
      if (!slot || !slot.active) {
        if (this.chunkWasActive[i]) {
          this.chunkWasActive[i] = 0;
          this.fx.dustBurst(this.chunkLast[i * 3], 0.4, this.chunkLast[i * 3 + 2], this.isMobile ? 24 : 60, 7, 11);
        }
        mesh.visible = !this.chunksWarm; // first frame uploads the fixed pool, so no hitch on first collapse
        mesh.count = 0;
        continue;
      }

      if (slot.needsMeshUpload) {
        slot.needsMeshUpload = false;
        for (let k = 0; k < slot.exposedCount; k += 1) {
          this.dummy.position.set(
            slot.localX[k] + 0.5,
            slot.localY[k] + 0.5,
            slot.localZ[k] + 0.5,
          );
          this.dummy.rotation.set(0, 0, 0);
          this.dummy.scale.setScalar(1);
          this.dummy.updateMatrix();
          mesh.setMatrixAt(k, this.dummy.matrix);
          const matId = slot.matId[k] as MaterialId;
          // Keep the standing building's paint while it falls (it used to switch to raw material colours)
          const src = sim.buildings[slot.sourceBuildingId];
          const by = Math.round(slot.posY + slot.localY[k] - (src?.oy ?? 0));
          this.tmpColor.setHex(
            src && !sim.sliceMode
              ? this.facadeColorForCell(slot.sourceBuildingId, matId, slot.localX[k], by, slot.localZ[k], src.ny)
              : (MATERIALS[matId]?.colorHex ?? 0xb7bdc2),
          );
          (this.chunkKinds[i].array as Float32Array)[k] = matId;
          mesh.setColorAt(k, this.tmpColor);
        }
        mesh.count = slot.exposedCount;
        this.chunkKinds[i].needsUpdate = true;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) {
          mesh.instanceColor.needsUpdate = true;
        }
      }

      mesh.visible = true;
      mesh.position.set(slot.posX, slot.posY, slot.posZ);
      mesh.quaternion.set(slot.quatX, slot.quatY, slot.quatZ, slot.quatW);
      this.emitChunkDust(i, slot, mesh, dt);
    }

    this.chunksWarm = true;

    // 3. Sync props
    this.syncProps(sim);

    // 4. Sync debris ring buffer
    let dCount = 0;
    for (let i = 0; i < sim.collapse.debris.length; i += 1) {
      const d = sim.collapse.debris[i];
      if (!d.active) continue;
      this.dummy.position.set(d.x, d.y, d.z);
      this.dummy.rotation.set(d.rx, d.ry, d.rz);
      this.dummy.scale.setScalar(d.scale);
      this.dummy.updateMatrix();
      this.debrisMesh.setMatrixAt(dCount, this.dummy.matrix);
      this.tmpColor.setHex(d.colorHex);
      this.debrisMesh.setColorAt(dCount, this.tmpColor);
      dCount += 1;
    }
    this.debrisMesh.count = dCount;
    if (dCount > 0) {
      this.debrisMesh.instanceMatrix.needsUpdate = true;
      if (this.debrisMesh.instanceColor) {
        this.debrisMesh.instanceColor.needsUpdate = true;
      }
    }

    // 4b. Sync throwables, clink sparks & 16 rocket/missile slots
    let tCount = 0;
    for (let i = 0; i < sim.throwables.items.length && tCount < 72; i += 1) {
      const item = sim.throwables.items[i];
      if (!item.active) continue;
      this.dummy.position.set(item.x, item.y, item.z);
      this.dummy.rotation.set(0, 0, 0);
      if (item.kind === 'dynamite') {
        this.dummy.scale.set(0.24, 0.24, 0.42);
        const blink = item.fuseTimer <= 0.45 && Math.floor(item.fuseTimer * 16) % 2 === 0;
        this.tmpColor.setHex(blink ? 0xffd447 : 0xd93829);
      } else {
        this.dummy.scale.setScalar(0.16);
        this.tmpColor.setHex(0xff7a3d);
      }
      this.dummy.updateMatrix();
      this.projectilesMesh.setMatrixAt(tCount, this.dummy.matrix);
      this.projectilesMesh.setColorAt(tCount, this.tmpColor);
      tCount += 1;
    }
    for (let i = 0; i < sim.throwables.sparks.length && tCount < 72; i += 1) {
      const sp = sim.throwables.sparks[i];
      if (!sp.active) continue;
      this.dummy.position.set(sp.x, sp.y, sp.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(0.11);
      this.dummy.updateMatrix();
      this.projectilesMesh.setMatrixAt(tCount, this.dummy.matrix);
      this.tmpColor.setHex(0xffdf4d);
      this.projectilesMesh.setColorAt(tCount, this.tmpColor);
      tCount += 1;
    }
    for (let i = 0; i < sim.player.rockets.length && tCount < 72; i += 1) {
      const r = sim.player.rockets[i];
      if (!r.active) continue;
      this.dummy.position.set(r.x, r.y, r.z);
      this.dummy.lookAt(r.x + r.vx, r.y + r.vy, r.z + r.vz);
      this.dummy.scale.set(0.22, 0.22, 0.7);
      this.dummy.updateMatrix();
      this.projectilesMesh.setMatrixAt(tCount, this.dummy.matrix);
      this.tmpColor.setHex(PALETTE.rocketHex);
      this.projectilesMesh.setColorAt(tCount, this.tmpColor);
      tCount += 1;
    }
    this.projectilesMesh.count = tCount;
    if (tCount > 0) {
      this.projectilesMesh.instanceMatrix.needsUpdate = true;
      if (this.projectilesMesh.instanceColor) {
        this.projectilesMesh.instanceColor.needsUpdate = true;
      }
    }

    // 4c. Sync burning embers, buoyant tapered flame jet puffs & warm-tan dust plumes inside fireMesh
    const nowPhase = performance.now() * 0.012;
    this.fx.beginTransient();
    for (let i = 0; i < fire.activeBurningCount; i += 1) {
      const pulse = 0.85 + Math.sin(nowPhase + i * 1.7) * 0.2;
      const x = fire.burnWx[i], y = fire.burnWy[i], z = fire.burnWz[i];
      this.fx.pushTransient(x, y + 0.45, z, 1.7 * pulse, 0.8, 0.9, i % 2 === 0 ? 0xff6a1c : 0xffb238, (i * 0.37 + Math.floor(nowPhase * 1.4) * 0.13) % 1);
      if (Math.random() < 0.05) this.fx.emit(x, y + 1, z, 0.4, 2.2, 0.2, 2.2, 0.9, 3.2, 0.5, 0, 0x4b4447, 0.4, 0.3);
    }
    for (let i = 0; i < FIRE.maxFlamePuffs; i += 1) {
      if (fire.puffTtl[i] <= 0) continue;
      const age = 1 - fire.puffTtl[i] / fire.puffMaxTtl[i];
      const hex = age < 0.22 ? 0xffe9a0 : age < 0.68 ? 0xff7a26 : 0x4a4e54;
      this.fx.pushTransient(fire.puffX[i], fire.puffY[i], fire.puffZ[i], fire.puffScale[i] * 2.4, 0.85 * (1 - age * 0.6), age < 0.68 ? 0.9 : 0, hex, (i * 0.61) % 1);
    }
    for (let i = 0; i < FIRE.maxDustPuffs; i += 1) {
      if (fire.dustTtl[i] <= 0) continue;
      const life = fire.dustTtl[i] / fire.dustMaxTtl[i];
      this.fx.pushTransient(fire.dustX[i], fire.dustY[i], fire.dustZ[i], fire.dustScale[i] * (2.4 + 3.2 * (1 - life)), 0.55 * life, 0, 0xdcc3a2, (i * 0.43) % 1);
    }

    // 4d. Sync walking & Verlet ragdoll NPCs
    this.syncNpcs(sim);

    // 4e. Single reusable flamethrower muzzle PointLight
    const streaming = sim.player.streamingFlame && sim.player.toolId === 'flamethrower';
    if (streaming) {
      const cp = Math.cos(sim.player.pitch);
      const dx = -Math.sin(sim.player.yaw) * cp;
      const dy = Math.sin(sim.player.pitch);
      const dz = -Math.cos(sim.player.yaw) * cp;
      this.flamethrowerLight.visible = true;
      this.flamethrowerLight.position.set(
        sim.player.x + dx * 1.6,
        sim.player.eyeY + dy * 1.6,
        sim.player.z + dz * 1.6,
      );
      this.flamethrowerLight.intensity = 2.6 + Math.sin(nowPhase * 4.5) * 0.8;
    } else {
      this.flamethrowerLight.visible = false;
    }

    // 5. Sync explosion flash
    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      this.flashLight.intensity = (this.flashTimer / 0.22) ** 2 * 45;
    }

    // 6. Sync camera to player pose + trauma shake
    let sx = 0;
    let sy = 0;
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const t = performance.now() * 0.05;
      sx = Math.sin(t * 1.9) * this.shakeAmp;
      sy = Math.cos(t * 2.5) * this.shakeAmp * 0.7;
      if (this.shakeTimer === 0) this.shakeAmp = 0;
    }

    this.camera.position.set(sim.player.x + sx, sim.player.eyeY + sy, sim.player.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = sim.player.yaw;
    this.camera.rotation.x = sim.player.pitch;
    this.sky.update(this.camera, dt);
    this.fx.update(dt, this.camera.position);
  }

  private emitChunkDust(i: number, slot: CitySim['collapse']['chunks'][number], mesh: THREE.InstancedMesh, dt: number): void {
    if (slot.exposedCount === 0) return;
    this.chunkWasActive[i] = slot.cellCount > 40 || this.chunkWasActive[i] ? 1 : 0;
    const speed = Math.abs(slot.angVel) * slot.heightSpan * 0.5 + Math.hypot(slot.velX, slot.velY, slot.velZ);
    this.chunkDustTimer[i] += dt * Math.min(this.isMobile ? 26 : 70, 6 + speed * 3) * (slot.shattering ? 2 : 1);
    while (this.chunkDustTimer[i] >= 1) {
      this.chunkDustTimer[i] -= 1;
      const k = Math.floor(Math.random() * slot.exposedCount);
      this.tmpVecA.set(slot.localX[k] + 0.5, slot.localY[k] + 0.5, slot.localZ[k] + 0.5);
      mesh.updateMatrixWorld();
      this.tmpVecA.applyMatrix4(mesh.matrixWorld);
      this.chunkLast.set([this.tmpVecA.x, this.tmpVecA.y, this.tmpVecA.z], i * 3);
      const s = 2.2 + Math.random() * 2.2;
      this.fx.emit(this.tmpVecA.x, Math.max(0.4, this.tmpVecA.y), this.tmpVecA.z, (Math.random() - 0.5) * 3, Math.random() * 1.5, (Math.random() - 0.5) * 3, 1.8 + Math.random(), s, s * 2.4, 0.5, 0, 0xf2dcbc, 1.4, 0.1);
    }
  }

  private syncNpcs(sim: CitySim): void {
    const npcs = sim.npcs;
    let count = 0;

    const emitNpcColor = (hex: number, burning: boolean) => {
      this.tmpColor.setHex(hex);
      if (burning) {
        this.tmpColor.lerp(this.tmpEmberColor, 0.55);
      }
      this.npcsMesh.setColorAt(count, this.tmpColor);
    };

    const emitFaceOnHead = (headMat: THREE.Matrix4, st: NpcState, burning: boolean) => {
      const eyeColor = 0x161c24;
      const mouthColor = st === NpcState.FLEE || burning ? 0x8f2424 : 0x2a1f1f;
      const eyeScaleY = st === NpcState.RAGDOLL ? 0.06 : st === NpcState.WALK ? 0.14 : 0.21;
      const eyeScaleX = st === NpcState.RAGDOLL ? 0.20 : 0.16;
      const mouthW = st === NpcState.WALK ? 0.30 : 0.24;
      const mouthH = st === NpcState.WALK ? 0.08 : st === NpcState.GASP ? 0.18 : 0.24;

      // Left Eye (child of headMat, +Z face)
      this.tmpNpcTransMat.makeTranslation(-0.22, 0.12, 0.52);
      this.tmpNpcScaleMat.makeScale(eyeScaleX, eyeScaleY, 0.08);
      this.tmpNpcPartMat.copy(headMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcScaleMat);
      this.npcsMesh.setMatrixAt(count, this.tmpNpcPartMat);
      this.tmpColor.setHex(eyeColor);
      this.npcsMesh.setColorAt(count, this.tmpColor);
      count += 1;

      // Right Eye
      this.tmpNpcTransMat.makeTranslation(0.22, 0.12, 0.52);
      this.tmpNpcScaleMat.makeScale(eyeScaleX, eyeScaleY, 0.08);
      this.tmpNpcPartMat.copy(headMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcScaleMat);
      this.npcsMesh.setMatrixAt(count, this.tmpNpcPartMat);
      this.tmpColor.setHex(eyeColor);
      this.npcsMesh.setColorAt(count, this.tmpColor);
      count += 1;

      // Mouth
      this.tmpNpcTransMat.makeTranslation(0, -0.20, 0.52);
      this.tmpNpcScaleMat.makeScale(mouthW, mouthH, 0.08);
      this.tmpNpcPartMat.copy(headMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcScaleMat);
      this.npcsMesh.setMatrixAt(count, this.tmpNpcPartMat);
      this.tmpColor.setHex(mouthColor);
      this.npcsMesh.setColorAt(count, this.tmpColor);
      count += 1;
    };

    const addLimb = (
      ax: number,
      ay: number,
      az: number,
      bx: number,
      by: number,
      bz: number,
      w: number,
      d: number,
      scale: number,
      colorHex: number,
      burning: boolean,
    ) => {
      this.tmpVecA.set(ax, ay, az);
      this.tmpVecB.set(bx, by, bz);
      this.tmpDir.subVectors(this.tmpVecB, this.tmpVecA);
      const len = Math.max(0.05, this.tmpDir.length());
      this.tmpDir.divideScalar(len);
      this.tmpQuat.setFromUnitVectors(this.tmpUp, this.tmpDir);

      this.dummy.position.addVectors(this.tmpVecA, this.tmpVecB).multiplyScalar(0.5);
      this.dummy.quaternion.copy(this.tmpQuat);
      this.dummy.scale.set(w * scale, len * scale, d * scale);
      this.dummy.updateMatrix();
      this.npcsMesh.setMatrixAt(count, this.dummy.matrix);
      emitNpcColor(colorHex, burning);
      count += 1;
    };

    for (let i = 0; i < npcs.maxNpcs; i += 1) {
      const st = npcs.state[i];
      if (st === NpcState.INACTIVE) continue;

      const shirt = npcs.shirtColor[i];
      const pants = npcs.pantsColor[i];
      const skin = npcs.skinColor[i];
      const burning = npcs.onFireTimer[i] > 0;

      if (st === NpcState.RAGDOLL) {
        const slot = npcs.ragdollSlot[i];
        if (slot < 0 || npcs.ragActive[slot] === 0) continue;
        const sc = npcs.ragScale[slot];
        if (sc <= 0.02) continue;
        const b = slot * RAGDOLL_NODES;
        // 0=pelvis, 1=chest, 2=head, 3=handL, 4=handR, 5=feet
        addLimb(npcs.nodeX[b], npcs.nodeY[b], npcs.nodeZ[b], npcs.nodeX[b + 1], npcs.nodeY[b + 1], npcs.nodeZ[b + 1], 0.34, 0.22, sc, shirt, burning);
        addLimb(npcs.nodeX[b + 1], npcs.nodeY[b + 1], npcs.nodeZ[b + 1], npcs.nodeX[b + 2], npcs.nodeY[b + 2], npcs.nodeZ[b + 2], 0.28, 0.28, sc, skin, burning);
        this.tmpNpcHeadMat.copy(this.dummy.matrix);
        addLimb(npcs.nodeX[b + 1], npcs.nodeY[b + 1], npcs.nodeZ[b + 1], npcs.nodeX[b + 3], npcs.nodeY[b + 3], npcs.nodeZ[b + 3], 0.13, 0.13, sc, shirt, burning);
        addLimb(npcs.nodeX[b + 1], npcs.nodeY[b + 1], npcs.nodeZ[b + 1], npcs.nodeX[b + 4], npcs.nodeY[b + 4], npcs.nodeZ[b + 4], 0.13, 0.13, sc, shirt, burning);
        addLimb(npcs.nodeX[b], npcs.nodeY[b], npcs.nodeZ[b], npcs.nodeX[b + 5], npcs.nodeY[b + 5], npcs.nodeZ[b + 5], 0.26, 0.18, sc, pants, burning);
        emitFaceOnHead(this.tmpNpcHeadMat, NpcState.RAGDOLL, burning);
        continue;
      }

      // Joint-pinned standing/walking/gasp/flee pedestrian (6 limbs + 3 face boxes = 9 boxes)
      const px = npcs.x[i];
      const pz = npcs.z[i];
      const yaw = npcs.yaw[i];
      const swing = st === NpcState.GASP ? 0 : Math.sin(npcs.walkPhase[i]) * (st === NpcState.FLEE ? 0.85 : 0.48);
      const bob = st === NpcState.GASP ? 0 : Math.abs(Math.sin(npcs.walkPhase[i])) * (st === NpcState.FLEE ? 0.08 : 0.04);

      this.tmpNpcTransMat.makeTranslation(px, 0.92 + bob, pz);
      this.tmpNpcRotMat.makeRotationY(yaw);
      this.tmpNpcRootMat.copy(this.tmpNpcTransMat).multiply(this.tmpNpcRotMat);

      // Torso (child of root)
      this.tmpNpcScaleMat.makeScale(0.36, 0.50, 0.22);
      this.tmpNpcPartMat.copy(this.tmpNpcRootMat).multiply(this.tmpNpcScaleMat);
      this.npcsMesh.setMatrixAt(count, this.tmpNpcPartMat);
      emitNpcColor(shirt, burning);
      count += 1;

      // Head (child of root, slightly tilted back when fleeing/gasping)
      const headPitch = st === NpcState.FLEE || burning ? -0.18 : 0;
      this.tmpNpcTransMat.makeTranslation(0, 0.41, 0);
      this.tmpNpcRotMat.makeRotationX(headPitch);
      this.tmpNpcScaleMat.makeScale(0.28, 0.28, 0.28);
      this.tmpNpcHeadMat
        .copy(this.tmpNpcRootMat)
        .multiply(this.tmpNpcTransMat)
        .multiply(this.tmpNpcRotMat)
        .multiply(this.tmpNpcScaleMat);
      this.npcsMesh.setMatrixAt(count, this.tmpNpcHeadMat);
      emitNpcColor(skin, burning);
      count += 1;

      // Left & Right Legs (pinned at hip sockets y = -0.25)
      for (const side of [-1, 1]) {
        this.tmpNpcTransMat.makeTranslation(side * 0.10, -0.25, 0);
        this.tmpNpcRotMat.makeRotationX(side * swing);
        this.tmpNpcJointMat.copy(this.tmpNpcRootMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcRotMat);
        this.tmpNpcTransMat.makeTranslation(0, -0.31, 0);
        this.tmpNpcScaleMat.makeScale(0.14, 0.62, 0.16);
        this.tmpNpcPartMat.copy(this.tmpNpcJointMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcScaleMat);
        this.npcsMesh.setMatrixAt(count, this.tmpNpcPartMat);
        emitNpcColor(pants, burning);
        count += 1;
      }

      // Left & Right Arms (pinned at shoulder sockets y = +0.21; raised overhead in FLEE/GASP)
      for (const side of [-1, 1]) {
        this.tmpNpcTransMat.makeTranslation(side * 0.24, 0.21, 0);
        const armAngle =
          st === NpcState.FLEE || burning
            ? -2.55 + Math.sin(npcs.walkPhase[i] * 1.3 + side) * 0.45
            : st === NpcState.GASP
              ? -1.65
              : -side * swing * 0.9;
        this.tmpNpcRotMat.makeRotationX(armAngle);
        this.tmpNpcJointMat.copy(this.tmpNpcRootMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcRotMat);
        this.tmpNpcTransMat.makeTranslation(0, -0.22, 0);
        this.tmpNpcScaleMat.makeScale(0.12, 0.46, 0.12);
        this.tmpNpcPartMat.copy(this.tmpNpcJointMat).multiply(this.tmpNpcTransMat).multiply(this.tmpNpcScaleMat);
        this.npcsMesh.setMatrixAt(count, this.tmpNpcPartMat);
        emitNpcColor(shirt, burning);
        count += 1;
      }

      // Face expressions (children of headMat)
      emitFaceOnHead(this.tmpNpcHeadMat, st, burning);
    }

    this.npcsMesh.count = count;
    if (count > 0) {
      this.npcsMesh.instanceMatrix.needsUpdate = true;
      if (this.npcsMesh.instanceColor) {
        this.npcsMesh.instanceColor.needsUpdate = true;
      }
    }
  }

  private syncProps(sim: CitySim): void {
    for (const m of this.propMeshList) m.count = 0;
    let cars = 0;
    for (let i = 0; i < sim.props.activeCount; i += 1) {
      const p = sim.props.props[i];
      if (!p.active) continue;
      if (p.isCar) {
        this.dummy.position.set(p.x, p.y + 0.02, p.z);
        this.dummy.rotation.set(p.rx, p.rotY, p.rz);
        this.dummy.scale.setScalar(1);
        this.dummy.updateMatrix();
        this.carsMesh.setMatrixAt(cars, this.dummy.matrix);
        this.tmpColor.setHex(CAR_COLORS[i % CAR_COLORS.length]);
        this.carsMesh.setColorAt(cars, this.tmpColor);
        cars += 1;
        continue;
      }
      const mesh = this.propMeshes[p.kind as Exclude<PropKind, 'car'>];
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.rx, p.rotY, p.rz);
      this.dummy.scale.setScalar(1);
      this.dummy.updateMatrix();
      mesh.setMatrixAt(mesh.count, this.dummy.matrix);
      mesh.count += 1;
    }
    this.carsMesh.count = cars;
    this.carsMesh.instanceMatrix.needsUpdate = true;
    if (this.carsMesh.instanceColor) this.carsMesh.instanceColor.needsUpdate = true;
    for (const m of this.propMeshList) m.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    disposeObject3D(this.scene);
  }
}
