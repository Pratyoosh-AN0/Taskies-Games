import * as THREE from 'three';
import type { BranchKey, TowerId } from '../data/towers';
import type { TowerRecord, TowerSim } from '../sim/TowerSim';
import { createStarCrownGeometry, createTowerGeometryCache, type TowerGeoPair } from './towerGeometries';

interface TowerMeshEntry {
  version: number;
  group: THREE.Group;
  head: THREE.Mesh;
  starCrown: THREE.Mesh | null;
  squashT: number;
  popT: number;
}

let sharedGeoCache: Map<string, TowerGeoPair> | null = null;
let sharedStar1Geo: THREE.BufferGeometry | null = null;
let sharedStar2Geo: THREE.BufferGeometry | null = null;

const SHARED_TOWER_MAT = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.48,
  metalness: 0.14,
});

const SHARED_GHOST_MAT = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.5,
  metalness: 0.1,
  transparent: true,
  opacity: 0.56,
});

function getGeoCache(): Map<string, TowerGeoPair> {
  if (!sharedGeoCache) {
    sharedGeoCache = createTowerGeometryCache();
    sharedStar1Geo = createStarCrownGeometry(1);
    sharedStar2Geo = createStarCrownGeometry(2);
  }
  return sharedGeoCache;
}

function getPair(towerId: TowerId, level: 1 | 2 | 3, branch?: BranchKey): TowerGeoPair {
  const cache = getGeoCache();
  const key = `${towerId}:${level}:${level === 3 && branch ? branch : 'base'}`;
  return cache.get(key) ?? cache.get(`${towerId}:1:base`)!;
}

export function createTowerPreviewMesh(towerId: TowerId): THREE.Group {
  const pair = getPair(towerId, 1);
  const group = new THREE.Group();
  const base = new THREE.Mesh(pair.baseGeo, SHARED_GHOST_MAT);
  const head = new THREE.Mesh(pair.headGeo, SHARED_GHOST_MAT);
  head.position.y = headOffsetY(towerId);
  group.add(base, head);
  return group;
}

function headOffsetY(towerId: TowerId): number {
  if (towerId === 'mortar') return 0.36;
  if (towerId === 'frost') return 0.62;
  if (towerId === 'tesla') return 0.7;
  return 0.48;
}

export class TowerView {
  readonly group = new THREE.Group();
  private readonly entries = new Map<number, TowerMeshEntry>();
  private readonly aliveIds = new Set<number>();

  triggerFire(id: number): void {
    const entry = this.entries.get(id);
    if (entry) {
      entry.squashT = 1;
    }
  }

  triggerPop(id: number): void {
    const entry = this.entries.get(id);
    if (entry) {
      entry.popT = 1;
    }
  }

  sync(
    towerSim: TowerSim,
    dt = 0,
    elapsed = 0,
    reducedMotion = false,
    mobileLite = false,
  ): void {
    this.aliveIds.clear();

    for (const rec of towerSim.towers) {
      this.aliveIds.add(rec.id);
      let entry = this.entries.get(rec.id);
      if (!entry || entry.version !== rec.version) {
        if (entry) {
          this.group.remove(entry.group);
        }
        entry = this.createEntry(rec);
        entry.popT = reducedMotion ? 0 : 1;
        this.entries.set(rec.id, entry);
        this.group.add(entry.group);
      }

      const baseScale = rec.level === 2 ? 1.07 : rec.level === 3 ? 1.13 : 1.0;

      // Pop-in animation on placement / upgrade / merge
      let popMul = 1;
      if (!reducedMotion && entry.popT > 0) {
        entry.popT = Math.max(0, entry.popT - dt * 5.5);
        const p = 1 - entry.popT;
        popMul = p < 0.65 ? 0.5 + (p / 0.65) * 0.58 : 1.08 - ((p - 0.65) / 0.35) * 0.08;
      } else {
        entry.popT = 0;
      }

      // Lighter, crisp recoil on fire (mobile-friendly subtlety)
      let sy = 1;
      let sxz = 1;
      let kickZ = 0;
      if (!reducedMotion && entry.squashT > 0) {
        entry.squashT = Math.max(0, entry.squashT - dt * 6.5);
        const p = 1 - entry.squashT;
        const curve = Math.sin(p * Math.PI);
        sy = 1 - 0.09 * curve;
        sxz = 1 + 0.05 * curve;
        kickZ = -0.045 * curve;
      } else {
        entry.squashT = 0;
      }

      entry.group.scale.set(baseScale * popMul * sxz, baseScale * popMul * sy, baseScale * popMul * sxz);

      // Head aim, recoil & idle rotation
      const baseY = headOffsetY(rec.towerId);
      if (rec.towerId === 'frost' || rec.towerId === 'tesla') {
        const spin = reducedMotion ? 0.4 : elapsed * (rec.level === 3 ? 1.6 : 1.0);
        const bob = reducedMotion || mobileLite ? 0 : Math.sin(elapsed * 2.8 + rec.id) * 0.02;
        entry.head.rotation.y = spin;
        entry.head.position.set(0, baseY + bob, 0);
      } else {
        entry.head.rotation.y = rec.aimYaw;
        entry.head.position.set(
          Math.sin(rec.aimYaw) * kickZ,
          baseY,
          Math.cos(rec.aimYaw) * kickZ,
        );
      }

      if (entry.starCrown && !reducedMotion && !mobileLite) {
        entry.starCrown.rotation.y = elapsed * 1.2;
      }
    }

    for (const [id, entry] of this.entries) {
      if (!this.aliveIds.has(id)) {
        this.group.remove(entry.group);
        this.entries.delete(id);
      }
    }
  }

  reset(): void {
    for (const entry of this.entries.values()) {
      this.group.remove(entry.group);
    }
    this.entries.clear();
  }

  dispose(): void {
    this.reset();
    if (sharedGeoCache) {
      for (const pair of sharedGeoCache.values()) {
        pair.baseGeo.dispose();
        pair.headGeo.dispose();
      }
      sharedGeoCache.clear();
      sharedGeoCache = null;
    }
    sharedStar1Geo?.dispose();
    sharedStar2Geo?.dispose();
    sharedStar1Geo = null;
    sharedStar2Geo = null;
  }

  private createEntry(rec: TowerRecord): TowerMeshEntry {
    const pair = getPair(rec.towerId, rec.level, rec.branch);
    const group = new THREE.Group();
    group.position.set(rec.x, 0, rec.z);

    // Guardrail 5: shared geometries and shared material across all instances
    const base = new THREE.Mesh(pair.baseGeo, SHARED_TOWER_MAT);
    base.castShadow = true;
    base.receiveShadow = true;

    const head = new THREE.Mesh(pair.headGeo, SHARED_TOWER_MAT);
    head.position.y = headOffsetY(rec.towerId);
    head.castShadow = true;
    head.receiveShadow = true;

    group.add(base, head);

    let starCrown: THREE.Mesh | null = null;
    if (rec.mergeRank >= 1) {
      getGeoCache();
      const crownGeo = rec.mergeRank >= 2 ? sharedStar2Geo! : sharedStar1Geo!;
      starCrown = new THREE.Mesh(crownGeo, SHARED_TOWER_MAT);
      starCrown.position.y = headOffsetY(rec.towerId) + 0.36;
      starCrown.castShadow = true;
      group.add(starCrown);
    }

    return {
      version: rec.version,
      group,
      head,
      starCrown,
      squashT: 0,
      popT: 0,
    };
  }
}
