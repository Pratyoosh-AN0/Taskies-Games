import { PHASE1_BUILDINGS, PHASE1_SPAWN, skyscraperCellMaterial } from '../data/buildings';
import { CITY_GRID } from '../data/city';
import { MaterialId } from '../data/materials';
import { COLLAPSE, SOLVER } from '../data/physics';
import { getToolSpec, type ToolId } from '../data/tools';
import { generateSeededCity, hashCity } from './CityGenerator';
import { CollapseSim } from './CollapseSim';
import { FireSim } from './FireSim';
import { NpcSim } from './NpcSim';
import { OpeningDirector, type OpeningInput, type OpeningOutput } from './OpeningDirector';
import { PlayerSim } from './PlayerSim';
import { PropSim } from './PropSim';
import { RunSim } from './RunSim';
import { StructureSim } from './StructureSim';
import { ThrowableSim } from './ThrowableSim';
import { VoxelGrid } from './VoxelGrid';

export type SimEvent =
  | { type: 'hit'; x: number; y: number; z: number; destroyed: number; heavy?: boolean }
  | { type: 'clink'; x: number; y: number; z: number }
  | { type: 'explosion'; x: number; y: number; z: number; radius: number }
  | { type: 'pop'; x: number; y: number; z: number }
  | { type: 'beep'; x: number; y: number; z: number; urgency: number }
  | { type: 'flame'; x: number; y: number; z: number }
  | { type: 'salvo'; x: number; y: number; z: number }
  | { type: 'topple'; buildingId: number; buildingName: string; x: number; z: number; cells: number };

export class CitySim {
  readonly buildings: VoxelGrid[] = [];
  readonly solver = new StructureSim();
  readonly collapse: CollapseSim;
  readonly props = new PropSim();
  readonly player = new PlayerSim();
  readonly run = new RunSim();
  readonly throwables = new ThrowableSim();
  readonly fire: FireSim;
  readonly npcs: NpcSim;
  opening!: OpeningDirector;
  readonly openingOut: OpeningOutput = { promptText: null, grantTool: null };
  private readonly openingIn: OpeningInput = {
    dt: 0,
    elapsedSec: 0,
    toolId: 'fists',
    glassBroken: 0,
    woodBroken: 0,
    brickBroken: 0,
    cellsBroken: 0,
    unlocked: new Set(),
  };
  readonly lotGroundKinds = new Uint8Array(CITY_GRID.maxLots);

  // Preallocated ring queue for structure solves (zero GC allocations)
  private readonly solveRing = new Int32Array(32);
  private readonly inSolveQueue = new Uint8Array(CITY_GRID.maxLots);
  readonly chunksSpawnedByBuilding = new Int32Array(CITY_GRID.maxLots);
  readonly maxGenerationByBuilding = new Int32Array(CITY_GRID.maxLots);
  private solveHead = 0;
  private solveTail = 0;
  private readonly events: SimEvent[] = [];

  seed = 1;
  isMobile = false;
  sliceMode = false;
  activeBuildingCount = 0;
  tallestBuildingIndex = 0;
  cityHash = 0;
  lastRebuildMs = 0;
  score = 0;
  lastSolveMs = 0;
  totalSolidCells = 0;
  totalExposedCells = 0;

  private hasBlast = false;
  private lastBlastX = 0;
  private lastBlastY = 0;
  private lastBlastZ = 0;
  private lastBlastStrength = 0;

  constructor(options: { seed?: number; isMobile?: boolean; sliceMode?: boolean } = {}) {
    this.isMobile = options.isMobile ?? false;
    this.sliceMode = options.sliceMode ?? false;
    this.seed = options.seed ?? 1;

    const debrisCap = this.isMobile ? COLLAPSE.debrisCapMobile : COLLAPSE.debrisCapDesktop;
    this.collapse = new CollapseSim(debrisCap, this.isMobile);
    this.fire = new FireSim(this.isMobile);
    this.npcs = new NpcSim(this.isMobile);
    for (let i = 0; i < CITY_GRID.maxLots; i += 1) {
      this.buildings.push(new VoxelGrid(i, `Lot_${i}`, 0, 0, 0, 1, 1, 1));
    }

    if (this.sliceMode) {
      this.loadTwoTowerSlice();
    } else {
      this.rebuildCity(this.seed, this.isMobile);
    }
  }

