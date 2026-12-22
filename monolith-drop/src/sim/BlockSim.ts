export type TileKind =
  | 'EMPTY'
  | 'SOLID'
  | 'GOAL'
  | 'FRAGILE'
  | 'SWITCH_SOFT'
  | 'SWITCH_HEAVY'
  | 'BRIDGE';

export type BlockOrientation = 'UPRIGHT' | 'FLAT_X' | 'FLAT_Z';
export type RollDir = '+X' | '-X' | '+Z' | '-Z';
export type SwitchAction = 'TOGGLE' | 'OPEN' | 'CLOSE';
export type FallKind = 'OVERHANG' | 'VOID' | 'FRAGILE_BREAK';

export interface GridCoord {
  x: number;
  z: number;
}

export interface BlockPose {
  x: number;
  z: number;
  orientation: BlockOrientation;
}

export interface LayerDef {
  width: number;
  depth: number;
  grid: TileKind[][];
  spawn: GridCoord;
  goals: GridCoord[];
}

export interface BridgeCellRef {
  layerIndex: number;
  x: number;
  z: number;
}

export interface BridgeGroupDef {
  groupId: number;
  initialOpen: boolean;
  cells: BridgeCellRef[];
}

export interface SwitchDef {
  layerIndex: number;
  x: number;
  z: number;
  heavy: boolean;
  targetGroupIds: number[];
  action: SwitchAction;
}

export interface StageDef {
  id: number;
  name: string;
  par: number;
  layers: LayerDef[];
  bridgeGroups?: BridgeGroupDef[];
  switches?: SwitchDef[];
}

export type SimPhase = 'IDLE' | 'ROLLING' | 'FALLING' | 'DROPPING' | 'CLEARED';

export type SimEvent =
  | {
      type: 'rollStart';
      fromPose: BlockPose;
      toPose: BlockPose;
      dir: RollDir;
      layerIndex: number;
    }
  | {
      type: 'land';
      pose: BlockPose;
      cells: GridCoord[];
      layerIndex: number;
    }
  | {
      type: 'bridgeToggle';
      groupIds: number[];
      crossLayerGroups: number[];
      bridgeMask: number;
    }
  | {
      type: 'fall';
      fromPose: BlockPose;
      toPose: BlockPose;
      dir: RollDir;
      layerIndex: number;
      kind: FallKind;
    }
  | {
      type: 'respawn';
      pose: BlockPose;
      layerIndex: number;
    }
  | {
      type: 'layerDrop';
      fromLayer: number;
      toLayer: number | null;
      x: number;
      z: number;
    }
  | {
      type: 'layerLanded';
      layerIndex: number;
      pose: BlockPose;
    }
  | {
      type: 'stageClear';
      stageId: number;
      moves: number;
      par: number;
      stars: 1 | 2 | 3;
    }
  | {
      type: 'undo';
      layerIndex: number;
      pose: BlockPose;
      bridgeMask: number;
      moves: number;
    }
  | {
      type: 'restart';
      stageId: number;
    };

export interface ActiveRoll {
  fromPose: BlockPose;
  toPose: BlockPose;
  dir: RollDir;
}

export interface UndoSnapshot {
  layerIndex: number;
  layerEntry: GridCoord;
  pose: BlockPose;
  bridgeMask: number;
  moves: number;
}

export const LAYER_SPACING = 8.0;
export const ROLL_DURATION = 0.16;
export const FALL_DURATION = 0.6;
export const DROP_DURATION = 0.55;
export const MAX_BRIDGE_GROUPS = 8;

export function clonePose(pose: BlockPose): BlockPose {
  return { x: pose.x, z: pose.z, orientation: pose.orientation };
}

export function getOccupiedCells(pose: BlockPose): GridCoord[] {
  switch (pose.orientation) {
    case 'UPRIGHT':
      return [{ x: pose.x, z: pose.z }];
    case 'FLAT_X':
      return [
        { x: pose.x, z: pose.z },
        { x: pose.x + 1, z: pose.z },
      ];
    case 'FLAT_Z':
      return [
        { x: pose.x, z: pose.z },
        { x: pose.x, z: pose.z + 1 },
      ];
  }
}

