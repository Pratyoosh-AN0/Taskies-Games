import * as THREE from 'three';
import type { GridCoord } from '../data/maps';
import type { SimBoard } from '../sim/SimBoard';
import {
  createBeveledTileGeometry,
  createCakeSliceGeometry,
  createSceneryPropGeometry,
  createSpawnArchGeometry,
  createTableFramingGeometry,
} from './boardGeometries';
import { createProceduralTextures, type ProceduralTextureSet } from './ProceduralTextures';

const PALETTE = {
  grass: 0x5f8d48,
  sceneryTile: 0x4a7536,
  path: 0xb89b6a,
  plate: 0xfdf6e7,
  candle: 0x4cc9f0,
  flame: 0xffc857,
};

const DROP_STAGGER_S = 0.45;
const DROP_FALL_S = 0.3;
const DROP_TOTAL_S = DROP_STAGGER_S + DROP_FALL_S; // snappy ~0.75 s drop-in
const CAKE_SLICES = 10;

interface DecoTransform {
  x: number;
  y: number;
  z: number;
  delay: number;
}

export class BoardView {
  readonly group = new THREE.Group();
  private readonly dynamicGroup = new THREE.Group();
  private readonly textures: ProceduralTextureSet;
  private readonly tableMesh: THREE.Mesh;
  private readonly framingMesh: THREE.Mesh;
  private readonly groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.1);
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly dummy = new THREE.Object3D();
  private readonly zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly tmpHit = new THREE.Vector3();
  private readonly tmpProj = new THREE.Vector3();

  private simBoard: SimBoard;
  private tilesMesh: THREE.InstancedMesh | null = null;
  private tilePosX: Float32Array = new Float32Array(0);
  private tilePosZ: Float32Array = new Float32Array(0);
  private tileDelay: Float32Array = new Float32Array(0);
  private tileLanded: Uint8Array = new Uint8Array(0);

  private sceneryMesh: THREE.InstancedMesh | null = null;
  private sceneryTransforms: DecoTransform[] = [];
  private spawnMesh: THREE.Mesh | null = null;
  private spawnDelay = 0;
  private cakeGroup: THREE.Group | null = null;
  private cakeDelay = 0.72;
  private cakeSlicesMesh: THREE.InstancedMesh | null = null;
  private cakeFlameMesh: THREE.Mesh | null = null;
  private _cakeSlicesVisible = CAKE_SLICES;
  private _cakePos = new THREE.Vector3();

  private _droppingIn = false;
  private _dropElapsed = DROP_TOTAL_S;
  private _lastAudioClickTime = -1;

  constructor(simBoard: SimBoard) {
    this.simBoard = simBoard;
    this.textures = createProceduralTextures();

    const tableGeo = new THREE.BoxGeometry(80, 0.8, 80);
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.textures.tableMap,
      bumpMap: this.textures.tableBump,
      bumpScale: 0.025,
      roughness: 0.82,
      metalness: 0.04,
    });
    this.tableMesh = new THREE.Mesh(tableGeo, tableMat);
    this.tableMesh.position.set(0, -0.5, 0);
    this.tableMesh.receiveShadow = true;

    const frameGeo = createTableFramingGeometry(simBoard.cols, simBoard.rows);
    const frameMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.58,
      metalness: 0.08,
    });
    this.framingMesh = new THREE.Mesh(frameGeo, frameMat);
    this.framingMesh.castShadow = true;
    this.framingMesh.receiveShadow = true;

    this.group.add(this.tableMesh, this.framingMesh, this.dynamicGroup);
    this.rebuild(simBoard);
  }

  get isDroppingIn(): boolean {
    return this._droppingIn;
  }

  get dropInProgress(): number {
    if (!this._droppingIn) return 1;
    return Math.max(0, Math.min(1, this._dropElapsed / DROP_TOTAL_S));
  }

  get cakeSlicesVisible(): number {
    return this._cakeSlicesVisible;
  }

  get cakeWorldPos(): { x: number; y: number; z: number } {
    return { x: this._cakePos.x, y: this._cakePos.y, z: this._cakePos.z };
  }

  rebuild(simBoard: SimBoard): void {
    this.simBoard = simBoard;
    this.disposeDynamic();

    const { cols, rows, map } = simBoard;
    const tileCount = cols * rows;
    const tileGeo = createBeveledTileGeometry();
    const tileMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.textures.tileMap,
      roughness: 0.72,
      metalness: 0.04,
    });
    const tilesMesh = new THREE.InstancedMesh(tileGeo, tileMat, tileCount);
    tilesMesh.receiveShadow = true;
    tilesMesh.castShadow = false;

    this.tilePosX = new Float32Array(tileCount);
    this.tilePosZ = new Float32Array(tileCount);
    this.tileDelay = new Float32Array(tileCount);
    this.tileLanded = new Uint8Array(tileCount);

    const color = new THREE.Color();
    const sceneryCoords: GridCoord[] = [];

    const spawnC = map.spawn.c;
    const spawnR = map.spawn.r;
    let maxDist = 1;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        maxDist = Math.max(maxDist, Math.hypot(c - spawnC, r - spawnR));
      }
    }

    let idx = 0;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const kind = map.tiles[r][c];
        const pos = simBoard.tileCenter(c, r);
        this.tilePosX[idx] = pos.x;
        this.tilePosZ[idx] = pos.z;
        const distNorm = Math.hypot(c - spawnC, r - spawnR) / maxDist;
        this.tileDelay[idx] = distNorm * DROP_STAGGER_S;
        this.tileLanded[idx] = 1;

        this.dummy.position.set(pos.x, 0, pos.z);
        this.dummy.rotation.set(0, 0, 0);
        this.dummy.scale.set(1, 1, 1);
        this.dummy.updateMatrix();
        tilesMesh.setMatrixAt(idx, this.dummy.matrix);

        if (kind === 'path' || kind === 'spawn' || kind === 'end') {
          color.setHex(PALETTE.path);
        } else if (kind === 'scenery') {
          color.setHex(PALETTE.sceneryTile);
          sceneryCoords.push({ c, r });
        } else {
          color.setHex(PALETTE.grass);
        }
        tilesMesh.setColorAt(idx, color);
        idx += 1;
      }
    }
    tilesMesh.instanceMatrix.needsUpdate = true;
    if (tilesMesh.instanceColor) tilesMesh.instanceColor.needsUpdate = true;
    this.tilesMesh = tilesMesh;
    this.dynamicGroup.add(tilesMesh);

    // Scenery props ('x' tiles)
    this.sceneryTransforms = [];
    if (sceneryCoords.length > 0) {
      const propGeo = createSceneryPropGeometry();
      const propMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.62,
        metalness: 0.05,
      });
      const sceneryMesh = new THREE.InstancedMesh(propGeo, propMat, sceneryCoords.length);
      sceneryMesh.castShadow = true;
      sceneryMesh.receiveShadow = true;
      sceneryCoords.forEach((coord, i) => {
        const p = simBoard.tileCenter(coord.c, coord.r);
        const distNorm = Math.hypot(coord.c - spawnC, coord.r - spawnR) / maxDist;
        const delay = distNorm * DROP_STAGGER_S + DROP_FALL_S * 0.68;
        this.sceneryTransforms.push({ x: p.x, y: 0.1, z: p.z, delay });
        this.dummy.position.set(p.x, 0.1, p.z);
        this.dummy.rotation.set(0, ((coord.c * 1.7 + coord.r) % 4) * 0.4, 0);
        this.dummy.scale.setScalar(1);
        this.dummy.updateMatrix();
        sceneryMesh.setMatrixAt(i, this.dummy.matrix);
      });
      sceneryMesh.instanceMatrix.needsUpdate = true;
      this.sceneryMesh = sceneryMesh;
      this.dynamicGroup.add(sceneryMesh);
    } else {
      this.sceneryMesh = null;
    }

    // Wind-up Spawn Arch ('S')
    const spawnPos = simBoard.tileCenter(map.spawn.c, map.spawn.r);
    const spawnMesh = new THREE.Mesh(
      createSpawnArchGeometry(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.12 }),
    );
    spawnMesh.position.set(spawnPos.x, 0.1, spawnPos.z);
    spawnMesh.rotation.y = Math.PI / 2;
    spawnMesh.castShadow = true;
    spawnMesh.receiveShadow = true;
    this.spawnMesh = spawnMesh;
    this.spawnDelay = DROP_FALL_S * 0.68;
    this.dynamicGroup.add(spawnMesh);

    // 10-Slice Birthday Cake ('E')
    const endPos = simBoard.tileCenter(map.end.c, map.end.r);
    this._cakePos.set(endPos.x, 0.4, endPos.z);
    const endDistNorm = Math.hypot(map.end.c - spawnC, map.end.r - spawnR) / maxDist;
    this.cakeDelay = endDistNorm * DROP_STAGGER_S + DROP_FALL_S * 0.72;

    const cakeGroup = new THREE.Group();
    cakeGroup.position.set(endPos.x, 0.1, endPos.z);

    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.4, 0.05, 18),
      new THREE.MeshStandardMaterial({ color: PALETTE.plate, roughness: 0.35 }),
    );
    plate.position.y = 0.025;
    plate.receiveShadow = true;
    plate.castShadow = true;
    cakeGroup.add(plate);

    const sliceMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.55,
      metalness: 0.04,
    });
    const slicesMesh = new THREE.InstancedMesh(createCakeSliceGeometry(), sliceMat, CAKE_SLICES);
    slicesMesh.position.y = 0.05;
    slicesMesh.castShadow = true;
    slicesMesh.receiveShadow = true;
    cakeGroup.add(slicesMesh);
    this.cakeSlicesMesh = slicesMesh;

    const candle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.035, 0.2, 8),
      new THREE.MeshStandardMaterial({ color: PALETTE.candle, roughness: 0.45 }),
    );
    candle.position.y = 0.44;
    candle.castShadow = true;
    cakeGroup.add(candle);

    const flame = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.045, 0),
      new THREE.MeshBasicMaterial({ color: PALETTE.flame }),
    );
    flame.position.y = 0.57;
    cakeGroup.add(flame);
    this.cakeFlameMesh = flame;

    this.cakeGroup = cakeGroup;
    this.dynamicGroup.add(cakeGroup);

    this.syncCake(20, 20, 0, true);
    this.skipDropIn();
  }

  startDropIn(reducedMotion: boolean): void {
    if (reducedMotion) {
      this.skipDropIn();
      return;
    }
    this._droppingIn = true;
    this._dropElapsed = 0;
    this._lastAudioClickTime = -1;
    this.tileLanded.fill(0);
    this.applyDropPose();
  }

  updateDropIn(dt: number, onTileClick: () => void): boolean {
    if (!this._droppingIn) return false;
    this._dropElapsed += dt;
    this.applyDropPose(onTileClick);
    if (this._dropElapsed >= DROP_TOTAL_S + 0.16) {
      this.skipDropIn();
      return true;
    }
    return false;
  }

  skipDropIn(): void {
    this._droppingIn = false;
    this._dropElapsed = DROP_TOTAL_S + 0.2;
    this.tileLanded.fill(1);
    this.applyDropPose();
  }

  syncCake(lives: number, maxLives: number, elapsed: number, reducedMotion: boolean): void {
    const visibleSlices =
      lives <= 0
        ? 0
        : Math.max(1, Math.min(CAKE_SLICES, Math.ceil((lives / Math.max(1, maxLives)) * CAKE_SLICES)));
    this._cakeSlicesVisible = visibleSlices;

    if (this.cakeSlicesMesh) {
      const stepAngle = (Math.PI * 2) / CAKE_SLICES;
      for (let i = 0; i < CAKE_SLICES; i += 1) {
        if (i < visibleSlices) {
          this.dummy.position.set(0, 0, 0);
          this.dummy.rotation.set(0, i * stepAngle, 0);
          this.dummy.scale.setScalar(1);
          this.dummy.updateMatrix();
          this.cakeSlicesMesh.setMatrixAt(i, this.dummy.matrix);
        } else {
          this.cakeSlicesMesh.setMatrixAt(i, this.zeroMatrix);
        }
      }
      this.cakeSlicesMesh.instanceMatrix.needsUpdate = true;
    }

    if (this.cakeFlameMesh) {
      this.cakeFlameMesh.visible = lives > 0;
      if (reducedMotion) {
        this.cakeFlameMesh.scale.set(1, 1.35, 1);
      } else {
        const flicker = 1 + Math.sin(elapsed * 14) * 0.15 + Math.cos(elapsed * 23) * 0.08;
        this.cakeFlameMesh.scale.set(1, 1.3 * flicker, 1);
      }
    }
  }

  screenToTile(
    clientX: number,
    clientY: number,
    camera: THREE.Camera,
    canvas: HTMLCanvasElement,
  ): GridCoord | null {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, camera);
    if (!this.raycaster.ray.intersectPlane(this.groundPlane, this.tmpHit)) {
      return null;
    }
    return this.simBoard.tileAtWorld(this.tmpHit.x, this.tmpHit.z);
  }

  tileToScreen(
    c: number,
    r: number,
    camera: THREE.Camera,
    canvas: HTMLCanvasElement,
  ): { x: number; y: number } {
    const rect = canvas.getBoundingClientRect();
    const center = this.simBoard.tileCenter(c, r);
    this.tmpProj.set(center.x, 0.1, center.z).project(camera);
    return {
      x: rect.left + ((this.tmpProj.x + 1) * 0.5) * rect.width,
      y: rect.top + ((1 - this.tmpProj.y) * 0.5) * rect.height,
    };
  }

  dispose(): void {
    this.disposeDynamic();
    this.tableMesh.geometry.dispose();
    (this.tableMesh.material as THREE.Material).dispose();
    this.framingMesh.geometry.dispose();
    (this.framingMesh.material as THREE.Material).dispose();
    this.textures.dispose();
  }

  private applyDropPose(onTileClick?: () => void): void {
    if (!this.tilesMesh) return;
    const tNow = this._dropElapsed;

    for (let i = 0; i < this.tilePosX.length; i += 1) {
      let y = 0;
      if (this._droppingIn) {
        const local = (tNow - this.tileDelay[i]) / DROP_FALL_S;
        if (local <= 0) {
          y = 6;
        } else if (local < 1) {
          y = this.dropEaseWithBounce(local);
        } else {
          y = 0;
          if (this.tileLanded[i] === 0) {
            this.tileLanded[i] = 1;
            if (onTileClick && tNow - this._lastAudioClickTime >= 0.055) {
              this._lastAudioClickTime = tNow;
              onTileClick();
            }
          }
        }
      }
      this.dummy.position.set(this.tilePosX[i], y, this.tilePosZ[i]);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(1);
      this.dummy.updateMatrix();
      this.tilesMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.tilesMesh.instanceMatrix.needsUpdate = true;

    if (this.sceneryMesh) {
      for (let i = 0; i < this.sceneryTransforms.length; i += 1) {
        const s = this.sceneryTransforms[i];
        const scale = this._droppingIn ? this.popScale(tNow - s.delay) : 1;
        this.dummy.position.set(s.x, s.y, s.z);
        this.dummy.rotation.set(0, (i * 1.1) % (Math.PI * 2), 0);
        this.dummy.scale.setScalar(scale);
        this.dummy.updateMatrix();
        this.sceneryMesh.setMatrixAt(i, this.dummy.matrix);
      }
      this.sceneryMesh.instanceMatrix.needsUpdate = true;
    }

    if (this.spawnMesh) {
      const sScale = this._droppingIn ? this.popScale(tNow - this.spawnDelay) : 1;
      this.spawnMesh.scale.setScalar(sScale);
    }

    if (this.cakeGroup) {
      const cScale = this._droppingIn ? this.popScale(tNow - this.cakeDelay) : 1;
      this.cakeGroup.scale.setScalar(cScale);
    }
  }

  private dropEaseWithBounce(p: number): number {
    if (p < 0.72) {
      const u = p / 0.72;
      return 6 * (1 - u * u);
    }
    const b = (p - 0.72) / 0.28;
    return Math.sin(b * Math.PI) * 0.28;
  }

  private popScale(sinceDelay: number): number {
    if (sinceDelay <= 0) return 0.0001;
    const p = Math.min(1, sinceDelay / 0.22);
    return p < 0.65 ? (p / 0.65) * 1.14 : 1.14 - ((p - 0.65) / 0.35) * 0.14;
  }

  private disposeDynamic(): void {
    while (this.dynamicGroup.children.length > 0) {
      const child = this.dynamicGroup.children[0];
      this.dynamicGroup.remove(child);
      child.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : mesh.material
            ? [mesh.material]
            : [];
        for (const m of mats) m.dispose();
      });
    }
  }
}