  loadTwoTowerSlice(): number {
    const t0 = performance.now();
    this.sliceMode = true;
    this.resetCommonState();
    this.props.clear();
    this.activeBuildingCount = PHASE1_BUILDINGS.length;
    for (let i = 0; i < PHASE1_BUILDINGS.length; i += 1) {
      const b = PHASE1_BUILDINGS[i];
      const g = this.buildings[i];
      g.reconfigure(b.name, b.ox, b.oy, b.oz, b.nx, b.ny, b.nz);
      g.populate(skyscraperCellMaterial);
    }
    this.tallestBuildingIndex = 0;
    this.player.reset(
      PHASE1_SPAWN.x,
      PHASE1_SPAWN.y,
      PHASE1_SPAWN.z,
      PHASE1_SPAWN.yaw,
      PHASE1_SPAWN.pitch,
    );
    this.recountTotals();
    this.run.reset(this.totalSolidCells, true);
    this.player.toolId = 'sledgehammer';
    this.npcs.clear();
    this.cityHash = hashCity(this.buildings, this.activeBuildingCount, this.props);
    this.lastRebuildMs = performance.now() - t0;
    return this.lastRebuildMs;
  }

  rebuildCity(seed = this.seed, isMobile = this.isMobile): number {
    const t0 = performance.now();
    this.sliceMode = false;
    this.seed = seed >>> 0 || 1;
    this.isMobile = isMobile;
    this.resetCommonState();

    const gen = generateSeededCity(this.seed, this.isMobile, this.buildings, this.props);
    this.activeBuildingCount = gen.activeBuildingCount;
    this.tallestBuildingIndex = gen.tallestBuildingIndex;
    this.cityHash = gen.hash;
    this.totalSolidCells = gen.totalSolidCells;
    this.lotGroundKinds.set(gen.lotGroundKinds);
    this.player.reset(gen.spawnX, gen.spawnY, gen.spawnZ, gen.spawnYaw, gen.spawnPitch);
    this.recountTotals();
    this.run.reset(this.totalSolidCells, false);
    for (let i = 0; i < this.activeBuildingCount; i += 1) {
      const g = this.buildings[i];
      this.run.registerBuilding(g.id, g.solidCount, g.ny);
    }
    this.player.toolId = 'fists';
    this.npcs.spawnCityNpcs(this.seed, this.buildings, this.activeBuildingCount);
    this.lastRebuildMs = performance.now() - t0;
    return this.lastRebuildMs;
  }

  reset(): void {
    if (this.sliceMode) {
      this.loadTwoTowerSlice();
    } else {
      this.rebuildCity(this.seed, this.isMobile);
    }
  }

  private resetCommonState(): void {
    this.score = 0;
    this.lastSolveMs = 0;
    this.solveHead = 0;
    this.solveTail = 0;
    this.inSolveQueue.fill(0);
    this.chunksSpawnedByBuilding.fill(0);
    this.maxGenerationByBuilding.fill(0);
    this.events.length = 0;
    this.hasBlast = false;
    this.collapse.reset();
    this.throwables.reset();
    this.fire.reset(this.seed);
    this.opening = new OpeningDirector();
    this.opening.reset();
    this.openingOut.promptText = null;
    this.openingOut.grantTool = null;
    this.openingIn.glassBroken = this.openingIn.woodBroken = this.openingIn.brickBroken = this.openingIn.cellsBroken = 0;
  }

  drainEvents(out: SimEvent[] = []): SimEvent[] {
    out.length = 0;
    for (let i = 0; i < this.events.length; i += 1) {
      out.push(this.events[i]);
    }
    this.events.length = 0;
    return out;
  }

  selectTool(id: ToolId): boolean {
    if (!this.run.unlockedTools.has(id)) return false;
    this.player.cancelActiveActions();
    this.player.toolId = id;
    return true;
  }