export function computeNextPose(pose: BlockPose, dir: RollDir): BlockPose {
  const { x, z, orientation } = pose;
  switch (orientation) {
    case 'UPRIGHT':
      switch (dir) {
        case '+X':
          return { x: x + 1, z, orientation: 'FLAT_X' };
        case '-X':
          return { x: x - 2, z, orientation: 'FLAT_X' };
        case '+Z':
          return { x, z: z + 1, orientation: 'FLAT_Z' };
        case '-Z':
          return { x, z: z - 2, orientation: 'FLAT_Z' };
      }
    case 'FLAT_X':
      switch (dir) {
        case '+X':
          return { x: x + 2, z, orientation: 'UPRIGHT' };
        case '-X':
          return { x: x - 1, z, orientation: 'UPRIGHT' };
        case '+Z':
          return { x, z: z + 1, orientation: 'FLAT_X' };
        case '-Z':
          return { x, z: z - 1, orientation: 'FLAT_X' };
      }
    case 'FLAT_Z':
      switch (dir) {
        case '+X':
          return { x: x + 1, z, orientation: 'FLAT_Z' };
        case '-X':
          return { x: x - 1, z, orientation: 'FLAT_Z' };
        case '+Z':
          return { x, z: z + 2, orientation: 'UPRIGHT' };
        case '-Z':
          return { x, z: z - 1, orientation: 'UPRIGHT' };
      }
  }
}

export function getTile(layer: LayerDef, x: number, z: number): TileKind {
  if (z < 0 || z >= layer.depth || x < 0 || x >= layer.width) {
    return 'EMPTY';
  }
  return layer.grid[z][x];
}

export function getInitialBridgeMask(stage: StageDef): number {
  const groups = stage.bridgeGroups;
  if (!groups || groups.length === 0) return 0;
  if (groups.length > MAX_BRIDGE_GROUPS) {
    throw new Error(`Stage ${stage.id} exceeds max ${MAX_BRIDGE_GROUPS} bridge groups`);
  }
  let mask = 0;
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    if (g.groupId < 0 || g.groupId >= MAX_BRIDGE_GROUPS) {
      throw new Error(`Bridge groupId ${g.groupId} out of range 0..${MAX_BRIDGE_GROUPS - 1}`);
    }
    if (g.initialOpen) {
      mask |= 1 << g.groupId;
    }
  }
  return mask;
}

export function getBridgeGroupAt(
  stage: StageDef,
  layerIndex: number,
  x: number,
  z: number,
): number {
  const groups = stage.bridgeGroups;
  if (!groups) return -1;
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    for (let c = 0; c < g.cells.length; c++) {
      const cell = g.cells[c];
      if (cell.layerIndex === layerIndex && cell.x === x && cell.z === z) {
        return g.groupId;
      }
    }
  }
  return -1;
}

export function isCellSupported(
  stage: StageDef,
  layerIndex: number,
  x: number,
  z: number,
  bridgeMask: number,
): boolean {
  const tile = getTile(stage.layers[layerIndex], x, z);
  if (tile === 'EMPTY') return false;
  if (tile === 'BRIDGE') {
    const groupId = getBridgeGroupAt(stage, layerIndex, x, z);
    return groupId >= 0 && (bridgeMask & (1 << groupId)) !== 0;
  }
  return true;
}

export function validatePoseOnLayer(
  stage: StageDef,
  layerIndex: number,
  pose: BlockPose,
  bridgeMask: number,
): { valid: true } | { valid: false; kind: FallKind } {
  const layer = stage.layers[layerIndex];
  if (pose.orientation === 'UPRIGHT' && getTile(layer, pose.x, pose.z) === 'FRAGILE') {
    return { valid: false, kind: 'FRAGILE_BREAK' };
  }

  const cells = getOccupiedCells(pose);
  let allSupported = true;
  let anySupported = false;

  for (let i = 0; i < cells.length; i++) {
    const supported = isCellSupported(stage, layerIndex, cells[i].x, cells[i].z, bridgeMask);
    if (supported) {
      anySupported = true;
    } else {
      allSupported = false;
    }
  }

  if (!allSupported) {
    return { valid: false, kind: anySupported ? 'OVERHANG' : 'VOID' };
  }

  return { valid: true };
}

