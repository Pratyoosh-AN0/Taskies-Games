import type { HoleDef } from '../data/holes';
import { PHYSICS } from '../data/physics';
import { GolfSim } from './GolfSim';

export interface CandidateShot {
  dirX: number;
  dirZ: number;
  speed: number;
  waitSec: number;
}

export interface ParSolveResult {
  holeId: number;
  solvable: boolean;
  strokes: number;
  par: number;
  shots: CandidateShot[];
}

interface SearchState {
  x: number;
  z: number;
  simTime: number;
  shots: CandidateShot[];
  cupDist: number;
}

const DT = 1 / PHYSICS.fixedHz;
const MAX_SHOT_TICKS = 600;
const BEAM_WIDTH = 14;

/**
 * Deterministic dev/test ParSolver verifying every hole is sinkable within par.
 * Evaluates candidate (angle, speed) shots plus deterministic gate phase waits
 * on holes with rotating pencil gates.
 */
export function solveHoleWithinPar(hole: HoleDef): ParSolveResult {
  const sim = new GolfSim(PHYSICS, hole);
  const hasGates = Boolean(hole.gates && hole.gates.length > 0);
  const gateOmega = hasGates ? Math.abs(hole.gates![0].omega) || 1 : 1;
  const gatePeriod = (Math.PI * 2) / gateOmega;
  const waitOffsets = hasGates
    ? [0, gatePeriod * 0.25, gatePeriod * 0.5, gatePeriod * 0.75]
    : [0];

  let frontier: SearchState[] = [
    {
      x: hole.tee.x,
      z: hole.tee.z,
      simTime: 0,
      shots: [],
      cupDist: Math.hypot(hole.cup.x - hole.tee.x, hole.cup.z - hole.tee.z),
    },
  ];

  const speedFractions = [0.45, 0.72, 1.0];
  const angleOffsets = [
    0, 0.14, -0.14, 0.28, -0.28, 0.45, -0.45, 0.7, -0.7, 1.0, -1.0, 1.4, -1.4, 2.0, -2.0,
    Math.PI,
  ];

  for (let stroke = 1; stroke <= hole.par; stroke++) {
    const nextStates: SearchState[] = [];

    for (const node of frontier) {
      const toCupX = hole.cup.x - node.x;
      const toCupZ = hole.cup.z - node.z;
      const baseAngle = Math.atan2(toCupZ, toCupX);
      const exactDist = Math.hypot(toCupX, toCupZ);
      const exactSpeed = Math.min(
        PHYSICS.maxLaunchSpeed,
        Math.sqrt(2 * PHYSICS.rollingSlowdown * exactDist) + 1.2,
      );

      for (const waitSec of waitOffsets) {
        const startTime = node.simTime + waitSec;
        for (const aOff of angleOffsets) {
          const angle = baseAngle + aOff;
          const dirX = Math.cos(angle);
          const dirZ = Math.sin(angle);

          for (let si = 0; si <= speedFractions.length; si++) {
            const speed =
              si === 0 && Math.abs(aOff) < 0.01
                ? exactSpeed
                : si === 0
                  ? PHYSICS.maxLaunchSpeed * 0.3
                  : PHYSICS.maxLaunchSpeed * speedFractions[si - 1];

            sim.setHole(hole);
            sim.x = node.x;
            sim.z = node.z;
            sim.prevX = node.x;
            sim.prevZ = node.z;
            sim.simTime = startTime;
            sim.shoot(dirX, dirZ, speed);

            for (let tick = 0; tick < MAX_SHOT_TICKS && (sim.moving || sim.sinking); tick++) {
              sim.step(DT);
            }

            if (sim.inkHazardCount > 0) continue;

            const shotRecord: CandidateShot = { dirX, dirZ, speed, waitSec };
            const shots = [...node.shots, shotRecord];

            if (sim.holed || sim.sinking) {
              return {
                holeId: hole.id,
                solvable: true,
                strokes: stroke,
                par: hole.par,
                shots,
              };
            }

            if (!sim.moving) {
              const cupDist = Math.hypot(hole.cup.x - sim.x, hole.cup.z - sim.z);
              nextStates.push({
                x: sim.x,
                z: sim.z,
                simTime: sim.simTime,
                shots,
                cupDist,
              });
            }
          }
        }
      }
    }

    nextStates.sort((a, b) => a.cupDist - b.cupDist);
    // Deduplicate spatially close states to keep beam search diverse
    const pruned: SearchState[] = [];
    for (const s of nextStates) {
      if (pruned.length >= BEAM_WIDTH) break;
      const tooClose = pruned.some((p) => Math.hypot(p.x - s.x, p.z - s.z) < 0.35);
      if (!tooClose) pruned.push(s);
    }
    frontier = pruned;
    if (frontier.length === 0) break;
  }

  return {
    holeId: hole.id,
    solvable: false,
    strokes: hole.par + 1,
    par: hole.par,
    shots: [],
  };
}
