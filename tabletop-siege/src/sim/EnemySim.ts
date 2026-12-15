import { BOSS_IDS, ENEMIES, ENEMY_IDS, type EnemyId, type MovementKind } from '../data/enemies';
import type { GameEvents } from './GameEvents';
import type { ResolvedEnemyStats, RunModifiers } from './RunModifiers';
import type { PathSample, SimBoard } from './SimBoard';

export interface EnemyRecord {
  readonly allIndex: number;
  uid: number;
  slot: number;
  type: EnemyId;
  active: boolean;
  hp: number;
  maxHp: number;
  dist: number;
  progress: number;
  speed: number;
  bounty: number;
  lifeCost: number;
  isBoss: boolean;
  movement: MovementKind;
  flyHeight: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  lateral: number;
  slowTimer: number;
  slowStrength: number;
  brittleTimer: number;
  stunTimer: number;
  burnTimer: number;
  burnDps: number;
  bossHopCooldown: number;
  bossHopRemaining: number;
  bossPhase1Triggered: boolean;
  bossPhase2Triggered: boolean;
}

export class EnemySim {
  readonly pools: Record<EnemyId, EnemyRecord[]>;
  private readonly allRecords: EnemyRecord[] = [];
  private readonly byUid = new Map<number, EnemyRecord>();
  private nextUid = 1;
  private _activeCount = 0;
  private board: SimBoard;
  private readonly sample: PathSample = { x: 0, z: 0, dirX: 1, dirZ: 0 };
  private readonly chainVisitStamp: Int32Array;
  private chainStampGen = 0;
  private readonly chainCandidates: EnemyRecord[] = [];
  private readonly scratchChainUids: number[] = [];
  private readonly bestChainUids: number[] = [];
  private readonly radiusScratch: number[] = [];

  constructor(board: SimBoard) {
    this.board = board;
    const pools = {} as Record<EnemyId, EnemyRecord[]>;
    for (const type of ENEMY_IDS) {
      const cap = ENEMIES[type].poolSize;
      const arr: EnemyRecord[] = [];
      for (let i = 0; i < cap; i += 1) {
        const rec: EnemyRecord = {
          allIndex: this.allRecords.length,
          uid: 0,
          slot: i,
          type,
          active: false,
          hp: 0,
          maxHp: 0,
          dist: 0,
          progress: 0,
          speed: 0,
          bounty: 0,
          lifeCost: 1,
          isBoss: false,
          movement: ENEMIES[type].movement,
          flyHeight: ENEMIES[type].flyHeight,
          x: 0,
          y: 0,
          z: 0,
          yaw: 0,
          lateral: 0,
          slowTimer: 0,
          slowStrength: 0,
          brittleTimer: 0,
          stunTimer: 0,
          burnTimer: 0,
          burnDps: 0,
          bossHopCooldown: 4.5,
          bossHopRemaining: 0,
          bossPhase1Triggered: false,
          bossPhase2Triggered: false,
        };
        arr.push(rec);
        this.allRecords.push(rec);
      }
      pools[type] = arr;
    }
    this.pools = pools;
    this.chainVisitStamp = new Int32Array(this.allRecords.length);
  }

  get activeCount(): number {
    return this._activeCount;
  }

  setBoard(board: SimBoard): void {
    this.board = board;
    this.reset();
  }

  spawn(stats: ResolvedEnemyStats): number | null {
    return this.spawnAt(stats, 0);
  }