export function isPoseSupported(
  layer: LayerDef,
  pose: BlockPose,
): boolean {
  const cells = getOccupiedCells(pose);
  for (let i = 0; i < cells.length; i++) {
    const tile = getTile(layer, cells[i].x, cells[i].z);
    if (tile === 'EMPTY' || tile === 'BRIDGE') {
      return false;
    }
  }
  if (pose.orientation === 'UPRIGHT' && getTile(layer, pose.x, pose.z) === 'FRAGILE') {
    return false;
  }
  return true;
}

export function applySwitchesOnLanding(
  stage: StageDef,
  layerIndex: number,
  pose: BlockPose,
  bridgeMask: number,
): { nextMask: number; toggledGroups: number[]; crossLayerGroups: number[] } {
  const switches = stage.switches;
  if (!switches || switches.length === 0) {
    return { nextMask: bridgeMask, toggledGroups: [], crossLayerGroups: [] };
  }

  let nextMask = bridgeMask;
  const cells = getOccupiedCells(pose);

  for (let c = 0; c < cells.length; c++) {
    const cell = cells[c];
    for (let s = 0; s < switches.length; s++) {
      const sw = switches[s];
      if (sw.layerIndex !== layerIndex || sw.x !== cell.x || sw.z !== cell.z) {
        continue;
      }
      if (sw.heavy && pose.orientation !== 'UPRIGHT') {
        continue;
      }
      for (let t = 0; t < sw.targetGroupIds.length; t++) {
        const bit = 1 << sw.targetGroupIds[t];
        if (sw.action === 'TOGGLE') {
          nextMask ^= bit;
        } else if (sw.action === 'OPEN') {
          nextMask |= bit;
        } else {
          nextMask &= ~bit;
        }
      }
    }
  }

  if (nextMask === bridgeMask) {
    return { nextMask, toggledGroups: [], crossLayerGroups: [] };
  }

  const diff = nextMask ^ bridgeMask;
  const toggledGroups: number[] = [];
  const crossLayerGroups: number[] = [];
  const groups = stage.bridgeGroups ?? [];

  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    if ((diff & (1 << g.groupId)) === 0) continue;
    toggledGroups.push(g.groupId);
    if (g.cells.some((cell) => cell.layerIndex !== layerIndex)) {
      crossLayerGroups.push(g.groupId);
    }
  }

  return { nextMask, toggledGroups, crossLayerGroups };
}

export function isGoalTriggered(layer: LayerDef, pose: BlockPose): boolean {
  return pose.orientation === 'UPRIGHT' && getTile(layer, pose.x, pose.z) === 'GOAL';
}

export function computeStars(moves: number, par: number): 1 | 2 | 3 {
  if (moves <= par) return 3;
  if (moves <= Math.ceil(par * 1.35)) return 2;
  return 1;
}

export class BlockSim {
  stage: StageDef;
  layerIndex = 0;
  layerEntry: GridCoord;
  pose: BlockPose;
  bridgeMask = 0;
  phase: SimPhase = 'IDLE';
  phaseTimer = 0;
  phaseDuration = 0;
  activeRoll: ActiveRoll | null = null;
  bufferedDir: RollDir | null = null;
  pendingDropCoord: GridCoord | null = null;
  moves = 0;
  stars: 1 | 2 | 3 = 3;
  undoStack: UndoSnapshot[] = [];
  private events: SimEvent[] = [];

  constructor(stage: StageDef) {
    this.stage = stage;
    this.bridgeMask = getInitialBridgeMask(stage);
    const spawn = stage.layers[0].spawn;
    this.layerEntry = { x: spawn.x, z: spawn.z };
    this.pose = { x: spawn.x, z: spawn.z, orientation: 'UPRIGHT' };
  }

  get currentLayer(): LayerDef {
    return this.stage.layers[this.layerIndex];
  }