  usePrimaryTool(chargeNorm = 0): boolean {
    if (this.run.ended || this.run.paused) return false;
    if (!this.player.canFire()) return false;
    const spec = getToolSpec(this.player.toolId);
    if (spec.isContinuous) {
      this.player.streamingFlame = true;
      return true;
    }
    if (spec.isProjectile) {
      const ok = this.player.launchRocket();
      if (ok && spec.salvoCount > 1) {
        this.events.push({ type: 'salvo', x: this.player.x, y: this.player.eyeY, z: this.player.z });
      }
      return ok;
    }

    const eyeY = this.player.eyeY;
    const cp = Math.cos(this.player.pitch);
    const dx = -Math.sin(this.player.yaw) * cp;
    const dy = Math.sin(this.player.pitch);
    const dz = -Math.cos(this.player.yaw) * cp;

    if (spec.isThrowable) {
      this.player.cooldown = spec.cooldownSec;
      const sx = this.player.x + dx * 0.5;
      const sy = eyeY + dy * 0.5 - 0.1;
      const sz = this.player.z + dz * 0.5;
      if (spec.id === 'firecrackers') {
        return (
          this.throwables.spawnFirecrackers(
            sx,
            sy,
            sz,
            dx,
            dy,
            dz,
            spec.projectileSpeed,
            spec.damage,
            spec.radius,
            spec.tier,
            spec.fuseSec,
            spec.clusterCount,
            this.seed + Math.round(this.run.elapsedSec * 60),
          ) > 0
        );
      }
      return this.throwables.spawnDynamite(
        sx,
        sy,
        sz,
        dx,
        dy,
        dz,
        spec.projectileSpeed,
        spec.damage,
        spec.radius,
        spec.tier,
        spec.fuseSec,
      );
    }

    const hit = this.player.raycastBuildings(spec.range, this.buildings, this.activeBuildingCount);
    this.player.cooldown = spec.cooldownSec;

    const clampedCharge = Math.max(0, Math.min(1, chargeNorm));
    const dmg = Math.max(
      1,
      Math.round(spec.damage * (1 + clampedCharge * (spec.chargeDamageMult - 1))),
    );
    const kbMult = spec.knockbackMult * (1 + clampedCharge * (spec.chargeKnockbackMult - 1));

    // Check props along look ray; if a prop is closer than the building hit, strike the prop
    let bestDist = hit.hit ? hit.dist : spec.range;
    let bestX = 0;
    let bestY = 0;
    let bestZ = 0;
    let foundCloserProp = false;
    for (let i = 0; i < this.props.activeCount; i += 1) {
      const p = this.props.props[i];
      if (!p.active) continue;
      const vx = p.x - this.player.x;
      const vy = p.y - eyeY;
      const vz = p.z - this.player.z;
      const proj = vx * dx + vy * dy + vz * dz;
      if (proj < 0 || proj > bestDist) continue;
      const perpSq = vx * vx + vy * vy + vz * vz - proj * proj;
      const hitRad = 0.5 * Math.max(p.sx, p.sy, p.sz) + 0.65;
      if (perpSq <= hitRad * hitRad) {
        bestDist = proj;
        bestX = p.x;
        bestY = p.y;
        bestZ = p.z;
        foundCloserProp = true;
      }
    }

    // Always check melee cone against NPCs so punching/smashing pedestrians feels snappy
    const npcHit = this.npcs.applyMeleeStrike(
      this.player.x,
      eyeY,
      this.player.z,
      dx,
      dy,
      dz,
      Math.min(4.0, spec.range),
      8.5 * kbMult,
      5.5 + clampedCharge * 5.0,
    );

    if (foundCloserProp) {
      this.applyImpact(bestX, bestY, bestZ, spec.radius, dmg, spec.tier, false, kbMult);
      return true;
    }
    if (hit.hit) {
      this.applyImpact(hit.x, hit.y, hit.z, spec.radius, dmg, spec.tier, false, kbMult);
      return true;
    }
    if (npcHit.hitCount > 0) {
      this.events.push({
        type: 'hit',
        x: npcHit.hitX,
        y: npcHit.hitY,
        z: npcHit.hitZ,
        destroyed: 0,
        heavy: spec.id === 'sledgehammer' || clampedCharge >= 0.4,
      });
      return true;
    }
    return false;
  }

  cutBuildingBase(
    buildingIndex: number,
    minLocalX: number,
    maxLocalX: number,
    maxLocalY: number,
  ): number {
    if (buildingIndex < 0 || buildingIndex >= this.activeBuildingCount) return 0;
    const g = this.buildings[buildingIndex];
    let removed = 0;
    for (let y = 0; y <= maxLocalY && y < g.ny; y += 1) {
      for (let z = 0; z < g.nz; z += 1) {
        for (let x = minLocalX; x <= maxLocalX && x < g.nx; x += 1) {
          const idx = g.cellIndex(x, y, z);
          if (g.material[idx] !== MaterialId.AIR) {
            g.destroyCellByIndex(idx);
            removed += 1;
          }
        }
      }
    }
    if (removed > 0) {
      this.enqueueSolve(buildingIndex);
      this.recountTotals();
    }
    return removed;
  }