  spawnAt(stats: ResolvedEnemyStats, dist: number): number | null {
    const pool = this.pools[stats.id];
    let rec: EnemyRecord | null = null;
    for (let i = 0; i < pool.length; i += 1) {
      if (!pool[i].active) {
        rec = pool[i];
        break;
      }
    }
    if (!rec) return null;

    const totalLen =
      stats.movement === 'air' ? this.board.airLength : this.board.totalPathLength;
    const clampedDist = Math.max(0, Math.min(Math.max(0, totalLen - 0.1), dist));

    const uid = this.nextUid++;
    rec.uid = uid;
    rec.active = true;
    rec.hp = stats.hp;
    rec.maxHp = stats.hp;
    rec.dist = clampedDist;
    rec.progress = totalLen > 0 ? Math.min(1, clampedDist / totalLen) : 0;
    rec.speed = stats.speed;
    rec.bounty = stats.bounty;
    rec.lifeCost = stats.lifeCost;
    rec.isBoss = stats.isBoss;
    rec.movement = stats.movement;
    rec.flyHeight = stats.flyHeight;
    rec.slowTimer = 0;
    rec.slowStrength = 0;
    rec.brittleTimer = 0;
    rec.stunTimer = 0;
    rec.burnTimer = 0;
    rec.burnDps = 0;
    rec.bossHopCooldown = 4.5;
    rec.bossHopRemaining = 0;
    rec.bossPhase1Triggered = false;
    rec.bossPhase2Triggered = false;
    rec.lateral = stats.isBoss ? 0 : ((((uid * 2654435761) >>> 0) % 7) - 3) * 0.04;

    this.updatePose(rec);
    this.byUid.set(uid, rec);
    this._activeCount += 1;
    return uid;
  }