  getPhaseProgress(): number {
    if (this.phaseDuration <= 0) return 0;
    return Math.min(1, Math.max(0, this.phaseTimer / this.phaseDuration));
  }

  loadStage(stage: StageDef): void {
    this.stage = stage;
    this.restart();
  }

  restart(): void {
    this.layerIndex = 0;
    this.bridgeMask = getInitialBridgeMask(this.stage);
    const spawn = this.stage.layers[0].spawn;
    this.layerEntry = { x: spawn.x, z: spawn.z };
    this.pose = { x: spawn.x, z: spawn.z, orientation: 'UPRIGHT' };
    this.phase = 'IDLE';
    this.phaseTimer = 0;
    this.phaseDuration = 0;
    this.activeRoll = null;
    this.bufferedDir = null;
    this.pendingDropCoord = null;
    this.moves = 0;
    this.stars = 3;
    this.undoStack = [];
    this.events.push({ type: 'restart', stageId: this.stage.id });
  }

  queueMove(dir: RollDir): boolean {
    if (this.phase === 'IDLE') {
      const fromPose = clonePose(this.pose);
      const toPose = computeNextPose(fromPose, dir);
      this.undoStack.push({
        layerIndex: this.layerIndex,
        layerEntry: { x: this.layerEntry.x, z: this.layerEntry.z },
        pose: fromPose,
        bridgeMask: this.bridgeMask,
        moves: this.moves,
      });
      this.moves += 1;
      this.activeRoll = { fromPose, toPose, dir };
      this.phase = 'ROLLING';
      this.phaseTimer = 0;
      this.phaseDuration = ROLL_DURATION;
      this.events.push({
        type: 'rollStart',
        fromPose,
        toPose,
        dir,
        layerIndex: this.layerIndex,
      });
      return true;
    }

    if (this.phase === 'ROLLING') {
      this.bufferedDir = dir;
      return true;
    }

    return false;
  }

  undo(): boolean {
    if (this.undoStack.length === 0 || this.phase === 'CLEARED') {
      return false;
    }
    const snap = this.undoStack.pop()!;
    this.layerIndex = snap.layerIndex;
    this.layerEntry = { x: snap.layerEntry.x, z: snap.layerEntry.z };
    this.pose = clonePose(snap.pose);
    this.bridgeMask = snap.bridgeMask;
    this.moves = snap.moves;
    this.phase = 'IDLE';
    this.phaseTimer = 0;
    this.phaseDuration = 0;
    this.activeRoll = null;
    this.bufferedDir = null;
    this.pendingDropCoord = null;
    this.events.push({
      type: 'undo',
      layerIndex: this.layerIndex,
      pose: clonePose(this.pose),
      bridgeMask: this.bridgeMask,
      moves: this.moves,
    });
    return true;
  }

