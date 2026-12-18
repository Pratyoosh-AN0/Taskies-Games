import { SeededRng } from '@shell/headless';
import { getToolSpec } from '../data/tools';
import type { CitySim } from './CitySim';
import type { RunSummary } from './RunSim';

export interface BotRunResult {
  summary: RunSummary;
  unlockedSledgehammer: boolean;
  unlockedRpg: boolean;
}

export function runWandererBot(sim: CitySim, seed = 42, maxSteps = 90 * 60): BotRunResult {
  const rng = new SeededRng(seed);
  const dt = 1 / 60;
  let fireTimer = 0;

  for (let i = 0; i < maxSteps && !sim.run.ended; i += 1) {
    if (i % 45 === 0) {
      sim.player.yaw += rng.range(-0.6, 0.6);
      sim.player.pitch = Math.max(-0.5, Math.min(0.5, sim.player.pitch + rng.range(-0.08, 0.08)));
    }
    fireTimer += dt;
    if (fireTimer >= 0.5) {
      fireTimer = 0;
      sim.usePrimaryTool();
    }
    sim.step(dt, 0.6, Math.sin(i * 0.04) * 0.4, false);
  }

  return {
    summary: sim.run.getSummary(),
    unlockedSledgehammer: sim.run.unlockedTools.has('sledgehammer'),
    unlockedRpg: sim.run.unlockedTools.has('rpg'),
  };
}

export function runFocusedBot(sim: CitySim, maxSteps = 90 * 60): BotRunResult {
  const dt = 1 / 60;
  let missStreak = 0;
  let stuckSteps = 0;
  let prevX = sim.player.x;
  let prevZ = sim.player.z;

  for (let i = 0; i < maxSteps && !sim.run.ended; i += 1) {
    const spec = getToolSpec(sim.player.toolId);
    const px = sim.player.x;
    const py = sim.player.y + 1.6;
    const pz = sim.player.z;

    if (Math.hypot(px - prevX, pz - prevZ) < 0.015) {
      stuckSteps += 1;
    } else {
      stuckSteps = 0;
    }
    prevX = px;
    prevZ = pz;

    let tx = px;
    let ty = 1.4;
    let tz = pz - 5;
    let bestDistSq = Infinity;
    let foundTarget = false;

    // With fists, prioritize Tier-1 props; with sledgehammer, also grab nearby Tier-3 props (cars) within 10u
    if (spec.tier === 1 || spec.tier === 3) {
      const maxPropDistSq = spec.tier === 1 ? Infinity : 100;
      for (let p = 0; p < sim.props.activeCount; p += 1) {
        const prop = sim.props.props[p];
        if (!prop.active || prop.tier > spec.tier) continue;
        const dx = prop.x - px;
        const dz = prop.z - pz;
        const dSq = dx * dx + dz * dz;
        if (dSq < maxPropDistSq && dSq < bestDistSq) {
          bestDistSq = dSq;
          tx = prop.x;
          ty = Math.max(0.5, prop.y);
          tz = prop.z;
          foundTarget = true;
        }
      }
    }

    if (!foundTarget || (spec.tier >= 3 && bestDistSq > 36)) {
      // Find nearest building with solid cells:
      // - Fists (tier 1): shops (ny <= 10)
      // - Sledgehammer (tier 3): shops & brick mid-rises (ny <= 16)
      // - RPG (tier 5): prefer tall towers (ny >= 16)
      let bestScore = Infinity;
      for (let b = 0; b < sim.activeBuildingCount; b += 1) {
        const g = sim.buildings[b];
        if (g.solidCount < 10) continue;
        if (spec.tier === 1 && g.ny > 10) continue;
        if (spec.tier === 3 && g.ny > 16) continue;
        const cx = g.ox + g.nx * 0.5;
        const cz = g.oz + g.nz * 0.5;
        const dist = Math.hypot(cx - px, cz - pz);
        const weight = spec.tier >= 5 && g.ny >= 16 ? dist * 0.55 : dist;
        if (weight < bestScore) {
          bestScore = weight;
          // Sweep aim across the building width & lower base so Sledgehammer collapses mid-rises
          const sweepPhase = Math.floor(i / 18) % 5;
          const offset = (sweepPhase - 2) * (g.nx * 0.22);
          tx = cx + offset;
          ty = spec.tier === 3 ? 0.8 + (sweepPhase % 2) * 0.9 : 1.0 + (sweepPhase % 3) * 1.1;
          tz = cz + ((sweepPhase % 2) * 2 - 1) * (g.nz * 0.15);
          foundTarget = true;
        }
      }
      if (!foundTarget && spec.tier === 3) {
        for (let b = 0; b < sim.activeBuildingCount; b += 1) {
          const g = sim.buildings[b];
          if (g.solidCount < 10) continue;
          const cx = g.ox + g.nx * 0.5;
          const cz = g.oz + g.nz * 0.5;
          const dist = Math.hypot(cx - px, cz - pz);
          if (dist < bestScore) {
            bestScore = dist;
            tx = cx;
            ty = 2.0;
            tz = cz;
            foundTarget = true;
          }
        }
      }
    }

    const dx = tx - px;
    const dy = ty - py;
    const dz = tz - pz;
    const horiz = Math.max(0.001, Math.hypot(dx, dz));
    sim.player.yaw = Math.atan2(-dx, -dz);
    sim.player.pitch = Math.max(-0.85, Math.min(0.85, Math.atan2(dy, horiz)));

    const desiredRange = spec.isProjectile ? 16 : 1.8;
    const isStuck = stuckSteps > 18;
    const moveFwd = isStuck ? 0 : horiz > desiredRange ? 1 : 0;
    const moveRight = missStreak > 4 || isStuck ? 1 : 0;
    const jump = stuckSteps > 24 && stuckSteps % 25 === 0;

    if (horiz <= spec.range + 2.5 || spec.isProjectile) {
      if (sim.player.canFire()) {
        const hit = sim.usePrimaryTool();
        missStreak = hit ? 0 : missStreak + 1;
      }
    }

    sim.step(dt, moveFwd, moveRight, jump);
  }

  return {
    summary: sim.run.getSummary(),
    unlockedSledgehammer: sim.run.unlockedTools.has('sledgehammer'),
    unlockedRpg: sim.run.unlockedTools.has('rpg'),
  };
}
