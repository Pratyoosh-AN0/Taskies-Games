import { BONUSES, COMBO, RUN, STARS, TIME_EXT } from '../data/run';
import { PHASE4_TOOLS, ToolId, getNextToolSpec, getUnlockedTools } from '../data/tools';

export type CueKind = 'time' | 'bonus' | 'unlock';

export interface CueBanner {
  id: number;
  text: string;
  kind: CueKind;
  ttlSec: number;
}

export interface RunSummary {
  score: number;
  meterScore: number;
  demolitionPct: number;
  stars: number;
  nextStarPctRemaining: number;
  buildingsToppled: number;
  surgicalCount: number;
  dominoCount: number;
  maxCombo: number;
  elapsedSec: number;
}

export class RunSim {
  timeLeftSec: number = RUN.initialTimeSec;
  elapsedSec = 0;
  score = 0;
  meterScore = 0;
  comboMult: number = COMBO.minMult;
  maxCombo: number = COMBO.minMult;
  comboIdleTimer = 0;
  comboCoalesceTimer = 0;
  hasComboHit = false;
  ended = false;
  paused = false;
  sliceMode = false;

  initialCityCells = 0;
  destroyedCityCells = 0;
  buildingsToppled = 0;
  surgicalCount = 0;
  dominoCount = 0;

  readonly unlockedTools = new Set<ToolId>(['fists']);
  readonly newlyUnlockedQueue: ToolId[] = [];
  readonly banners: CueBanner[] = [];
  private nextBannerId = 1;

  private readonly collapsedBuildings = new Set<number>();
  private readonly toppledBuildings = new Set<number>();
  private readonly surgicalBuildings = new Set<number>();
  private readonly directLbBroken = new Map<number, number>();
  private readonly initialBuildingCells = new Map<number, number>();
  private readonly initialBuildingHeight = new Map<number, number>();

  reset(initialCityCells: number, sliceMode: boolean = false): void {
    this.timeLeftSec = RUN.initialTimeSec;
    this.elapsedSec = 0;
    this.score = 0;
    this.meterScore = 0;
    this.comboMult = COMBO.minMult;
    this.maxCombo = COMBO.minMult;
    this.comboIdleTimer = 0;
    this.comboCoalesceTimer = 0;
    this.hasComboHit = false;
    this.ended = false;
    this.paused = false;
    this.sliceMode = sliceMode;

    this.initialCityCells = Math.max(1, initialCityCells);
    this.destroyedCityCells = 0;
    this.buildingsToppled = 0;
    this.surgicalCount = 0;
    this.dominoCount = 0;

    this.unlockedTools.clear();
    if (sliceMode) {
      for (const t of PHASE4_TOOLS) this.unlockedTools.add(t.id);
    } else {
      this.unlockedTools.add('fists');
    }
    this.newlyUnlockedQueue.length = 0;
    this.banners.length = 0;

    this.collapsedBuildings.clear();
    this.toppledBuildings.clear();
    this.surgicalBuildings.clear();
    this.directLbBroken.clear();
    this.initialBuildingCells.clear();
    this.initialBuildingHeight.clear();
  }

  registerBuilding(buildingId: number, initialCells: number, height: number): void {
    this.initialBuildingCells.set(buildingId, Math.max(1, initialCells));
    this.initialBuildingHeight.set(buildingId, height);
    this.directLbBroken.set(buildingId, 0);
  }

  step(dt: number): void {
    // Decay banner TTLs even when active
    for (let i = this.banners.length - 1; i >= 0; i -= 1) {
      this.banners[i].ttlSec -= dt;
      if (this.banners[i].ttlSec <= 0) {
        this.banners.splice(i, 1);
      }
    }

    if (this.paused || this.ended || this.sliceMode) return;

    this.elapsedSec += dt;
    this.timeLeftSec = Math.max(0, this.timeLeftSec - dt);
    if (this.timeLeftSec <= 0) {
      this.ended = true;
      return;
    }

    if (this.comboCoalesceTimer > 0) {
      this.comboCoalesceTimer = Math.max(0, this.comboCoalesceTimer - dt);
    }

    if (this.hasComboHit) {
      this.comboIdleTimer += dt;
      if (this.comboIdleTimer > COMBO.holdWindowSec) {
        this.comboMult = COMBO.minMult;
        this.hasComboHit = false;
        this.comboIdleTimer = 0;
      }
    }
  }

