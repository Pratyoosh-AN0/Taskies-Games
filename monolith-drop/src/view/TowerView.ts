import * as THREE from 'three';
import { BlobShadow, createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import {
  LAYER_SPACING,
  getBridgeGroupAt,
  getOccupiedCells,
  isCellSupported,
  type BlockPose,
  type RollDir,
  type SimEvent,
  type StageDef,
} from '../sim/BlockSim';
import type { BlockSim } from '../sim/BlockSim';
import type { SkinDef } from '../data/skins';
import {
  createBackdropTexture,
  createFragileTextures,
  createMonolithTextures,
  createStoneTileTextures,
} from './MetalTextures';

const TILE_CAPACITY = 256;
const FRAGILE_CAPACITY = 128;
const SWITCH_CAPACITY = 32;
const GOAL_RIM_CAPACITY = 16;
const DUST_CAPACITY = 48;
const SHARD_CAPACITY = 64;
const PILLAR_CAPACITY = 16;
const EMBER_CAPACITY = 24;
const TILE_THICKNESS = 0.24;
const BASE_FOV = 42;
const ENTRY_WAVE_DURATION = 0.28;
const DROP_ENTRY_DURATION = 0.38;
const DROP_TICK_TOTAL = 6;
const HINT_DURATION = 1.6;

export interface SyncStageOptions {
  dropIn?: boolean;
  onDropTick?: (stepIndex: number, totalSteps: number) => void;
}

// Paired switch & bridge group palette (up to 8 groups)
const GROUP_PALETTE = [
  0x57c7ff, // Group 0: Cyan
  0xf7b955, // Group 1: Amber
  0x7ee787, // Group 2: Emerald
  0xd2a8ff, // Group 3: Violet
  0xff7b72, // Group 4: Coral
  0x79c0ff, // Group 5: Sky
  0xffa657, // Group 6: Tangerine
  0xa5d6ff, // Group 7: Ice
];

interface TileInstanceData {
  layerIndex: number;
  x: number;
  z: number;
  dip: number;
  dipVel: number;
  isBridge: boolean;
  bridgeGroupId: number;
  openProgress: number;
  targetOpen: number;
  baseColorHex: number;
}

interface FragileInstanceData {
  layerIndex: number;
  x: number;
  z: number;
  dip: number;
  dipVel: number;
}

interface ParticleItem {
  active: boolean;
  life: number;
  maxLife: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  scale: number;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function easeOutBack(t: number): number {
  const c1 = 1.15;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export class TowerView {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;

  private readonly blockMesh: THREE.Mesh;
  private readonly blockMat: THREE.MeshStandardMaterial;
  private readonly tileMesh: THREE.InstancedMesh;
  private readonly fragileMesh: THREE.InstancedMesh;
  private readonly switchMesh: THREE.InstancedMesh;
  private readonly goalRimMesh: THREE.InstancedMesh;
  private readonly goalRimMat: THREE.MeshStandardMaterial;
  private readonly dustMesh: THREE.InstancedMesh;
  private readonly shardMesh: THREE.InstancedMesh;
  private readonly ringMesh: THREE.Mesh;
  private readonly ringMat: THREE.MeshBasicMaterial;
  private readonly hintMesh: THREE.Mesh;
  private readonly pillarMesh: THREE.InstancedMesh;
  private readonly emberMesh: THREE.InstancedMesh;
  private readonly blobShadow: BlobShadow;

  private readonly tileData: TileInstanceData[] = [];
  private readonly fragileData: FragileInstanceData[] = [];
  private readonly tileLookup = new Map<string, number>();
  private readonly fragileLookup = new Map<string, number>();
  private tileCount = 0;
  private fragileCount = 0;
  private goalRimCount = 0;
  private readonly goalPositions: { x: number; y: number; z: number }[] = [];

  private readonly dustPool: ParticleItem[] = [];
  private dustCursor = 0;
  private readonly shardPool: ParticleItem[] = [];
  private shardCursor = 0;
  private readonly emberSeeds: { x: number; y: number; z: number; speed: number; phase: number; scale: number }[] = [];

  private ringTimer = 0;
  private readonly ringDuration = 0.28;
  private hintTimer = 0;
  private hintBaseX = 0;
  private hintBaseY = 0;
  private hintBaseZ = 0;
  private hintDirX = 0;
  private hintDirZ = 0;

  private stage: StageDef | null = null;
  private activeLayerIndex = 0;
  private camTarget = new THREE.Vector3();
  private camGoalTarget = new THREE.Vector3();
  private camDistance = 12;
  private camGoalDistance = 12;
  private camPunch = 0;
  private camPunchVel = 0;
  private shakeTime = 0;
  private shakeStrength = 0;
  private elapsed = 0;
  private entryTimer = 0;
  private entryDuration = ENTRY_WAVE_DURATION;
  private dropInMode = false;
  private dropTickCursor = 0;
  private onDropTick: ((stepIndex: number, totalSteps: number) => void) | null = null;
  private maxDpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
  private tileMatricesDirty = true;
  private fragileMatricesDirty = true;
  private readonly reducedMotion: boolean;

  // Preallocated scratch objects (zero per-frame allocations)
  private readonly scratchMat = new THREE.Matrix4();
  private readonly scratchPos = new THREE.Vector3();
  private readonly scratchQuat = new THREE.Quaternion();
  private readonly scratchEuler = new THREE.Euler();
  private readonly scratchBaseQuat = new THREE.Quaternion();
  private readonly scratchRollQuat = new THREE.Quaternion();
  private readonly scratchScale = new THREE.Vector3(1, 1, 1);
  private readonly scratchPivot = new THREE.Vector3();
  private readonly scratchAxis = new THREE.Vector3();
  private readonly scratchOffset = new THREE.Vector3();
  private readonly scratchColor = new THREE.Color();
  private readonly camDir = new THREE.Vector3(0.24, 0.78, 0.58).normalize();

  constructor(canvas: HTMLCanvasElement) {
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.renderer = createRenderer(canvas, {
      antialias: true,
      toneMapping: THREE.ACESFilmicToneMapping,
      toneMappingExposure: 1.08,
      shadows: false,
    });

    this.scene = new THREE.Scene();
    this.scene.background = createBackdropTexture();
    this.scene.fog = new THREE.FogExp2(0x110e14, 0.024);

    this.camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.5, 120);

    const hemi = new THREE.HemisphereLight(0xaab8d0, 0x2a1c18, 0.95);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe6cc, 2.25);
    keyLight.position.set(8, 16, 10);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe6844c, 1.35);
    rimLight.position.set(-10, 6, -9);
    this.scene.add(rimLight);

    // Monolith 1x2x1 PBR metallic block
    const metalTex = createMonolithTextures();
    const blockGeo = new THREE.BoxGeometry(0.96, 1.96, 0.96);
    this.blockMat = new THREE.MeshStandardMaterial({
      map: metalTex.map,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.025,
      roughnessMap: metalTex.roughnessMap,
      roughness: 0.42,
      metalness: 0.82,
    });
    this.blockMesh = new THREE.Mesh(blockGeo, this.blockMat);
    this.blockMesh.name = 'monolith-block';
    this.blockMesh.frustumCulled = false;
    this.scene.add(this.blockMesh);

    // Instanced stone slab + bridge tiles (material.color = 0xffffff for clean instanceColor)
    const stoneTex = createStoneTileTextures();
    const tileGeo = new THREE.BoxGeometry(0.96, TILE_THICKNESS, 0.96);
    const tileMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.02,
      roughnessMap: stoneTex.roughnessMap,
      roughness: 0.72,
      metalness: 0.18,
    });
    this.tileMesh = new THREE.InstancedMesh(tileGeo, tileMat, TILE_CAPACITY);
    this.tileMesh.name = 'stone-tiles';
    this.tileMesh.frustumCulled = false;
    this.tileMesh.count = 0;
    this.scene.add(this.tileMesh);

    // Instanced fragile glass/slate tiles
    const fragileTex = createFragileTextures();
    const fragileGeo = new THREE.BoxGeometry(0.94, TILE_THICKNESS * 0.86, 0.94);
    const fragileMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: fragileTex.map,
      bumpMap: fragileTex.bumpMap,
      bumpScale: 0.03,
      roughnessMap: fragileTex.roughnessMap,
      roughness: 0.35,
      metalness: 0.1,
      transparent: true,
      opacity: 0.86,
    });
    this.fragileMesh = new THREE.InstancedMesh(fragileGeo, fragileMat, FRAGILE_CAPACITY);
    this.fragileMesh.name = 'fragile-tiles';
    this.fragileMesh.frustumCulled = false;
    this.fragileMesh.count = 0;
    this.scene.add(this.fragileMesh);

    // Instanced switch plate indicators (color-coded to paired bridgeGroupId)
    const switchGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.06, 6);
    const switchMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.65,
      emissive: 0x222222,
    });
    this.switchMesh = new THREE.InstancedMesh(switchGeo, switchMat, SWITCH_CAPACITY);
    this.switchMesh.name = 'switch-plates';
    this.switchMesh.frustumCulled = false;
    this.switchMesh.count = 0;
    this.scene.add(this.switchMesh);

    // Instanced glowing goal cutout rim frames (strictly static size; emissive pulse only)
    const rimGeo = new THREE.BoxGeometry(0.98, 0.06, 0.98);
    this.goalRimMat = new THREE.MeshStandardMaterial({
      color: 0xffa04a,
      emissive: 0xd96622,
      emissiveIntensity: 1.25,
      roughness: 0.3,
      metalness: 0.6,
    });
    this.goalRimMesh = new THREE.InstancedMesh(rimGeo, this.goalRimMat, GOAL_RIM_CAPACITY);
    this.goalRimMesh.name = 'goal-rims';
    this.goalRimMesh.frustumCulled = false;
    this.goalRimMesh.count = 0;
    this.scene.add(this.goalRimMesh);

    // Pooled dust specks
    const dustGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const dustMat = new THREE.MeshBasicMaterial({
      color: 0xf4a86e,
      transparent: true,
      opacity: 0.85,
    });
    this.dustMesh = new THREE.InstancedMesh(dustGeo, dustMat, DUST_CAPACITY);
    this.dustMesh.name = 'dust-pool';
    this.dustMesh.frustumCulled = false;
    this.dustMesh.count = 0;
    this.scene.add(this.dustMesh);

    // Pooled metallic spark/shard particles (+1 draw call)
    const shardGeo = new THREE.OctahedronGeometry(0.065, 0);
    const shardMat = new THREE.MeshBasicMaterial({
      color: 0xffc078,
      transparent: true,
      opacity: 0.92,
    });
    this.shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_CAPACITY);
    this.shardMesh.name = 'shard-pool';
    this.shardMesh.frustumCulled = false;
    this.shardMesh.count = 0;
    this.scene.add(this.shardMesh);

    // Upright landing shockwave ring (+1 draw call)
    const ringGeo = new THREE.RingGeometry(0.42, 0.56, 28);
    ringGeo.rotateX(-Math.PI / 2);
    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0xffb36b,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.ringMesh = new THREE.Mesh(ringGeo, this.ringMat);
    this.ringMesh.name = 'impact-ring';
    this.ringMesh.visible = true;
    this.ringMesh.scale.set(0, 0, 0);
    this.ringMesh.frustumCulled = false;
    this.scene.add(this.ringMesh);

    // Pre-warmed 3D hint chevron (+1 draw call, scale 0 until Hint activated)
    const hintGeo = new THREE.ConeGeometry(0.2, 0.44, 4);
    const hintMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
    this.hintMesh = new THREE.Mesh(hintGeo, hintMat);
    this.hintMesh.name = 'hint-chevron';
    this.hintMesh.visible = true;
    this.hintMesh.scale.set(0, 0, 0);
    this.hintMesh.frustumCulled = false;
    this.scene.add(this.hintMesh);

    // 16 distant perimeter pillars (+1 draw call, placed strictly behind sightline)
    const pillarGeo = new THREE.BoxGeometry(1.15, 28, 1.15);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x262934,
      roughness: 0.88,
      metalness: 0.15,
    });
    this.pillarMesh = new THREE.InstancedMesh(pillarGeo, pillarMat, PILLAR_CAPACITY);
    this.pillarMesh.name = 'backdrop-pillars';
    this.pillarMesh.frustumCulled = false;
    this.pillarMesh.count = PILLAR_CAPACITY;
    this.scene.add(this.pillarMesh);

    // 24 subtle ambient floating embers (+1 draw call)
    const emberGeo = new THREE.OctahedronGeometry(0.05, 0);
    const emberMat = new THREE.MeshBasicMaterial({
      color: 0xc46b3b,
      transparent: true,
      opacity: 0.36,
    });
    this.emberMesh = new THREE.InstancedMesh(emberGeo, emberMat, EMBER_CAPACITY);
    this.emberMesh.name = 'ambient-embers';
    this.emberMesh.frustumCulled = false;
    this.emberMesh.count = EMBER_CAPACITY;
    this.scene.add(this.emberMesh);

    for (let i = 0; i < EMBER_CAPACITY; i++) {
      this.emberSeeds.push({
        x: ((i * 37) % 24) - 8,
        y: ((i * 19) % 16) - 10,
        z: ((i * 53) % 22) - 9,
        speed: 0.25 + (i % 5) * 0.08,
        phase: i * 0.7,
        scale: 0.65 + (i % 4) * 0.22,
      });
    }

    for (let i = 0; i < DUST_CAPACITY; i++) {
      this.dustPool.push({
        active: false,
        life: 0,
        maxLife: 0.4,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        scale: 1,
      });
    }

    for (let i = 0; i < SHARD_CAPACITY; i++) {
      this.shardPool.push({
        active: false,
        life: 0,
        maxLife: 0.45,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        scale: 1,
      });
    }

    this.blobShadow = new BlobShadow({
      radius: 0.56,
      color: 0x09070c,
      baseOpacity: 0.42,
      maxHeight: 3.0,
      yOffset: 0.012,
    });
    this.scene.add(this.blobShadow.mesh);

    this.handleResize();
  }

  isEntryAnimating(): boolean {
    return this.entryTimer > 0;
  }

  setMaxDpr(dpr: number): void {
    const clamped = Math.min(2, Math.max(1, dpr));
    if (Math.abs(clamped - this.maxDpr) < 0.01) return;
    this.maxDpr = clamped;
    this.handleResize();
  }

  applySkin(skin: SkinDef): void {
    this.blockMat.color.setHex(skin.colorHex);
    this.blockMat.emissive.setHex(skin.emissiveHex);
    this.blockMat.emissiveIntensity = skin.emissiveIntensity;
    this.blockMat.metalness = skin.metalness;
    this.blockMat.roughness = skin.roughness;
    this.blockMat.needsUpdate = true;
  }

  handleResize(): void {
    resizeRenderer(this.renderer, this.maxDpr, (cssWidth, cssHeight) => {
      this.camera.aspect = cssWidth / Math.max(1, cssHeight);
      this.camera.updateProjectionMatrix();
      this.recomputeCameraFraming(true);
    });
  }

  syncStage(
    stage: StageDef,
    activeLayerIndex: number,
    bridgeMask: number,
    options?: SyncStageOptions,
  ): void {
    this.stage = stage;
    this.activeLayerIndex = activeLayerIndex;
    this.tileData.length = 0;
    this.fragileData.length = 0;
    this.tileLookup.clear();
    this.fragileLookup.clear();
    this.goalPositions.length = 0;

    let idx = 0;
    let fragIdx = 0;
    let rimIdx = 0;

    for (let l = 0; l < stage.layers.length; l++) {
      const layer = stage.layers[l];
      const layerY = -l * LAYER_SPACING;
      const isLower = l > activeLayerIndex;

      for (let z = 0; z < layer.depth; z++) {
        for (let x = 0; x < layer.width; x++) {
          const kind = layer.grid[z][x];
          if (kind === 'EMPTY') continue;

          if (kind === 'GOAL') {
            if (rimIdx < GOAL_RIM_CAPACITY) {
              this.goalPositions.push({ x, y: layerY + 0.015, z });
              rimIdx++;
            }
            continue;
          }

          if (kind === 'FRAGILE') {
            if (fragIdx < FRAGILE_CAPACITY) {
              this.fragileData.push({ layerIndex: l, x, z, dip: 0, dipVel: 0 });
              this.fragileLookup.set(`${l}:${x}:${z}`, fragIdx);
              this.scratchColor.setHex(isLower ? 0x70523c : 0xffe0c0);
              this.fragileMesh.setColorAt(fragIdx, this.scratchColor);
              fragIdx++;
            }
            continue;
          }

          const isBridge = kind === 'BRIDGE';
          const groupId = isBridge ? getBridgeGroupAt(stage, l, x, z) : -1;
          const isOpen = isBridge && groupId >= 0 ? (bridgeMask & (1 << groupId)) !== 0 : true;
          const baseColorHex = isBridge
            ? GROUP_PALETTE[(groupId >= 0 ? groupId : 0) % GROUP_PALETTE.length]
            : isLower
              ? 0x525a68
              : 0xb8c0cc;

          if (idx < TILE_CAPACITY) {
            this.tileData.push({
              layerIndex: l,
              x,
              z,
              dip: 0,
              dipVel: 0,
              isBridge,
              bridgeGroupId: groupId,
              openProgress: isOpen ? 1 : 0,
              targetOpen: isOpen ? 1 : 0,
              baseColorHex,
            });
            this.tileLookup.set(`${l}:${x}:${z}`, idx);
            this.scratchColor.setHex(baseColorHex);
            if (isBridge && isLower) {
              this.scratchColor.multiplyScalar(0.55);
            }
            this.tileMesh.setColorAt(idx, this.scratchColor);
            idx++;
          }
        }
      }
    }

    // Build switch plates
    const switches = stage.switches ?? [];
    let swIdx = 0;
    this.scratchQuat.identity();
    for (let i = 0; i < switches.length && swIdx < SWITCH_CAPACITY; i++) {
      const sw = switches[i];
      const layerY = -sw.layerIndex * LAYER_SPACING;
      const groupId = sw.targetGroupIds[0] ?? 0;
      this.scratchPos.set(sw.x, layerY + 0.03, sw.z);
      if (sw.heavy) {
        this.scratchScale.set(1.22, 1.8, 1.22);
      } else {
        this.scratchScale.set(0.95, 1.0, 0.95);
      }
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.switchMesh.setMatrixAt(swIdx, this.scratchMat);
      this.scratchColor.setHex(GROUP_PALETTE[groupId % GROUP_PALETTE.length]);
      this.switchMesh.setColorAt(swIdx, this.scratchColor);
      swIdx++;
    }
    this.switchMesh.count = swIdx;
    this.switchMesh.instanceMatrix.needsUpdate = true;
    if (this.switchMesh.instanceColor) {
      this.switchMesh.instanceColor.needsUpdate = true;
    }

    this.tileCount = idx;
    this.tileMesh.count = idx;
    if (this.tileMesh.instanceColor) {
      this.tileMesh.instanceColor.needsUpdate = true;
    }

    this.fragileCount = fragIdx;
    this.fragileMesh.count = fragIdx;
    if (this.fragileMesh.instanceColor) {
      this.fragileMesh.instanceColor.needsUpdate = true;
    }

    // Static goal rim matrices (never scaled dynamically)
    this.goalRimCount = rimIdx;
    this.goalRimMesh.count = rimIdx;
    this.scratchQuat.identity();
    this.scratchScale.set(1, 1, 1);
    for (let i = 0; i < this.goalRimCount; i++) {
      const gp = this.goalPositions[i];
      this.scratchPos.set(gp.x, gp.y - 0.11, gp.z);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.goalRimMesh.setMatrixAt(i, this.scratchMat);
    }
    this.goalRimMesh.instanceMatrix.needsUpdate = true;

    this.dropInMode = Boolean(options?.dropIn);
    this.entryDuration = this.dropInMode ? DROP_ENTRY_DURATION : ENTRY_WAVE_DURATION;
    this.entryTimer = this.reducedMotion ? 0 : this.entryDuration;
    this.dropTickCursor = 0;
    this.onDropTick = this.dropInMode && !this.reducedMotion ? (options?.onDropTick ?? null) : null;
    if (this.dropInMode && this.onDropTick) {
      this.onDropTick(0, DROP_TICK_TOTAL);
      this.dropTickCursor = 1;
    }
    this.ringTimer = 0;
    this.ringMesh.scale.set(0, 0, 0);
    this.clearHint();
    this.layoutBackdropPillars(stage);
    this.updateEmbers(0, false);
    this.tileMatricesDirty = true;
    this.fragileMatricesDirty = true;
    this.updateTileMatrices();
    this.updateFragileMatrices();
    this.recomputeCameraFraming(true);
  }

  private syncBridgeTargets(bridgeMask: number): void {
    for (let i = 0; i < this.tileCount; i++) {
      const td = this.tileData[i];
      if (!td.isBridge || td.bridgeGroupId < 0) continue;
      td.targetOpen = (bridgeMask & (1 << td.bridgeGroupId)) !== 0 ? 1 : 0;
    }
    this.tileMatricesDirty = true;
  }

  private updateLayerTint(activeLayerIndex: number): void {
    this.activeLayerIndex = activeLayerIndex;
    for (let i = 0; i < this.tileCount; i++) {
      const td = this.tileData[i];
      if (td.isBridge) {
        this.scratchColor.setHex(td.baseColorHex);
        if (td.layerIndex !== activeLayerIndex) {
          this.scratchColor.multiplyScalar(0.55);
        }
      } else {
        const hex =
          td.layerIndex === activeLayerIndex
            ? 0xb8c0cc
            : td.layerIndex > activeLayerIndex
              ? 0x525a68
              : 0x3a3f4a;
        td.baseColorHex = hex;
        this.scratchColor.setHex(hex);
      }
      this.tileMesh.setColorAt(i, this.scratchColor);
    }
    if (this.tileMesh.instanceColor) {
      this.tileMesh.instanceColor.needsUpdate = true;
    }

    for (let i = 0; i < this.fragileCount; i++) {
      const fd = this.fragileData[i];
      this.scratchColor.setHex(fd.layerIndex === activeLayerIndex ? 0xffe0c0 : 0x70523c);
      this.fragileMesh.setColorAt(i, this.scratchColor);
    }
    if (this.fragileMesh.instanceColor) {
      this.fragileMesh.instanceColor.needsUpdate = true;
    }
  }

  private recomputeCameraFraming(snap = false): void {
    if (!this.stage) return;
    const layer = this.stage.layers[this.activeLayerIndex];
    const layerY = -this.activeLayerIndex * LAYER_SPACING;

    let minX = layer.width;
    let maxX = 0;
    let minZ = layer.depth;
    let maxZ = 0;
    for (let z = 0; z < layer.depth; z++) {
      for (let x = 0; x < layer.width; x++) {
        if (layer.grid[z][x] !== 'EMPTY') {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (z < minZ) minZ = z;
          if (z > maxZ) maxZ = z;
        }
      }
    }

    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    this.camGoalTarget.set(cx, layerY - 0.5, cz);

    const spanX = Math.max(4, maxX - minX + 2.8);
    const spanZ = Math.max(4, maxZ - minZ + 3.2);
    const vFovRad = THREE.MathUtils.degToRad(BASE_FOV);
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * this.camera.aspect);

    const distH = (spanX * 0.55) / Math.tan(hFovRad / 2);
    const distV = (spanZ * 0.62) / Math.tan(vFovRad / 2);
    this.camGoalDistance = Math.max(9.5, distH, distV);

    if (snap) {
      this.camTarget.copy(this.camGoalTarget);
      this.camDistance = this.camGoalDistance;
    }
  }

  handleEvents(events: SimEvent[]): void {
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      if (ev.type === 'land') {
        const layerY = -ev.layerIndex * LAYER_SPACING;
        const upright = ev.pose.orientation === 'UPRIGHT';
        const dipAmount = upright ? -0.08 : -0.055;
        for (let c = 0; c < ev.cells.length; c++) {
          const key = `${ev.layerIndex}:${ev.cells[c].x}:${ev.cells[c].z}`;
          const tid = this.tileLookup.get(key);
          if (tid !== undefined) {
            this.tileData[tid].dip = dipAmount;
            this.tileData[tid].dipVel = 0;
            this.tileMatricesDirty = true;
          } else {
            const fid = this.fragileLookup.get(key);
            if (fid !== undefined) {
              this.fragileData[fid].dip = dipAmount;
              this.fragileData[fid].dipVel = 0;
              this.fragileMatricesDirty = true;
            }
          }
          this.spawnDustBurst(ev.cells[c].x, layerY + 0.04, ev.cells[c].z, upright ? 6 : 3);
        }
        if (upright) {
          this.triggerImpactRing(ev.pose.x, layerY + 0.025, ev.pose.z);
          this.spawnShardBurst(ev.pose.x, layerY + 0.08, ev.pose.z, 10);
          if (!this.reducedMotion) {
            this.camPunch = -0.14;
            this.camPunchVel = 0;
          }
        }
        if (!this.reducedMotion) {
          this.shakeTime = 0.1;
          this.shakeStrength = upright ? 0.065 : 0.03;
        }
      } else if (ev.type === 'bridgeToggle') {
        this.syncBridgeTargets(ev.bridgeMask);
        if (ev.crossLayerGroups.length > 0 && this.stage?.bridgeGroups) {
          for (const gId of ev.crossLayerGroups) {
            const group = this.stage.bridgeGroups.find((g) => g.groupId === gId);
            if (!group) continue;
            for (const cell of group.cells) {
              const cellY = -cell.layerIndex * LAYER_SPACING;
              this.spawnDustBurst(cell.x, cellY + 0.08, cell.z, 6);
              this.spawnShardBurst(cell.x, cellY + 0.1, cell.z, 4);
            }
          }
        }
      } else if (ev.type === 'fall' && ev.kind === 'FRAGILE_BREAK') {
        const layerY = -ev.layerIndex * LAYER_SPACING;
        this.spawnDustBurst(ev.toPose.x, layerY + 0.06, ev.toPose.z, 12);
        this.spawnShardBurst(ev.toPose.x, layerY + 0.08, ev.toPose.z, 16);
        if (!this.reducedMotion) {
          this.shakeTime = 0.14;
          this.shakeStrength = 0.09;
        }
      } else if (ev.type === 'layerDrop' && ev.toLayer !== null) {
        this.updateLayerTint(ev.toLayer);
        this.recomputeCameraFraming(false);
      } else if (ev.type === 'layerLanded') {
        const layerY = -ev.layerIndex * LAYER_SPACING;
        const tid = this.tileLookup.get(`${ev.layerIndex}:${ev.pose.x}:${ev.pose.z}`);
        if (tid !== undefined) {
          this.tileData[tid].dip = -0.095;
          this.tileMatricesDirty = true;
        }
        this.triggerImpactRing(ev.pose.x, layerY + 0.025, ev.pose.z);
        this.spawnDustBurst(ev.pose.x, layerY + 0.05, ev.pose.z, 10);
        this.spawnShardBurst(ev.pose.x, layerY + 0.09, ev.pose.z, 14);
        if (!this.reducedMotion) {
          this.camPunch = -0.18;
          this.camPunchVel = 0;
          this.shakeTime = 0.14;
          this.shakeStrength = 0.085;
        }
      } else if (ev.type === 'stageClear') {
        const layerY = -this.activeLayerIndex * LAYER_SPACING;
        this.spawnShardBurst(
          this.blockMesh.position.x,
          layerY + 0.2,
          this.blockMesh.position.z,
          24,
        );
      } else if (ev.type === 'undo') {
        this.updateLayerTint(ev.layerIndex);
        this.syncBridgeTargets(ev.bridgeMask);
        this.recomputeCameraFraming(false);
      } else if (ev.type === 'restart') {
        this.updateLayerTint(0);
        this.recomputeCameraFraming(true);
      }
    }
  }

  private triggerImpactRing(x: number, y: number, z: number): void {
    if (this.reducedMotion) return;
    this.ringMesh.position.set(x, y, z);
    this.ringMesh.scale.set(0.6, 1, 0.6);
    this.ringMat.opacity = 0.65;
    this.ringMesh.visible = true;
    this.ringTimer = this.ringDuration;
  }

  private spawnDustBurst(x: number, y: number, z: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const p = this.dustPool[this.dustCursor];
      this.dustCursor = (this.dustCursor + 1) % DUST_CAPACITY;
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const speed = 1.2 + Math.random() * 1.4;
      p.active = true;
      p.life = 0;
      p.maxLife = 0.28 + Math.random() * 0.16;
      p.x = x + Math.cos(angle) * 0.28;
      p.y = y;
      p.z = z + Math.sin(angle) * 0.28;
      p.vx = Math.cos(angle) * speed;
      p.vy = 0.9 + Math.random() * 1.2;
      p.vz = Math.sin(angle) * speed;
      p.rx = 0;
      p.ry = 0;
      p.scale = 0.8 + Math.random() * 0.7;
    }
  }

  private spawnShardBurst(x: number, y: number, z: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const p = this.shardPool[this.shardCursor];
      this.shardCursor = (this.shardCursor + 1) % SHARD_CAPACITY;
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const speed = 1.8 + Math.random() * 2.1;
      p.active = true;
      p.life = 0;
      p.maxLife = 0.34 + Math.random() * 0.18;
      p.x = x + Math.cos(angle) * 0.2;
      p.y = y;
      p.z = z + Math.sin(angle) * 0.2;
      p.vx = Math.cos(angle) * speed;
      p.vy = 1.8 + Math.random() * 2.0;
      p.vz = Math.sin(angle) * speed;
      p.rx = Math.random() * Math.PI;
      p.ry = Math.random() * Math.PI;
      p.scale = 0.75 + Math.random() * 0.75;
    }
  }

  tickEntry(dt: number): void {
    if (this.entryTimer <= 0) return;
    this.entryTimer = Math.max(0, this.entryTimer - dt);
    if (this.dropInMode && this.onDropTick && this.dropTickCursor < DROP_TICK_TOTAL) {
      const progress = 1 - this.entryTimer / this.entryDuration;
      const targetTick = Math.min(
        DROP_TICK_TOTAL,
        Math.floor(progress * DROP_TICK_TOTAL) + 1,
      );
      if (targetTick > this.dropTickCursor) {
        this.onDropTick(this.dropTickCursor, DROP_TICK_TOTAL);
        this.dropTickCursor = targetTick;
      }
    }
    if (this.entryTimer <= 0) {
      this.onDropTick = null;
    }
    this.tileMatricesDirty = true;
    this.fragileMatricesDirty = true;
  }

  private layoutBackdropPillars(stage: StageDef): void {
    const layer = stage.layers[0];
    const cx = layer.width * 0.5;
    const cz = layer.depth * 0.5;
    this.scratchQuat.identity();
    for (let i = 0; i < PILLAR_CAPACITY; i++) {
      // Rear & far-flank arc behind the tower (-160 deg to -20 deg) so zero occlusion occurs
      const t = i / (PILLAR_CAPACITY - 1);
      const angle = THREE.MathUtils.degToRad(-160 + t * 140);
      const radius = 18 + (i % 3) * 3.2;
      const px = cx + Math.cos(angle) * radius;
      const pz = cz + Math.sin(angle) * radius;
      const py = -((stage.layers.length - 1) * LAYER_SPACING * 0.5) - 4;
      const wScale = 0.8 + (i % 3) * 0.35;
      this.scratchPos.set(px, py, pz);
      this.scratchScale.set(wScale, 1, wScale);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.pillarMesh.setMatrixAt(i, this.scratchMat);
    }
    this.pillarMesh.instanceMatrix.needsUpdate = true;
  }

  showHint(pose: BlockPose, layerIndex: number, dir: RollDir): void {
    const layerY = -layerIndex * LAYER_SPACING;
    const cx = pose.orientation === 'FLAT_X' ? pose.x + 0.5 : pose.x;
    const cz = pose.orientation === 'FLAT_Z' ? pose.z + 0.5 : pose.z;
    const cy = pose.orientation === 'UPRIGHT' ? layerY + 1.25 : layerY + 0.85;

    let dx = 0;
    let dz = 0;
    let off = 1.15;
    if (dir === '+X') {
      dx = 1;
      if (pose.orientation === 'FLAT_X') off = 1.65;
      this.hintMesh.rotation.set(0, 0, -Math.PI * 0.5);
    } else if (dir === '-X') {
      dx = -1;
      if (pose.orientation === 'FLAT_X') off = 1.65;
      this.hintMesh.rotation.set(0, 0, Math.PI * 0.5);
    } else if (dir === '+Z') {
      dz = 1;
      if (pose.orientation === 'FLAT_Z') off = 1.65;
      this.hintMesh.rotation.set(Math.PI * 0.5, 0, 0);
    } else {
      dz = -1;
      if (pose.orientation === 'FLAT_Z') off = 1.65;
      this.hintMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    }

    this.hintBaseX = cx + dx * off;
    this.hintBaseY = cy;
    this.hintBaseZ = cz + dz * off;
    this.hintDirX = dx;
    this.hintDirZ = dz;
    this.hintTimer = HINT_DURATION;
    this.hintMesh.position.set(this.hintBaseX, this.hintBaseY, this.hintBaseZ);
    this.hintMesh.scale.set(1, 1, 1);
  }

  clearHint(): void {
    this.hintTimer = 0;
    this.hintMesh.scale.set(0, 0, 0);
  }

  private updateHint(dt: number): void {
    if (this.hintTimer <= 0) return;
    this.hintTimer = Math.max(0, this.hintTimer - dt);
    if (this.hintTimer <= 0) {
      this.hintMesh.scale.set(0, 0, 0);
      return;
    }
    const pulse = this.reducedMotion ? 0 : Math.sin(this.elapsed * 8) * 0.12;
    this.hintMesh.position.set(
      this.hintBaseX + this.hintDirX * pulse,
      this.hintBaseY,
      this.hintBaseZ + this.hintDirZ * pulse,
    );
    const fade = this.hintTimer < 0.25 ? this.hintTimer / 0.25 : 1;
    this.hintMesh.scale.set(fade, fade, fade);
  }

  private updateEmbers(dt: number, paused: boolean): void {
    if (paused || (this.reducedMotion && dt > 0)) return;
    this.scratchQuat.identity();
    for (let i = 0; i < EMBER_CAPACITY; i++) {
      const e = this.emberSeeds[i];
      const driftY = ((this.elapsed * e.speed + e.phase) % 14) - 2;
      const swayX = Math.sin(this.elapsed * 0.6 + e.phase) * 0.55;
      this.scratchPos.set(e.x + swayX, e.y + driftY, e.z);
      this.scratchScale.set(e.scale, e.scale, e.scale);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.emberMesh.setMatrixAt(i, this.scratchMat);
    }
    this.emberMesh.instanceMatrix.needsUpdate = true;
  }

  update(sim: BlockSim, dt: number, paused = false): void {
    this.elapsed += dt;
    this.updateTileAnimations(dt);
    if (this.tileMatricesDirty) {
      this.updateTileMatrices();
    }
    if (this.fragileMatricesDirty) {
      this.updateFragileMatrices();
    }
    this.updateGoalGlow();
    this.updateImpactRing(dt);
    this.updateHint(dt);
    this.updateDust(dt);
    this.updateShards(dt);
    this.updateEmbers(dt, paused);
    this.updateBlockTransform(sim);
    this.updateCamera(sim, dt);
  }

  private updateTileAnimations(dt: number): void {
    const stiffness = 210;
    const damping = 17;
    const bridgeSpeed = 8.5;

    for (let i = 0; i < this.tileCount; i++) {
      const td = this.tileData[i];
      if (Math.abs(td.dip) > 0.0005 || Math.abs(td.dipVel) > 0.0005) {
        const force = -stiffness * td.dip - damping * td.dipVel;
        td.dipVel += force * dt;
        td.dip += td.dipVel * dt;
        this.tileMatricesDirty = true;
      } else if (td.dip !== 0 || td.dipVel !== 0) {
        td.dip = 0;
        td.dipVel = 0;
        this.tileMatricesDirty = true;
      }

      if (td.isBridge && Math.abs(td.openProgress - td.targetOpen) > 0.001) {
        const step = bridgeSpeed * dt;
        if (td.openProgress < td.targetOpen) {
          td.openProgress = Math.min(td.targetOpen, td.openProgress + step);
        } else {
          td.openProgress = Math.max(td.targetOpen, td.openProgress - step);
        }
        this.tileMatricesDirty = true;
      } else if (td.isBridge && td.openProgress !== td.targetOpen) {
        td.openProgress = td.targetOpen;
        this.tileMatricesDirty = true;
      }
    }

    for (let i = 0; i < this.fragileCount; i++) {
      const fd = this.fragileData[i];
      if (Math.abs(fd.dip) > 0.0005 || Math.abs(fd.dipVel) > 0.0005) {
        const force = -stiffness * fd.dip - damping * fd.dipVel;
        fd.dipVel += force * dt;
        fd.dip += fd.dipVel * dt;
        this.fragileMatricesDirty = true;
      } else if (fd.dip !== 0 || fd.dipVel !== 0) {
        fd.dip = 0;
        fd.dipVel = 0;
        this.fragileMatricesDirty = true;
      }
    }
  }

  private getEntryOffsetY(x: number, z: number, layerIndex: number): number {
    if (this.entryTimer <= 0) return 0;
    const overall = 1 - this.entryTimer / this.entryDuration;
    if (this.dropInMode) {
      const stagger = Math.min(0.55, layerIndex * 0.14 + (x + z) * 0.028);
      const localT = Math.min(1, Math.max(0, (overall - stagger * 0.45) / 0.55));
      return (1 - easeOutCubic(localT)) * 3.6;
    }
    if (layerIndex !== this.activeLayerIndex) return 0;
    const stagger = Math.min(0.45, (x + z) * 0.025);
    const localT = Math.min(1, Math.max(0, (overall - stagger * 0.4) / 0.6));
    return (1 - easeOutCubic(localT)) * -0.85;
  }

  private updateTileMatrices(): void {
    this.scratchQuat.identity();
    for (let i = 0; i < this.tileCount; i++) {
      const td = this.tileData[i];
      const layerY = -td.layerIndex * LAYER_SPACING;
      const entryY = this.getEntryOffsetY(td.x, td.z, td.layerIndex);
      if (td.isBridge && td.openProgress <= 0.005) {
        this.scratchPos.set(td.x, layerY - TILE_THICKNESS * 0.5, td.z);
        this.scratchScale.set(0, 0, 0);
      } else {
        const s = td.isBridge ? td.openProgress : 1;
        this.scratchPos.set(td.x, layerY - TILE_THICKNESS * 0.5 + td.dip + entryY, td.z);
        this.scratchScale.set(s, s, s);
      }
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.tileMesh.setMatrixAt(i, this.scratchMat);
    }
    this.tileMesh.instanceMatrix.needsUpdate = true;
    this.tileMatricesDirty = false;
  }

  private updateFragileMatrices(): void {
    this.scratchQuat.identity();
    this.scratchScale.set(1, 1, 1);
    for (let i = 0; i < this.fragileCount; i++) {
      const fd = this.fragileData[i];
      const layerY = -fd.layerIndex * LAYER_SPACING;
      const entryY = this.getEntryOffsetY(fd.x, fd.z, fd.layerIndex);
      this.scratchPos.set(fd.x, layerY - TILE_THICKNESS * 0.43 + fd.dip + entryY, fd.z);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.fragileMesh.setMatrixAt(i, this.scratchMat);
    }
    this.fragileMesh.instanceMatrix.needsUpdate = true;
    this.fragileMatricesDirty = false;
  }

  private updateGoalGlow(): void {
    this.goalRimMat.emissiveIntensity = 1.15 + Math.sin(this.elapsed * 2.8) * 0.35;
  }

  private updateImpactRing(dt: number): void {
    if (this.ringTimer <= 0) return;
    this.ringTimer = Math.max(0, this.ringTimer - dt);
    const t = 1 - this.ringTimer / this.ringDuration;
    const s = 0.6 + easeOutCubic(t) * 1.4;
    this.ringMesh.scale.set(s, 1, s);
    this.ringMat.opacity = 0.65 * (1 - t);
    if (this.ringTimer <= 0) {
      this.ringMesh.scale.set(0, 0, 0);
    }
  }

  private updateDust(dt: number): void {
    let activeCount = 0;
    this.scratchQuat.identity();
    for (let i = 0; i < DUST_CAPACITY; i++) {
      const p = this.dustPool[i];
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        continue;
      }
      p.vy -= 4.5 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const s = p.scale * (1 - p.life / p.maxLife);
      this.scratchPos.set(p.x, p.y, p.z);
      this.scratchScale.set(s, s, s);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.dustMesh.setMatrixAt(activeCount, this.scratchMat);
      activeCount++;
    }
    this.dustMesh.count = activeCount;
    if (activeCount > 0 || this.dustMesh.instanceMatrix.needsUpdate) {
      this.dustMesh.instanceMatrix.needsUpdate = true;
    }
  }

  private updateShards(dt: number): void {
    let activeCount = 0;
    for (let i = 0; i < SHARD_CAPACITY; i++) {
      const p = this.shardPool[i];
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        continue;
      }
      p.vy -= 7.5 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.rx += 7 * dt;
      p.ry += 9 * dt;
      const s = p.scale * (1 - p.life / p.maxLife);
      this.scratchPos.set(p.x, p.y, p.z);
      this.scratchEuler.set(p.rx, p.ry, 0);
      this.scratchQuat.setFromEuler(this.scratchEuler);
      this.scratchScale.set(s, s, s);
      this.scratchMat.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.shardMesh.setMatrixAt(activeCount, this.scratchMat);
      activeCount++;
    }
    this.shardMesh.count = activeCount;
    this.shardMesh.instanceMatrix.needsUpdate = true;
  }

  private setPoseBase(pose: BlockPose, layerY: number): void {
    if (pose.orientation === 'UPRIGHT') {
      this.scratchPos.set(pose.x, layerY + 1.0, pose.z);
      this.scratchBaseQuat.identity();
    } else if (pose.orientation === 'FLAT_X') {
      this.scratchPos.set(pose.x + 0.5, layerY + 0.5, pose.z);
      this.scratchAxis.set(0, 0, 1);
      this.scratchBaseQuat.setFromAxisAngle(this.scratchAxis, Math.PI * 0.5);
    } else {
      this.scratchPos.set(pose.x, layerY + 0.5, pose.z + 0.5);
      this.scratchAxis.set(1, 0, 0);
      this.scratchBaseQuat.setFromAxisAngle(this.scratchAxis, Math.PI * 0.5);
    }
  }

  private computePivotAndAxis(pose: BlockPose, dir: RollDir, layerY: number): void {
    if (pose.orientation === 'UPRIGHT') {
      if (dir === '+X') {
        this.scratchPivot.set(pose.x + 0.5, layerY, pose.z);
        this.scratchAxis.set(0, 0, -1);
      } else if (dir === '-X') {
        this.scratchPivot.set(pose.x - 0.5, layerY, pose.z);
        this.scratchAxis.set(0, 0, 1);
      } else if (dir === '+Z') {
        this.scratchPivot.set(pose.x, layerY, pose.z + 0.5);
        this.scratchAxis.set(1, 0, 0);
      } else {
        this.scratchPivot.set(pose.x, layerY, pose.z - 0.5);
        this.scratchAxis.set(-1, 0, 0);
      }
    } else if (pose.orientation === 'FLAT_X') {
      if (dir === '+X') {
        this.scratchPivot.set(pose.x + 1.5, layerY, pose.z);
        this.scratchAxis.set(0, 0, -1);
      } else if (dir === '-X') {
        this.scratchPivot.set(pose.x - 0.5, layerY, pose.z);
        this.scratchAxis.set(0, 0, 1);
      } else if (dir === '+Z') {
        this.scratchPivot.set(pose.x + 0.5, layerY, pose.z + 0.5);
        this.scratchAxis.set(1, 0, 0);
      } else {
        this.scratchPivot.set(pose.x + 0.5, layerY, pose.z - 0.5);
        this.scratchAxis.set(-1, 0, 0);
      }
    } else {
      if (dir === '+X') {
        this.scratchPivot.set(pose.x + 0.5, layerY, pose.z + 0.5);
        this.scratchAxis.set(0, 0, -1);
      } else if (dir === '-X') {
        this.scratchPivot.set(pose.x - 0.5, layerY, pose.z + 0.5);
        this.scratchAxis.set(0, 0, 1);
      } else if (dir === '+Z') {
        this.scratchPivot.set(pose.x, layerY, pose.z + 1.5);
        this.scratchAxis.set(1, 0, 0);
      } else {
        this.scratchPivot.set(pose.x, layerY, pose.z - 0.5);
        this.scratchAxis.set(-1, 0, 0);
      }
    }
  }

  private updateBlockTransform(sim: BlockSim): void {
    const layerY = -sim.layerIndex * LAYER_SPACING;
    const progress = sim.getPhaseProgress();

    if (sim.phase === 'ROLLING' && sim.activeRoll) {
      const { fromPose, dir } = sim.activeRoll;
      this.setPoseBase(fromPose, layerY);
      this.computePivotAndAxis(fromPose, dir, layerY);

      const eased = this.reducedMotion ? progress : easeOutBack(progress);
      const angle = eased * Math.PI * 0.5;
      this.scratchRollQuat.setFromAxisAngle(this.scratchAxis, angle);

      this.scratchOffset.copy(this.scratchPos).sub(this.scratchPivot);
      this.scratchOffset.applyQuaternion(this.scratchRollQuat);
      this.blockMesh.position.copy(this.scratchPivot).add(this.scratchOffset);
      this.blockMesh.quaternion.copy(this.scratchRollQuat).multiply(this.scratchBaseQuat);
      this.blobShadow.update(this.blockMesh.position.x, layerY, 0.25, true);
      this.blobShadow.mesh.position.z = this.blockMesh.position.z;
      return;
    }

    if (sim.phase === 'FALLING' && sim.activeRoll) {
      const { fromPose, dir } = sim.activeRoll;
      this.setPoseBase(fromPose, layerY);
      this.computePivotAndAxis(fromPose, dir, layerY);

      const angle = Math.PI * 0.5 + progress * Math.PI * 0.7;
      this.scratchRollQuat.setFromAxisAngle(this.scratchAxis, angle);

      this.scratchOffset.copy(this.scratchPos).sub(this.scratchPivot);
      this.scratchOffset.applyQuaternion(this.scratchRollQuat);
      this.blockMesh.position.copy(this.scratchPivot).add(this.scratchOffset);
      this.blockMesh.position.y -= 14 * progress * progress;
      this.blockMesh.quaternion.copy(this.scratchRollQuat).multiply(this.scratchBaseQuat);
      this.blobShadow.update(0, null, 0, false);
      return;
    }

    if (sim.phase === 'DROPPING' || sim.phase === 'CLEARED') {
      const dropEase = sim.phase === 'CLEARED' ? 1 : easeInOutQuad(progress);
      const startY = layerY + 1.0;
      const endY = layerY - LAYER_SPACING + 1.0;
      this.blockMesh.position.set(
        sim.pose.x,
        THREE.MathUtils.lerp(startY, endY, dropEase),
        sim.pose.z,
      );
      this.blockMesh.quaternion.identity();
      this.blobShadow.update(0, null, 0, false);
      return;
    }

    this.setPoseBase(sim.pose, layerY);
    if (this.entryTimer > 0) {
      this.scratchPos.y += this.getEntryOffsetY(sim.pose.x, sim.pose.z, sim.layerIndex);
    }
    this.blockMesh.position.copy(this.scratchPos);
    this.blockMesh.quaternion.copy(this.scratchBaseQuat);

    const cells = getOccupiedCells(sim.pose);
    const allSupported = cells.every((c) =>
      isCellSupported(sim.stage, sim.layerIndex, c.x, c.z, sim.bridgeMask),
    );
    this.blobShadow.update(this.scratchPos.x, layerY, 0.15, allSupported && this.entryTimer <= 0);
    this.blobShadow.mesh.position.z = this.scratchPos.z;
  }

  private updateCamera(sim: BlockSim, dt: number): void {
    const damp = 1 - Math.exp(-8 * dt);
    this.camTarget.lerp(this.camGoalTarget, damp);
    this.camDistance = THREE.MathUtils.lerp(this.camDistance, this.camGoalDistance, damp);

    // Damped vertical camera punch on upright thuds
    if (Math.abs(this.camPunch) > 0.0005 || Math.abs(this.camPunchVel) > 0.0005) {
      const f = -260 * this.camPunch - 20 * this.camPunchVel;
      this.camPunchVel += f * dt;
      this.camPunch += this.camPunchVel * dt;
    } else {
      this.camPunch = 0;
      this.camPunchVel = 0;
    }

    // Subtle FOV depth-rush pulse during layer plunges
    const targetFov =
      !this.reducedMotion && sim.phase === 'DROPPING'
        ? BASE_FOV + Math.sin(sim.getPhaseProgress() * Math.PI) * 4.5
        : BASE_FOV;
    if (Math.abs(this.camera.fov - targetFov) > 0.02) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, 1 - Math.exp(-12 * dt));
      this.camera.updateProjectionMatrix();
    }

    this.camera.position.copy(this.camTarget).addScaledVector(this.camDir, this.camDistance);
    this.camera.position.y += this.camPunch;
    this.camera.lookAt(this.camTarget);

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      const s = this.shakeStrength * (this.shakeTime / 0.14);
      this.camera.position.x += (Math.random() - 0.5) * s;
      this.camera.position.y += (Math.random() - 0.5) * s;
    }
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  getDrawCalls(): number {
    return this.renderer.info.render.calls;
  }

  getGeometryCount(): number {
    return this.renderer.info.memory.geometries;
  }

  getTextureCount(): number {
    return this.renderer.info.memory.textures;
  }

  getBlockWorldPosition(): { x: number; y: number; z: number } {
    return {
      x: this.blockMesh.position.x,
      y: this.blockMesh.position.y,
      z: this.blockMesh.position.z,
    };
  }

  dispose(): void {
    disposeObject3D(this.scene);
    this.blobShadow.dispose();
    this.renderer.dispose();
  }
}