  step(
    dt: number,
    moveForward = 0,
    moveRight = 0,
    jumpPressed = false,
  ): void {
    this.run.step(dt);
    if (this.run.paused || this.run.ended) {
      return;
    }

    // The opening's tutorial ladder: only in a real city, never in the two-tower test slice
    if (!this.sliceMode) {
      this.openingIn.dt = dt;
      this.openingIn.elapsedSec = this.run.elapsedSec;
      this.openingIn.toolId = this.player.toolId;
      this.openingIn.unlocked = this.run.unlockedTools;
      this.opening.step(this.openingIn, this.openingOut);
      const grant = this.openingOut.grantTool;
      if (grant && !this.run.unlockedTools.has(grant)) {
        this.run.unlockedTools.add(grant);
        this.run.newlyUnlockedQueue.push(grant);
        this.run.pushBanner(`${getToolSpec(grant).name.toUpperCase()} UNLOCKED!`, 'unlock', 2.0);
      }
      this.openingOut.grantTool = null;
      // Keep the current prompt on screen while it applies; old wording fades within a moment
      if (this.openingOut.promptText) this.run.pushBanner(this.openingOut.promptText, 'bonus', 0.6);
    }

    this.player.stepCharge(dt);
    this.player.stepSalvo(dt);
    this.player.stepMove(
      dt,
      moveForward,
      moveRight,
      jumpPressed,
      this.buildings,
      this.activeBuildingCount,
    );
    this.stepRockets(dt);
    if (this.player.streamingFlame && this.player.toolId === 'flamethrower') {
      const cp = Math.cos(this.player.pitch);
      const dx = -Math.sin(this.player.yaw) * cp;
      const dy = Math.sin(this.player.pitch);
      const dz = -Math.cos(this.player.yaw) * cp;
      this.fire.applyFlameCone(
        this.player.x,
        this.player.eyeY,
        this.player.z,
        dx,
        dy,
        dz,
        dt,
        this.buildings,
        this.activeBuildingCount,
        this.props,
        {
          onCellDestroyed: (bIdx, score, lb) => {
            const g = this.buildings[bIdx];
            this.run.recordDestruction(score, 1, g.id, lb ? 1 : 0, 0, g.solidCount);
            this.score = this.run.score;
            if (g.dirtyStructure) this.enqueueSolve(bIdx);
          },
          onPropDestroyed: (score) => {
            this.run.recordDestruction(score, 1);
            this.score = this.run.score;
          },
        },
      );
      this.npcs.applyFlameConeToNpcs(this.player.x, this.player.eyeY, this.player.z, dx, dy, dz, dt);
      this.events.push({ type: 'flame', x: this.player.x, y: this.player.eyeY, z: this.player.z });
    }
    this.fire.step(dt, this.buildings, this.activeBuildingCount, {
      onCellDestroyed: (bIdx, score, lb) => {
        const g = this.buildings[bIdx];
        this.run.recordDestruction(score, 1, g.id, lb ? 1 : 0, 0, g.solidCount);
        this.score = this.run.score;
        if (g.dirtyStructure) this.enqueueSolve(bIdx);
      },
      onPropDestroyed: (score) => {
        this.run.recordDestruction(score, 1);
        this.score = this.run.score;
      },
    });
    this.throwables.step(dt, this.buildings, this.activeBuildingCount, {
      onDetonate: (x, y, z, radius, damage, tier, isExplosion, kind) => {
        if (kind === 'firecracker') {
          this.events.push({ type: 'pop', x, y, z });
        }
        this.applyImpact(x, y, z, radius, damage, tier, isExplosion, isExplosion ? 1.5 : 1.0);
      },
      onBeep: (x, y, z, urgency) => {
        this.events.push({ type: 'beep', x, y, z, urgency });
      },
    });
    this.processSolveQueue();
    this.collapse.step(dt, this.buildings, this.activeBuildingCount, {
      onBuildingImpacted: (b, scoreGained, impactGen) => {
        this.run.recordDestruction(scoreGained, 0, b.id, 0, impactGen, b.solidCount);
        this.score = this.run.score;
        b.pendingGeneration = Math.max(b.pendingGeneration, impactGen + 1);
        this.enqueueSolve(b.id);
      },
      onChunkGroundCrash: (sourceBuildingId, x, y, z, cellCount, isTowerTopple) => {
        if (cellCount > 0) {
          this.run.recordDestruction(cellCount * 6, 0, sourceBuildingId, 0, 0, -1);
          this.fire.spawnDustPlume(x, y, z, isTowerTopple ? 22 : 10, isTowerTopple ? 4.5 : 2.2);
          this.npcs.onBlastOrCollapse(x, y, z, isTowerTopple ? 11.0 : 5.5, isTowerTopple ? 18 : 11);
        }
        this.run.recordChunkCollapse(sourceBuildingId, cellCount);
        this.score = this.run.score;
        if (isTowerTopple) {
          this.events.push({
            type: 'topple',
            buildingId: sourceBuildingId,
            buildingName: 'Tower',
            x,
            z,
            cells: cellCount,
          });
        }
      },
    });
    this.props.step(dt, this.buildings, this.activeBuildingCount, (glassScore) => {
      this.run.recordDestruction(glassScore, 1);
      this.score = this.run.score;
    });
    this.npcs.step(dt, this.buildings, this.activeBuildingCount, this.props, this.collapse, this.fire);
    this.processSolveQueue();
    this.recountTotals();
    this.autoEquipUnlockedTool();
  }