  update(dt: number, onLeak: (rec: EnemyRecord) => void, events?: GameEvents): void {
    if (this._activeCount === 0) return;

    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (!rec.active) continue;

      if (rec.slowTimer > 0) {
        rec.slowTimer = Math.max(0, rec.slowTimer - dt);
        if (rec.slowTimer === 0) rec.slowStrength = 0;
      }
      if (rec.brittleTimer > 0) {
        rec.brittleTimer = Math.max(0, rec.brittleTimer - dt);
      }
      if (rec.stunTimer > 0) {
        rec.stunTimer = Math.max(0, rec.stunTimer - dt);
      }

      let hopMult = 1;
      if (rec.type === 'boss' && dt > 0 && rec.stunTimer <= 0) {
        if (rec.bossHopRemaining > 0) {
          rec.bossHopRemaining = Math.max(0, rec.bossHopRemaining - dt);
          hopMult = 1.5;
        } else {
          rec.bossHopCooldown -= dt;
          if (rec.bossHopCooldown <= 0) {
            rec.bossHopRemaining = 0.9;
            rec.bossHopCooldown = 4.5;
            hopMult = 1.5;
            events?.emit('bossAbility', {
              bossId: rec.type,
              kind: 'hop',
              x: rec.x,
              y: rec.y,
              z: rec.z,
            });
          }
        }
      }

      const speedFactor =
        rec.stunTimer > 0
          ? 0
          : Math.max(0.1, (1 - (rec.slowTimer > 0 ? rec.slowStrength : 0)) * hopMult);

      rec.dist += rec.speed * speedFactor * dt;
      const totalLen =
        rec.movement === 'air' ? this.board.airLength : this.board.totalPathLength;
      rec.progress = totalLen > 0 ? Math.min(1, rec.dist / totalLen) : 1;

      if (rec.dist >= totalLen) {
        this.updatePose(rec);
        this.freeRecord(rec);
        onLeak(rec);
        continue;
      }

      this.updatePose(rec);
    }
  }

  /**
   * Guardrail 2: track each boss HP threshold independently so high-damage hits
   * crossing multiple thresholds trigger every escort summon, and guard pool caps safely.
   */
  processBossAbilities(modifiers: RunModifiers, currentWave: number, events: GameEvents): void {
    for (const bossType of BOSS_IDS) {
      if (bossType === 'boss') continue;
      const pool = this.pools[bossType];
      for (let i = 0; i < pool.length; i += 1) {
        const rec = pool[i];
        if (!rec.active || rec.maxHp <= 0) continue;
        const frac = rec.hp / rec.maxHp;

        if (bossType === 'boss_blimp') {
          if (!rec.bossPhase1Triggered && frac <= 0.66) {
            rec.bossPhase1Triggered = true;
            this.summonEscorts(rec, 'plane', 2, modifiers, currentWave, events);
          }
          if (!rec.bossPhase2Triggered && frac <= 0.33) {
            rec.bossPhase2Triggered = true;
            this.summonEscorts(rec, 'plane', 2, modifiers, currentWave, events);
          }
        } else if (bossType === 'boss_golem') {
          if (!rec.bossPhase1Triggered && frac <= 0.7) {
            rec.bossPhase1Triggered = true;
            this.summonEscorts(rec, 'mouse', 4, modifiers, currentWave, events);
            this.summonEscorts(rec, 'marble', 6, modifiers, currentWave, events);
          }
          if (!rec.bossPhase2Triggered && frac <= 0.35) {
            rec.bossPhase2Triggered = true;
            this.summonEscorts(rec, 'mouse', 4, modifiers, currentWave, events);
            this.summonEscorts(rec, 'marble', 6, modifiers, currentWave, events);
          }
        }
      }
    }
  }

  private summonEscorts(
    boss: EnemyRecord,
    escortId: EnemyId,
    count: number,
    modifiers: RunModifiers,
    currentWave: number,
    events: GameEvents,
  ): void {
    const stats = modifiers.resolveEnemyStats(escortId, currentWave);
    const escortLen =
      stats.movement === 'air' ? this.board.airLength : this.board.totalPathLength;
    const baseDist = boss.progress * escortLen;
    let spawnedAny = false;
    for (let k = 0; k < count; k += 1) {
      const uid = this.spawnAt(stats, Math.max(0, baseDist - k * 0.28));
      if (uid !== null) spawnedAny = true;
    }
    if (spawnedAny) {
      events.emit('bossAbility', {
        bossId: boss.type,
        kind: 'summon',
        x: boss.x,
        y: boss.y,
        z: boss.z,
      });
    }
  }

  getRecord(uid: number): EnemyRecord | null {
    const rec = this.byUid.get(uid);
    if (!rec || !rec.active || rec.uid !== uid) return null;
    return rec;
  }

  isAir(uid: number): boolean {
    const rec = this.getRecord(uid);
    return rec !== null && rec.movement === 'air';
  }

  /** First targeting: highest normalized progress (0..1) along path or air corridor. */
  firstInRange(
    x: number,
    z: number,
    range: number,
    hitsGround: boolean,
    hitsAir: boolean,
  ): number | null {
    const rangeSq = range * range;
    let bestUid: number | null = null;
    let bestProgress = -1;

    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (!rec.active) continue;
      if (rec.movement === 'air' ? !hitsAir : !hitsGround) continue;
      const dx = rec.x - x;
      const dz = rec.z - z;
      if (dx * dx + dz * dz > rangeSq) continue;
      if (rec.progress > bestProgress) {
        bestProgress = rec.progress;
        bestUid = rec.uid;
      }
    }
    return bestUid;
  }

  forEachInRadius(
    x: number,
    z: number,
    radius: number,
    includeAir: boolean,
    callback: (uid: number) => void,
  ): void {
    const rSq = radius * radius;
    this.radiusScratch.length = 0;
    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (!rec.active) continue;
      if (!includeAir && rec.movement === 'air') continue;
      const dx = rec.x - x;
      const dz = rec.z - z;
      if (dx * dx + dz * dz <= rSq) {
        this.radiusScratch.push(rec.uid);
      }
    }
    for (let i = 0; i < this.radiusScratch.length; i += 1) {
      callback(this.radiusScratch[i]);
    }
  }

  /**
   * Zero-allocation chain planner for Tesla-style chain towers.
   * Evaluates each valid in-range primary target and selects the chain that
   * maximizes total effective damage (respecting Brittle), breaking ties by
   * more targets hit and then highest primary progress (First).
   */
  planBestChain(
    x: number,
    z: number,
    range: number,
    hitsGround: boolean,
    hitsAir: boolean,
    maxTargets: number,
    jumpRadius: number,
    baseDamage: number,
    falloff: number,
    outUids: number[],
  ): number {
    outUids.length = 0;
    if (this._activeCount === 0 || maxTargets <= 0) return 0;

    const rangeSq = range * range;
    const jumpRadSq = jumpRadius * jumpRadius;

    this.chainCandidates.length = 0;
    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (!rec.active) continue;
      if (rec.movement === 'air' ? !hitsAir : !hitsGround) continue;
      const dx = rec.x - x;
      const dz = rec.z - z;
      if (dx * dx + dz * dz <= rangeSq) {
        this.chainCandidates.push(rec);
      }
    }
    if (this.chainCandidates.length === 0) return 0;

    let bestEffDmg = -1;
    let bestCount = 0;
    let bestProgress = -1;
    this.bestChainUids.length = 0;

    for (let c = 0; c < this.chainCandidates.length; c += 1) {
      const startRec = this.chainCandidates[c];
      if (this.chainStampGen >= 0x7fffffff) {
        this.chainVisitStamp.fill(0);
        this.chainStampGen = 1;
      } else {
        this.chainStampGen += 1;
      }
      const stamp = this.chainStampGen;

      this.scratchChainUids.length = 0;
      let curr: EnemyRecord | null = startRec;
      let dmg = baseDamage;
      let totalEffDmg = 0;

      for (let step = 0; step < maxTargets && curr !== null; step += 1) {
        this.chainVisitStamp[curr.allIndex] = stamp;
        this.scratchChainUids.push(curr.uid);
        const stepDmg = curr.brittleTimer > 0 ? dmg * 1.25 : dmg;
        totalEffDmg += Math.min(curr.hp, stepDmg);

        if (step + 1 >= maxTargets) break;

        let nextRec: EnemyRecord | null = null;
        let bestDistSq = Infinity;
        const cx = curr.x;
        const cz = curr.z;
        for (let j = 0; j < this.allRecords.length; j += 1) {
          const cand = this.allRecords[j];
          if (!cand.active || this.chainVisitStamp[cand.allIndex] === stamp) continue;
          if (cand.movement === 'air' ? !hitsAir : !hitsGround) continue;
          const dx = cand.x - cx;
          const dz = cand.z - cz;
          const dSq = dx * dx + dz * dz;
          if (dSq <= jumpRadSq && dSq < bestDistSq) {
            bestDistSq = dSq;
            nextRec = cand;
          }
        }
        curr = nextRec;
        dmg *= falloff;
      }

      const count = this.scratchChainUids.length;
      const better =
        totalEffDmg > bestEffDmg + 1e-6 ||
        (Math.abs(totalEffDmg - bestEffDmg) <= 1e-6 &&
          (count > bestCount || (count === bestCount && startRec.progress > bestProgress)));

      if (better) {
        bestEffDmg = totalEffDmg;
        bestCount = count;
        bestProgress = startRec.progress;
        this.bestChainUids.length = count;
        for (let k = 0; k < count; k += 1) {
          this.bestChainUids[k] = this.scratchChainUids[k];
        }
      }
    }

    const finalCount = this.bestChainUids.length;
    for (let k = 0; k < finalCount; k += 1) {
      outUids.push(this.bestChainUids[k]);
    }
    return finalCount;
  }

  nearestUnhit(
    x: number,
    z: number,
    radius: number,
    exclude: Set<number>,
    includeAir: boolean,
  ): number | null {
    const rSq = radius * radius;
    let bestUid: number | null = null;
    let bestDistSq = Infinity;

    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (!rec.active || exclude.has(rec.uid)) continue;
      if (!includeAir && rec.movement === 'air') continue;
      const dx = rec.x - x;
      const dz = rec.z - z;
      const dSq = dx * dx + dz * dz;
      if (dSq <= rSq && dSq < bestDistSq) {
        bestDistSq = dSq;
        bestUid = rec.uid;
      }
    }
    return bestUid;
  }

  /** Guardrail G1: stronger slow replaces; equal refreshes max timer; weaker ignored. */
  applySlow(uid: number, strength: number, duration: number): void {
    const rec = this.getRecord(uid);
    if (!rec) return;
    if (rec.slowTimer <= 0 || strength > rec.slowStrength) {
      rec.slowStrength = strength;
      rec.slowTimer = duration;
    } else if (strength === rec.slowStrength) {
      rec.slowTimer = Math.max(rec.slowTimer, duration);
    }
  }

  applyBrittle(uid: number, duration: number): void {
    const rec = this.getRecord(uid);
    if (!rec) return;
    rec.brittleTimer = Math.max(rec.brittleTimer, duration);
  }

  applyStun(uid: number, duration: number): void {
    const rec = this.getRecord(uid);
    if (!rec) return;
    rec.stunTimer = Math.max(rec.stunTimer, duration);
  }

  /** Ground-only burn DoT: stronger DPS replaces; equal DPS refreshes max duration; weaker ignored. */
  applyBurn(uid: number, dps: number, duration: number): void {
    const rec = this.getRecord(uid);
    if (!rec || rec.movement === 'air') return;
    if (rec.burnTimer <= 0 || dps > rec.burnDps) {
      rec.burnDps = dps;
      rec.burnTimer = duration;
    } else if (dps === rec.burnDps) {
      rec.burnTimer = Math.max(rec.burnTimer, duration);
    }
  }

  updateBurn(
    dt: number,
    events: GameEvents,
    currentWave: number,
    onKill: (bounty: number) => void,
  ): void {
    if (this._activeCount === 0 || dt <= 0) return;

    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (!rec.active || rec.burnTimer <= 0 || rec.burnDps <= 0) continue;

      const tickDt = Math.min(dt, rec.burnTimer);
      const dps = rec.burnDps;
      rec.burnTimer = Math.max(0, rec.burnTimer - dt);
      if (rec.burnTimer === 0) rec.burnDps = 0;

      this.damage(rec.uid, dps * tickDt, events, currentWave, onKill);
    }
  }

  damage(
    uid: number,
    rawAmount: number,
    events: GameEvents,
    currentWave: number,
    onKill: (bounty: number) => void,
  ): number {
    const rec = this.getRecord(uid);
    if (!rec) return 0;

    const dmg = rec.brittleTimer > 0 ? rawAmount * 1.25 : rawAmount;
    rec.hp -= dmg;
    events.emit('enemyHit', {
      uid: rec.uid,
      enemyId: rec.type,
      damage: dmg,
      x: rec.x,
      y: rec.y,
      z: rec.z,
    });

    if (rec.hp <= 0) {
      const bounty = rec.bounty;
      const isBoss = rec.isBoss;
      const enemyId = rec.type;
      const deadUid = rec.uid;
      const { x, y, z } = rec;
      this.freeRecord(rec);
      events.emit('enemyKill', {
        uid: deadUid,
        enemyId,
        bounty,
        x,
        y,
        z,
        isBoss,
      });
      if (isBoss) {
        events.emit('bossKill', { wave: currentWave });
      }
      onKill(bounty);
    }

    return dmg;
  }

  activeBoss(): {
    active: boolean;
    bossId: EnemyId | null;
    bossName: string;
    bossTrait: string;
    hp: number;
    maxHp: number;
  } {
    for (const bossId of BOSS_IDS) {
      const bosses = this.pools[bossId];
      for (let i = 0; i < bosses.length; i += 1) {
        if (bosses[i].active) {
          const cfg = ENEMIES[bossId];
          return {
            active: true,
            bossId,
            bossName: cfg.name,
            bossTrait: cfg.bossTrait ?? 'Boss',
            hp: Math.max(0, bosses[i].hp),
            maxHp: bosses[i].maxHp,
          };
        }
      }
    }
    return { active: false, bossId: null, bossName: '', bossTrait: '', hp: 0, maxHp: 1 };
  }

  forEachActive(cb: (rec: EnemyRecord) => void): void {
    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      if (rec.active) cb(rec);
    }
  }

  reset(): void {
    this.byUid.clear();
    this._activeCount = 0;
    for (let i = 0; i < this.allRecords.length; i += 1) {
      const rec = this.allRecords[i];
      rec.active = false;
      rec.uid = 0;
      rec.slowTimer = 0;
      rec.slowStrength = 0;
      rec.brittleTimer = 0;
      rec.stunTimer = 0;
      rec.burnTimer = 0;
      rec.burnDps = 0;
      rec.bossHopCooldown = 4.5;
      rec.bossHopRemaining = 0;
      rec.bossPhase1Triggered = false;
      rec.bossPhase2Triggered = false;
    }
  }

  private freeRecord(rec: EnemyRecord): void {
    rec.active = false;
    rec.burnTimer = 0;
    rec.burnDps = 0;
    this.byUid.delete(rec.uid);
    this._activeCount = Math.max(0, this._activeCount - 1);
  }

  private updatePose(rec: EnemyRecord): void {
    if (rec.movement === 'air') {
      this.board.sampleAir(rec.dist, this.sample);
      rec.y = 0.1 + rec.flyHeight;
    } else {
      this.board.samplePath(rec.dist, this.sample);
      rec.y = 0.1;
    }
    const perpX = -this.sample.dirZ;
    const perpZ = this.sample.dirX;
    rec.x = this.sample.x + perpX * rec.lateral;
    rec.z = this.sample.z + perpZ * rec.lateral;
    rec.yaw = Math.atan2(this.sample.dirX, this.sample.dirZ);
  }
}
