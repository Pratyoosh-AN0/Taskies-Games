import { MERGE_RULES } from '../data/rules';
import { TOWERS, type BranchKey, type TowerId } from '../data/towers';
import type { EnemySim } from './EnemySim';
import type { GameEvents } from './GameEvents';
import type { ProjectileSim } from './ProjectileSim';
import type { ResolvedTowerStats, RunModifiers } from './RunModifiers';
import type { SimBoard } from './SimBoard';

export interface TowerRecord {
  id: number;
  towerId: TowerId;
  level: 1 | 2 | 3;
  branch?: BranchKey;
  mergeRank: 0 | 1 | 2;
  c: number;
  r: number;
  x: number;
  z: number;
  spent: number;
  cooldown: number;
  aimYaw: number;
  shotCount: number;
  version: number;
}

export interface LightningArc {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  ttl: number;
  overload: boolean;
}

export class TowerSim {
  readonly towers: TowerRecord[] = [];
  readonly arcs: LightningArc[] = [];
  private readonly byTile = new Map<string, TowerRecord>();
  private readonly byId = new Map<number, TowerRecord>();
  private nextId = 1;
  private board: SimBoard;
  private readonly chainScratch: number[] = [];

  constructor(board: SimBoard) {
    this.board = board;
  }

  setBoard(board: SimBoard): void {
    this.board = board;
    this.reset();
  }

  get count(): number {
    return this.towers.length;
  }

  isOccupied(c: number, r: number): boolean {
    return this.byTile.has(`${c},${r}`);
  }

  getAt(c: number, r: number): TowerRecord | null {
    return this.byTile.get(`${c},${r}`) ?? null;
  }

  getById(id: number): TowerRecord | null {
    return this.byId.get(id) ?? null;
  }

  place(towerId: TowerId, c: number, r: number, costPaid: number): TowerRecord | null {
    if (!this.board.isBuildable(c, r) || this.isOccupied(c, r)) return null;
    const center = this.board.tileCenter(c, r);
    const rec: TowerRecord = {
      id: this.nextId++,
      towerId,
      level: 1,
      mergeRank: 0,
      c,
      r,
      x: center.x,
      z: center.z,
      spent: costPaid,
      cooldown: 0,
      aimYaw: 0,
      shotCount: 0,
      version: 1,
    };
    this.towers.push(rec);
    this.byTile.set(`${c},${r}`, rec);
    this.byId.set(rec.id, rec);
    return rec;
  }

  upgradeToLevel2(id: number, costPaid: number): TowerRecord | null {
    const rec = this.byId.get(id);
    if (!rec || rec.level !== 1) return null;
    rec.level = 2;
    rec.spent += costPaid;
    rec.version += 1;
    return rec;
  }

  chooseBranch(id: number, branch: BranchKey, costPaid: number): TowerRecord | null {
    const rec = this.byId.get(id);
    if (!rec || rec.level !== 2) return null;
    rec.level = 3;
    rec.branch = branch;
    rec.spent += costPaid;
    rec.version += 1;
    return rec;
  }

  canMerge(targetId: number, partnerId: number): boolean {
    if (targetId === partnerId) return false;
    const target = this.byId.get(targetId);
    const partner = this.byId.get(partnerId);
    if (!target || !partner) return false;
    if (
      target.towerId !== partner.towerId ||
      target.level !== partner.level ||
      target.branch !== partner.branch ||
      target.mergeRank !== partner.mergeRank
    ) {
      return false;
    }
    return target.level === 1 || target.mergeRank < MERGE_RULES.maxMergeRank;
  }

  findMergePartners(targetId: number): TowerRecord[] {
    const out: TowerRecord[] = [];
    for (let i = 0; i < this.towers.length; i += 1) {
      const p = this.towers[i];
      if (this.canMerge(targetId, p.id)) {
        out.push(p);
      }
    }
    return out;
  }

  merge(
    targetId: number,
    partnerId: number,
  ): { target: TowerRecord; fromX: number; fromZ: number } | null {
    if (!this.canMerge(targetId, partnerId)) return null;
    const target = this.byId.get(targetId);
    const partner = this.byId.get(partnerId);
    if (!target || !partner) return null;

    const fromX = partner.x;
    const fromZ = partner.z;
    const partnerSpent = partner.spent;
    this.remove(partnerId);

    target.spent += partnerSpent;
    if (target.level === 1) {
      target.level = 2;
    } else {
      target.mergeRank = Math.min(MERGE_RULES.maxMergeRank, target.mergeRank + 1) as 0 | 1 | 2;
    }
    target.version += 1;
    return { target, fromX, fromZ };
  }

  remove(id: number): TowerRecord | null {
    const idx = this.towers.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    const [rec] = this.towers.splice(idx, 1);
    this.byTile.delete(`${rec.c},${rec.r}`);
    this.byId.delete(rec.id);
    return rec;
  }

  upgradeCost(id: number): number | null {
    const rec = this.byId.get(id);
    if (!rec || rec.level !== 1) return null;
    const cfg = TOWERS[rec.towerId];
    return Math.round(cfg.cost * cfg.upgrades.level2.costMult);
  }

  branchCost(id: number, branch: BranchKey): number | null {
    const rec = this.byId.get(id);
    if (!rec || rec.level !== 2) return null;
    const cfg = TOWERS[rec.towerId];
    return Math.round(cfg.cost * cfg.upgrades.branches[branch].costMult);
  }