  private autoEquipUnlockedTool(): void {
    while (this.run.newlyUnlockedQueue.length > 0) {
      const nextId = this.run.newlyUnlockedQueue.shift()!;
      this.player.cancelActiveActions();
      this.player.toolId = nextId;
    }
  }

  private stepRockets(dt: number): void {
    const subSteps = 3;
    const subDt = dt / subSteps;

    for (let i = 0; i < this.player.rockets.length; i += 1) {
      const r = this.player.rockets[i];
      if (!r.active) continue;

      for (let s = 0; s < subSteps; s += 1) {
        r.x += r.vx * subDt;
        r.y += r.vy * subDt;
        r.z += r.vz * subDt;
        r.ageSec += subDt;

        if (r.y <= 0 || r.ageSec > 3.5) {
          r.active = false;
          this.applyImpact(r.x, Math.max(0.2, r.y), r.z, r.radius, r.damage, 5, true, 1.8);
          break;
        }

        let impacted = false;
        for (let b = 0; b < this.activeBuildingCount; b += 1) {
          const g = this.buildings[b];
          if (r.x < g.minX || r.x >= g.maxX || r.y < g.minY || r.y >= g.maxY || r.z < g.minZ || r.z >= g.maxZ) {
            continue;
          }
          const lx = g.worldToLocalX(r.x);
          const ly = g.worldToLocalY(r.y);
          const lz = g.worldToLocalZ(r.z);
          if (g.material[g.cellIndex(lx, ly, lz)] !== MaterialId.AIR) {
            r.active = false;
            this.applyImpact(r.x, r.y, r.z, r.radius, r.damage, 5, true, 1.8);
            impacted = true;
            break;
          }
        }
        if (impacted) break;
      }
    }
  }

