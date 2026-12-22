import {
  MAX_BRIDGE_GROUPS,
  applySwitchesOnLanding,
  computeNextPose,
  getInitialBridgeMask,
  isGoalTriggered,
  validatePoseOnLayer,
  type BlockOrientation,
  type BlockPose,
  type RollDir,
  type StageDef,
} from './BlockSim';

const ROLL_DIRS: readonly RollDir[] = ['+X', '-X', '+Z', '-Z'];
const DEFAULT_MAX_NODES = 120_000;
const HINT_MAX_NODES = 60_000;

function oriToIndex(ori: BlockOrientation): number {
  switch (ori) {
    case 'UPRIGHT':
      return 0;
    case 'FLAT_X':
      return 1;
    case 'FLAT_Z':
      return 2;
  }
}

interface SearchNode {
  layerIndex: number;
  pose: BlockPose;
  bridgeMask: number;
}

function encodeState(layerIndex: number, pose: BlockPose, bridgeMask: number): number {
  // x, z in [-2..29] -> 32 slots; ori in 0..2; layer in 0..7; bridgeMask in 0..255
  const xz = ((pose.z + 2) & 31) * 32 + ((pose.x + 2) & 31);
  return (((bridgeMask * 8 + layerIndex) * 3 + oriToIndex(pose.orientation)) * 1024) + xz;
}

export interface StageSolveResult {
  solvable: boolean;
  exhaustedCap: boolean;
  totalMoves: number;
  moves: RollDir[];
  perLayerMoves: RollDir[][];
  visitedNodes: number;
}

export type HintResult =
  | { status: 'SOLVABLE'; dir: RollDir }
  | { status: 'SOFTLOCKED' }
  | { status: 'NODE_CAP' }
  | { status: 'CLEARED' };

export function solveStageFrom(
  stage: StageDef,
  startLayerIndex: number,
  startPose: BlockPose,
  startBridgeMask: number,
  maxNodes = DEFAULT_MAX_NODES,
): StageSolveResult {
  const groupCount = stage.bridgeGroups?.length ?? 0;
  if (groupCount > MAX_BRIDGE_GROUPS) {
    return {
      solvable: false,
      exhaustedCap: false,
      totalMoves: -1,
      moves: [],
      perLayerMoves: stage.layers.map(() => []),
      visitedNodes: 0,
    };
  }

  const lastLayerIndex = stage.layers.length - 1;
  if (
    startLayerIndex === lastLayerIndex &&
    isGoalTriggered(stage.layers[lastLayerIndex], startPose)
  ) {
    return {
      solvable: true,
      exhaustedCap: false,
      totalMoves: 0,
      moves: [],
      perLayerMoves: stage.layers.map(() => []),
      visitedNodes: 1,
    };
  }

  const startKey = encodeState(startLayerIndex, startPose, startBridgeMask);
  const visited = new Set<number>([startKey]);
  const queue: SearchNode[] = [
    { layerIndex: startLayerIndex, pose: startPose, bridgeMask: startBridgeMask },
  ];
  const parentIdx: number[] = [-1];
  const parentDir: (RollDir | null)[] = [null];
  const moveLayerIdx: number[] = [-1];

  let head = 0;
  while (head < queue.length && queue.length < maxNodes) {
    const current = queue[head];

    for (let d = 0; d < ROLL_DIRS.length; d++) {
      const dir = ROLL_DIRS[d];
      const nextPose = computeNextPose(current.pose, dir);

      // (a) Validate against current bridgeMask before switches
      const checkA = validatePoseOnLayer(
        stage,
        current.layerIndex,
        nextPose,
        current.bridgeMask,
      );
      if (!checkA.valid) continue;

      // (b) Fire switches on landed cells
      const switchRes = applySwitchesOnLanding(
        stage,
        current.layerIndex,
        nextPose,
        current.bridgeMask,
      );
      const nextMask = switchRes.nextMask;

      // (c) Re-validate against nextMask if any bridge changed
      if (nextMask !== current.bridgeMask) {
        const checkC = validatePoseOnLayer(stage, current.layerIndex, nextPose, nextMask);
        if (!checkC.valid) continue;
      }

      // (d) Check goal plunge
      let targetLayer = current.layerIndex;
      let targetPose = nextPose;
      if (isGoalTriggered(stage.layers[current.layerIndex], nextPose)) {
        if (current.layerIndex === lastLayerIndex) {
          // Solved! Reconstruct path
          const moves: RollDir[] = [];
          const perLayerMoves: RollDir[][] = stage.layers.map(() => []);
          moves.push(dir);
          perLayerMoves[current.layerIndex].push(dir);

          let cursor = head;
          while (cursor > 0) {
            const pDir = parentDir[cursor];
            const pLayer = moveLayerIdx[cursor];
            if (pDir !== null && pLayer >= 0) {
              moves.push(pDir);
              perLayerMoves[pLayer].push(pDir);
            }
            cursor = parentIdx[cursor];
          }
          moves.reverse();
          for (let l = 0; l < perLayerMoves.length; l++) {
            perLayerMoves[l].reverse();
          }

          return {
            solvable: true,
            exhaustedCap: false,
            totalMoves: moves.length,
            moves,
            perLayerMoves,
            visitedNodes: queue.length,
          };
        }

        // Plunge vertically to exact (gx, gz) on next layer
        targetLayer = current.layerIndex + 1;
        targetPose = { x: nextPose.x, z: nextPose.z, orientation: 'UPRIGHT' };
        if (!validatePoseOnLayer(stage, targetLayer, targetPose, nextMask).valid) {
          continue;
        }
      }

      const key = encodeState(targetLayer, targetPose, nextMask);
      if (visited.has(key)) continue;
      visited.add(key);

      queue.push({ layerIndex: targetLayer, pose: targetPose, bridgeMask: nextMask });
      parentIdx.push(head);
      parentDir.push(dir);
      moveLayerIdx.push(current.layerIndex);
    }

    head++;
  }

  return {
    solvable: false,
    exhaustedCap: queue.length >= maxNodes,
    totalMoves: -1,
    moves: [],
    perLayerMoves: stage.layers.map(() => []),
    visitedNodes: queue.length,
  };
}

export function solveStage(stage: StageDef, maxNodes = DEFAULT_MAX_NODES): StageSolveResult {
  const startSpawn = stage.layers[0].spawn;
  const startPose: BlockPose = { x: startSpawn.x, z: startSpawn.z, orientation: 'UPRIGHT' };
  const startMask = getInitialBridgeMask(stage);
  return solveStageFrom(stage, 0, startPose, startMask, maxNodes);
}

export function getHintResult(
  stage: StageDef,
  layerIndex: number,
  pose: BlockPose,
  bridgeMask: number,
  maxNodes = HINT_MAX_NODES,
): HintResult {
  const res = solveStageFrom(stage, layerIndex, pose, bridgeMask, maxNodes);
  if (res.solvable) {
    if (res.moves.length === 0) return { status: 'CLEARED' };
    return { status: 'SOLVABLE', dir: res.moves[0] };
  }
  return res.exhaustedCap ? { status: 'NODE_CAP' } : { status: 'SOFTLOCKED' };
}

export function getHintMove(
  stage: StageDef,
  layerIndex: number,
  pose: BlockPose,
  bridgeMask: number,
): RollDir | null {
  const res = getHintResult(stage, layerIndex, pose, bridgeMask);
  return res.status === 'SOLVABLE' ? res.dir : null;
}