  recordDestruction(
    rawValue: number,
    cellsDestroyed: number,
    buildingId: number = -1,
    directLbCells: number = 0,
    impactGeneration: number = 0,
    remainingBuildingCells: number = -1,
  ): void {
    if (this.ended || rawValue <= 0) return;

    this.destroyedCityCells += Math.max(0, cellsDestroyed);

    if (buildingId >= 0 && directLbCells > 0) {
      this.directLbBroken.set(buildingId, (this.directLbBroken.get(buildingId) ?? 0) + directLbCells);
    }

    // Combo update (coalesced so one blast cannot spike to 5.0x)
    if (!this.hasComboHit) {
      this.hasComboHit = true;
      this.comboMult = COMBO.minMult;
      this.comboIdleTimer = 0;
      this.comboCoalesceTimer = COMBO.coalesceSec;
    } else if (this.comboCoalesceTimer <= 0) {
      if (this.comboIdleTimer <= COMBO.incrementWindowSec) {
        this.comboMult = Math.min(
          COMBO.maxMult,
          Math.round((this.comboMult + COMBO.stepMult) * 10) / 10,
        );
        if (this.comboMult > this.maxCombo) this.maxCombo = this.comboMult;
      }
      this.comboIdleTimer = 0;
      this.comboCoalesceTimer = COMBO.coalesceSec;
    } else {
      // Within coalesce window: just refresh idle timer
      this.comboIdleTimer = 0;
    }

    // Meter uses UNMULTIPLIED raw destruction value
    this.meterScore += rawValue;

    // Score uses combo multiplier (and Domino 3x multiplier for secondary generations)
    const dominoMult = impactGeneration >= 1 ? BONUSES.dominoBonusMult : 1;
    this.score += Math.round(rawValue * this.comboMult * dominoMult);

    if (impactGeneration >= 1 && cellsDestroyed >= 6) {
      this.dominoCount += 1;
      this.pushBanner('DOMINO! x3', 'bonus', 1.6);
    }

    // Check tool unlocks
    if (!this.sliceMode) {
      const unlocked = getUnlockedTools(this.meterScore);
      for (const spec of unlocked) {
        if (!this.unlockedTools.has(spec.id)) {
          this.unlockedTools.add(spec.id);
          this.newlyUnlockedQueue.push(spec.id);
          this.pushBanner(`${spec.name.toUpperCase()} UNLOCKED!`, 'unlock', 2.0);
        }
      }
    }

    // Check building 60% collapse (+4s)
    if (buildingId >= 0 && remainingBuildingCells >= 0 && !this.collapsedBuildings.has(buildingId)) {
      const initCells = this.initialBuildingCells.get(buildingId) ?? 0;
      if (initCells > 0 && remainingBuildingCells <= initCells * 0.4) {
        this.collapsedBuildings.add(buildingId);
        this.addTime(TIME_EXT.buildingCollapseSec, `+${TIME_EXT.buildingCollapseSec}s COLLAPSE`);
        this.checkSurgical(buildingId);
      }
    }
  }

  recordChunkCollapse(buildingId: number, cellCount: number): void {
    if (this.ended || buildingId < 0) return;

    if (cellCount >= TIME_EXT.towerToppleMinCells && !this.toppledBuildings.has(buildingId)) {
      this.toppledBuildings.add(buildingId);
      this.buildingsToppled += 1;
      this.addTime(TIME_EXT.towerToppleSec, `+${TIME_EXT.towerToppleSec}s TOPPLED!`);
      this.checkSurgical(buildingId);
    }
  }

  private checkSurgical(buildingId: number): void {
    if (this.surgicalBuildings.has(buildingId)) return;
    const h = this.initialBuildingHeight.get(buildingId) ?? 0;
    if (h < 12) return; // Surgical applies to towers/mid-rises, not tiny 1-story shops
    const directLb = this.directLbBroken.get(buildingId) ?? 0;
    if (directLb > 0 && directLb <= BONUSES.surgicalMaxLbCells) {
      this.surgicalBuildings.add(buildingId);
      this.surgicalCount += 1;
      this.score += BONUSES.surgicalBonus;
      this.pushBanner(`SURGICAL! +${BONUSES.surgicalBonus}`, 'bonus', 1.8);
    }
  }

  private addTime(sec: number, label: string): void {
    if (this.sliceMode || this.ended) return;
    this.timeLeftSec = Math.min(RUN.maxTimeSec, this.timeLeftSec + sec);
    this.pushBanner(label, 'time', 1.5);
  }

  pushBanner(text: string, kind: CueKind, ttlSec: number): void {
    // Avoid spamming identical banner text simultaneously
    for (const b of this.banners) {
      if (b.text === text) {
        b.ttlSec = Math.max(b.ttlSec, ttlSec);
        return;
      }
    }
    this.banners.push({ id: this.nextBannerId++, text, kind, ttlSec });
    if (this.banners.length > 4) {
      this.banners.shift();
    }
  }

  getDemolitionPct(): number {
    if (this.initialCityCells <= 0) return 0;
    return Math.min(100, Math.round((this.destroyedCityCells / this.initialCityCells) * 1000) / 10);
  }

  getStars(): number {
    const pct = this.getDemolitionPct();
    if (pct >= STARS.threeStarPct) return 3;
    if (pct >= STARS.twoStarPct) return 2;
    if (pct >= STARS.oneStarPct) return 1;
    return 0;
  }

  getNextStarPctRemaining(): number {
    const pct = this.getDemolitionPct();
    if (pct >= STARS.threeStarPct) return 0;
    const target =
      pct < STARS.oneStarPct
        ? STARS.oneStarPct
        : pct < STARS.twoStarPct
          ? STARS.twoStarPct
          : STARS.threeStarPct;
    return Math.max(0.1, Math.round((target - pct) * 10) / 10);
  }

  getNextToolInfo(): { name: string; remainingMeter: number; progress: number } | null {
    const next = getNextToolSpec(this.meterScore);
    if (!next) return null;
    const idx = PHASE4_TOOLS.findIndex((t) => t.id === next.id);
    const prevThreshold = idx > 0 ? PHASE4_TOOLS[idx - 1].meterThreshold : 0;
    const span = Math.max(1, next.meterThreshold - prevThreshold);
    const progress = Math.max(0, Math.min(1, (this.meterScore - prevThreshold) / span));
    return {
      name: next.name,
      remainingMeter: Math.max(0, Math.ceil(next.meterThreshold - this.meterScore)),
      progress,
    };
  }

  getSummary(): RunSummary {
    return {
      score: this.score,
      meterScore: this.meterScore,
      demolitionPct: this.getDemolitionPct(),
      stars: this.getStars(),
      nextStarPctRemaining: this.getNextStarPctRemaining(),
      buildingsToppled: this.buildingsToppled,
      surgicalCount: this.surgicalCount,
      dominoCount: this.dominoCount,
      maxCombo: this.maxCombo,
      elapsedSec: Math.round(this.elapsedSec * 10) / 10,
    };
  }
}