  private applyImpact(
    wx: number,
    wy: number,
    wz: number,
    radius: number,
    damage: number,
    tier: number,
    isExplosion: boolean,
    knockbackMult = 1,
  ): void {
    let totalDestroyed = 0;
    let anyClink = false;

    for (let b = 0; b < this.activeBuildingCount; b += 1) {
      const g = this.buildings[b];
      if (
        wx + radius < g.minX ||
        wx - radius > g.maxX ||
        wy + radius < g.minY ||
        wy - radius > g.maxY ||
        wz + radius < g.minZ ||
        wz - radius > g.maxZ
      ) {
        continue;
      }
      const res = g.applyRadialDamage(wx, wy, wz, radius, damage, tier);
      totalDestroyed += res.destroyedCount;
      this.openingIn.glassBroken += res.glassDestroyed;
      this.openingIn.woodBroken += res.woodDestroyed;
      this.openingIn.brickBroken += res.brickDestroyed;
      this.openingIn.cellsBroken += res.destroyedCount;
      if (res.clinked) anyClink = true;
      this.run.recordDestruction(
        res.scoreGained,
        res.destroyedCount,
        g.id,
        res.loadBearingDestroyed,
        0,
        g.solidCount,
      );
      if (g.dirtyStructure) {
        this.enqueueSolve(b);
      }
    }

    const propRes = this.props.applyRadialImpact(wx, wy, wz, radius, damage, tier, knockbackMult);
    totalDestroyed += propRes.destroyedCount;
    if (propRes.clinked) anyClink = true;
    this.run.recordDestruction(propRes.scoreGained, propRes.destroyedCount);
    this.score = this.run.score;
    this.autoEquipUnlockedTool();

    if (isExplosion) {
      this.hasBlast = true;
      this.lastBlastX = wx;
      this.lastBlastY = wy;
      this.lastBlastZ = wz;
      this.lastBlastStrength = 1.0;
      this.fire.spawnDustPlume(wx, wy, wz, 14, radius * 1.1);
      this.npcs.onBlastOrCollapse(wx, wy, wz, radius * 1.4, 16.0);
      this.events.push({ type: 'explosion', x: wx, y: wy, z: wz, radius });
    } else if (totalDestroyed > 0 || propRes.knockedCount > 0) {
      this.hasBlast = true;
      this.lastBlastX = wx;
      this.lastBlastY = wy;
      this.lastBlastZ = wz;
      this.lastBlastStrength = 0.45;
      this.npcs.onBlastOrCollapse(wx, wy, wz, radius * 1.2, 10.0);
      this.events.push({
        type: 'hit',
        x: wx,
        y: wy,
        z: wz,
        destroyed: totalDestroyed,
        heavy: damage >= 10 || knockbackMult >= 1.8,
      });
    } else if (anyClink) {
      this.throwables.spawnClinkSpark(wx, wy, wz);
      this.events.push({ type: 'clink', x: wx, y: wy, z: wz });
    }
  }

  private enqueueSolve(buildingIndex: number): void {
    if (buildingIndex < 0 || buildingIndex >= this.activeBuildingCount) return;
    if (this.inSolveQueue[buildingIndex] === 1) return;
    this.inSolveQueue[buildingIndex] = 1;
    this.solveRing[this.solveTail & 31] = buildingIndex;
    this.solveTail += 1;
  }

  private processSolveQueue(): void {
    let spentMs = 0;
    while (this.solveHead < this.solveTail && spentMs < SOLVER.maxSolveMsPerFrame) {
      const bIdx = this.solveRing[this.solveHead & 31];
      this.solveHead += 1;
      this.inSolveQueue[bIdx] = 0;

      const g = this.buildings[bIdx];
      if (!g || g.solidCount === 0) continue;
      const gen = g.pendingGeneration;
      g.pendingGeneration = 0;
      const outcome = this.solver.solveBuilding(g);
      this.lastSolveMs = outcome.solveMs;
      spentMs += outcome.solveMs;

      for (let c = 0; c < SOLVER.maxChunksPerSolve; c += 1) {
        const chunk = this.solver.getChunkResult(c);
        if (chunk.cellCount > 0) {
          this.chunksSpawnedByBuilding[g.id] += 1;
          if (gen > this.maxGenerationByBuilding[g.id]) {
            this.maxGenerationByBuilding[g.id] = gen;
          }
          this.collapse.spawnChunk(
            chunk,
            g.id,
            gen,
            this.hasBlast,
            this.lastBlastX,
            this.lastBlastY,
            this.lastBlastZ,
            this.lastBlastStrength,
          );
        }
      }
      for (let d = 0; d < outcome.dissolvedCount; d += 1) {
        const mat = this.solver.dissolvedMat[d];
        this.collapse.spawnDebrisPiece(
          this.solver.dissolvedX[d],
          this.solver.dissolvedY[d],
          this.solver.dissolvedZ[d],
          ((d % 5) - 2) * 0.9,
          0.5,
          (((d * 3) % 5) - 2) * 0.9,
          0x8fd3e8 + (mat & 3),
        );
      }
    }
    this.hasBlast = false;
  }

  private recountTotals(): void {
    let solid = 0;
    let exposed = 0;
    for (let i = 0; i < this.activeBuildingCount; i += 1) {
      solid += this.buildings[i].solidCount;
      exposed += this.buildings[i].exposedCount;
    }
    this.totalSolidCells = solid;
    this.totalExposedCells = exposed;
    if (!this.sliceMode && this.run.initialCityCells > 0) {
      this.run.destroyedCityCells = Math.max(0, this.run.initialCityCells - solid);
    }
  }
}