  step(dt: number): void {
    if (dt <= 0 || this.phase === 'IDLE' || this.phase === 'CLEARED') {
      return;
    }

    this.phaseTimer += dt;
    if (this.phaseTimer < this.phaseDuration) {
      return;
    }

    if (this.phase === 'ROLLING') {
      const roll = this.activeRoll!;
      const layer = this.currentLayer;

      // (a) Validate landed cells against current bridgeMask BEFORE firing switches
      const initialCheck = validatePoseOnLayer(
        this.stage,
        this.layerIndex,
        roll.toPose,
        this.bridgeMask,
      );
      if (!initialCheck.valid) {
        this.phase = 'FALLING';
        this.phaseTimer = 0;
        this.phaseDuration = FALL_DURATION;
        this.bufferedDir = null;
        this.events.push({
          type: 'fall',
          fromPose: clonePose(roll.fromPose),
          toPose: clonePose(roll.toPose),
          dir: roll.dir,
          layerIndex: this.layerIndex,
          kind: initialCheck.kind,
        });
        return;
      }

      // (b) Commit pose and fire switches on landed cells once per completed roll
      this.pose = clonePose(roll.toPose);
      const landedCells = getOccupiedCells(this.pose);
      this.events.push({
        type: 'land',
        pose: clonePose(this.pose),
        cells: landedCells,
        layerIndex: this.layerIndex,
      });

      const switchRes = applySwitchesOnLanding(
        this.stage,
        this.layerIndex,
        this.pose,
        this.bridgeMask,
      );
      if (switchRes.nextMask !== this.bridgeMask) {
        this.bridgeMask = switchRes.nextMask;
        this.events.push({
          type: 'bridgeToggle',
          groupIds: switchRes.toggledGroups,
          crossLayerGroups: switchRes.crossLayerGroups,
          bridgeMask: this.bridgeMask,
        });

        // (c) Re-validate landed cells against nextBridgeMask (self-retracting bridge)
        const postSwitchCheck = validatePoseOnLayer(
          this.stage,
          this.layerIndex,
          this.pose,
          this.bridgeMask,
        );
        if (!postSwitchCheck.valid) {
          this.phase = 'FALLING';
          this.phaseTimer = 0;
          this.phaseDuration = FALL_DURATION;
          this.bufferedDir = null;
          this.events.push({
            type: 'fall',
            fromPose: clonePose(roll.fromPose),
            toPose: clonePose(roll.toPose),
            dir: roll.dir,
            layerIndex: this.layerIndex,
            kind: postSwitchCheck.kind,
          });
          return;
        }
      }

      // (d) Evaluate UPRIGHT on GOAL
      if (isGoalTriggered(layer, this.pose)) {
        this.bufferedDir = null;
        this.activeRoll = null;
        if (this.layerIndex + 1 < this.stage.layers.length) {
          this.pendingDropCoord = { x: this.pose.x, z: this.pose.z };
          this.events.push({
            type: 'layerDrop',
            fromLayer: this.layerIndex,
            toLayer: this.layerIndex + 1,
            x: this.pose.x,
            z: this.pose.z,
          });
          this.phase = 'DROPPING';
          this.phaseTimer = 0;
          this.phaseDuration = DROP_DURATION;
        } else {
          this.stars = computeStars(this.moves, this.stage.par);
          this.events.push({
            type: 'layerDrop',
            fromLayer: this.layerIndex,
            toLayer: null,
            x: this.pose.x,
            z: this.pose.z,
          });
          this.events.push({
            type: 'stageClear',
            stageId: this.stage.id,
            moves: this.moves,
            par: this.stage.par,
            stars: this.stars,
          });
          this.phase = 'CLEARED';
          this.phaseTimer = 0;
          this.phaseDuration = 0;
        }
        return;
      }

      this.phase = 'IDLE';
      this.phaseTimer = 0;
      this.phaseDuration = 0;
      this.activeRoll = null;

      if (this.bufferedDir !== null) {
        const nextDir = this.bufferedDir;
        this.bufferedDir = null;
        this.queueMove(nextDir);
      }
      return;
    }

    if (this.phase === 'FALLING') {
      this.pose = { x: this.layerEntry.x, z: this.layerEntry.z, orientation: 'UPRIGHT' };
      this.phase = 'IDLE';
      this.phaseTimer = 0;
      this.phaseDuration = 0;
      this.activeRoll = null;
      this.events.push({
        type: 'respawn',
        pose: clonePose(this.pose),
        layerIndex: this.layerIndex,
      });
      return;
    }

    if (this.phase === 'DROPPING') {
      this.layerIndex += 1;
      const dropCoord = this.pendingDropCoord ?? this.currentLayer.spawn;
      this.pendingDropCoord = null;
      this.layerEntry = { x: dropCoord.x, z: dropCoord.z };
      this.pose = { x: dropCoord.x, z: dropCoord.z, orientation: 'UPRIGHT' };
      this.phase = 'IDLE';
      this.phaseTimer = 0;
      this.phaseDuration = 0;
      this.activeRoll = null;
      this.events.push({
        type: 'layerLanded',
        layerIndex: this.layerIndex,
        pose: clonePose(this.pose),
      });
    }
  }

  drainEvents(): SimEvent[] {
    if (this.events.length === 0) return [];
    const out = this.events;
    this.events = [];
    return out;
  }
}