  update(
    dt: number,
    modifiers: RunModifiers,
    enemies: EnemySim,
    projectiles: ProjectileSim,
    events: GameEvents,
    currentWave: number,
    onKill: (bounty: number) => void,
  ): void {
    for (let i = this.arcs.length - 1; i >= 0; i -= 1) {
      this.arcs[i].ttl -= dt;
      if (this.arcs[i].ttl <= 0) {
        this.arcs.splice(i, 1);
      }
    }

    for (let i = 0; i < this.towers.length; i += 1) {
      const tower = this.towers[i];
      tower.cooldown = Math.max(0, tower.cooldown - dt);

      const stats = modifiers.resolveTowerStatsReadonly(
        tower.towerId,
        tower.level,
        tower.branch,
        tower.mergeRank,
      );
      if (stats.attackKind === 'chain') {
        if (tower.cooldown > 0) continue;
        const chainCount = enemies.planBestChain(
          tower.x,
          tower.z,
          stats.range,
          stats.targets.ground,
          stats.targets.air,
          stats.chainTargets,
          stats.jumpRadius,
          stats.damage,
          stats.chainFalloff,
          this.chainScratch,
        );
        if (chainCount === 0) continue;
        const primary = enemies.getRecord(this.chainScratch[0]);
        if (!primary) continue;

        tower.aimYaw = Math.atan2(primary.x - tower.x, primary.z - tower.z);
        tower.cooldown = 1 / stats.rate;
        tower.shotCount += 1;
        const isOverload = Boolean(
          stats.overload && tower.shotCount % stats.overload.everyNth === 0,
        );
        events.emit('towerFire', {
          id: tower.id,
          towerId: tower.towerId,
          x: tower.x,
          z: tower.z,
          isBallistic: false,
          isOverload,
        });
        this.fireChain(tower, stats, this.chainScratch, enemies, events, currentWave, onKill);
        continue;
      }

      const targetUid = enemies.firstInRange(
        tower.x,
        tower.z,
        stats.range,
        stats.targets.ground,
        stats.targets.air,
      );
      if (targetUid === null) continue;

      const primary = enemies.getRecord(targetUid);
      if (!primary) continue;

      tower.aimYaw = Math.atan2(primary.x - tower.x, primary.z - tower.z);

      if (tower.cooldown > 0) continue;
      tower.cooldown = 1 / stats.rate;
      tower.shotCount += 1;

      events.emit('towerFire', {
        id: tower.id,
        towerId: tower.towerId,
        x: tower.x,
        z: tower.z,
        isBallistic: stats.attackKind === 'ballistic',
        isOverload: false,
      });
      this.fireProjectile(tower, stats, primary.uid, primary.x, primary.y, primary.z, projectiles);
    }
  }

  private fireProjectile(
    tower: TowerRecord,
    stats: ResolvedTowerStats,
    targetUid: number,
    tx: number,
    ty: number,
    tz: number,
    projectiles: ProjectileSim,
  ): void {
    const isBallistic = stats.attackKind === 'ballistic';
    projectiles.spawn({
      kind: isBallistic ? 'ballistic' : 'homing',
      startX: tower.x,
      startY: 0.56,
      startZ: tower.z,
      targetUid: isBallistic ? null : targetUid,
      targetX: tx,
      targetY: isBallistic ? 0.12 : ty + 0.15,
      targetZ: tz,
      speed: stats.projectileSpeed,
      flightTime: stats.flightTime,
      impact: {
        towerId: tower.towerId,
        damage: stats.damage,
        splashRadius: stats.splashRadius,
        hitsAir: stats.targets.air,
        slow: stats.slow,
        deepFreeze: stats.deepFreeze,
        brittle: stats.brittle,
        napalm: stats.napalm,
      },
    });
  }

  private fireChain(
    tower: TowerRecord,
    stats: ResolvedTowerStats,
    chainUids: readonly number[],
    enemies: EnemySim,
    events: GameEvents,
    currentWave: number,
    onKill: (bounty: number) => void,
  ): void {
    const overloadSpec = stats.overload;
    const isOverloadShot = Boolean(overloadSpec && tower.shotCount % overloadSpec.everyNth === 0);

    let prevX = tower.x;
    let prevY = 0.72;
    let prevZ = tower.z;
    let dmg = stats.damage;

    for (let step = 0; step < chainUids.length; step += 1) {
      const currUid = chainUids[step];
      const target = enemies.getRecord(currUid);
      if (!target) {
        dmg *= stats.chainFalloff;
        continue;
      }

      const currX = target.x;
      const currY = target.y + 0.2;
      const currZ = target.z;
      const isBoss = target.isBoss;

      this.arcs.push({
        x1: prevX,
        y1: prevY,
        z1: prevZ,
        x2: currX,
        y2: currY,
        z2: currZ,
        ttl: 0.18,
        overload: isOverloadShot,
      });

      enemies.damage(currUid, dmg, events, currentWave, onKill);
      if (isOverloadShot && overloadSpec && enemies.getRecord(currUid)) {
        enemies.applyStun(
          currUid,
          isBoss ? overloadSpec.bossStunDuration : overloadSpec.stunDuration,
        );
      }

      prevX = currX;
      prevY = currY;
      prevZ = currZ;
      dmg *= stats.chainFalloff;
    }
  }

  reset(): void {
    this.towers.length = 0;
    this.arcs.length = 0;
    this.byTile.clear();
    this.byId.clear();
    this.nextId = 1;
  }
}
