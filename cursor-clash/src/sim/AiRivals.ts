import type { SeededRng } from '@shell/headless';
import {
  AI_PROFILES,
  ARENA_RADIUS,
  CURSOR_BODY_RADIUS,
  type AiProfileId,
} from '../data/arena.ts';

export interface AiCursorView {
  readonly id: number;
  readonly x: number;
  readonly z: number;
  readonly vx: number;
  readonly vz: number;
  readonly alive: boolean;
  readonly parryActiveTimer: number;
  readonly parryLockoutTimer: number;
  readonly dashCooldownTimer: number;
  readonly profileId: AiProfileId;
}

export interface AiBrainState {
  orbitAngle: number;
  orbitDir: number;
  desiredReactionDist: number;
  willMissThisVolley: boolean;
  lastTargetLockId: number;
  decisionCooldown: number;
}

export interface AiCommand {
  moveX: number;
  moveZ: number;
  aimX: number;
  aimZ: number;
  parryPressed: boolean;
  dashPressed: boolean;
}

export function createAiBrain(index: number, rng: SeededRng): AiBrainState {
  return {
    orbitAngle: (index * Math.PI * 2) / 6,
    orbitDir: rng.next() > 0.5 ? 1 : -1,
    desiredReactionDist: 2.1,
    willMissThisVolley: false,
    lastTargetLockId: -1,
    decisionCooldown: 0,
  };
}

export function stepAiRival(
  self: AiCursorView,
  brain: AiBrainState,
  cursors: readonly AiCursorView[],
  orbX: number,
  orbZ: number,
  orbSpeed: number,
  orbTargetId: number,
  dt: number,
  rng: SeededRng,
  out: AiCommand,
): void {
  const profile = AI_PROFILES[self.profileId];
  out.parryPressed = false;
  out.dashPressed = false;

  const isTargeted = orbTargetId === self.id;

  // Re-roll reaction jitter whenever the orb newly locks onto this AI
  if (isTargeted && brain.lastTargetLockId !== self.id) {
    brain.lastTargetLockId = self.id;
    const speedFactor = Math.max(0, (orbSpeed - profile.maxSafeSpeed) / 18);
    const effectiveMiss = Math.min(0.75, profile.missChance + speedFactor * 0.55);
    brain.willMissThisVolley = rng.next() < effectiveMiss;
    brain.desiredReactionDist =
      profile.reactionDist + (rng.next() * 2 - 1) * profile.reactionJitter;
    if (rng.next() < 0.25) {
      brain.orbitDir *= -1;
    }
  } else if (!isTargeted) {
    brain.lastTargetLockId = orbTargetId;
  }

  brain.decisionCooldown -= dt;
  if (brain.decisionCooldown <= 0) {
    brain.decisionCooldown = 0.25 + rng.next() * 0.35;
    if (rng.next() < 0.15) {
      brain.orbitDir *= -1;
    }
  }

  // Movement: orbit arena or close distance when aggressive
  const toOrbX = orbX - self.x;
  const toOrbZ = orbZ - self.z;
  const distToOrb = Math.hypot(toOrbX, toOrbZ);

  let targetX = self.x;
  let targetZ = self.z;

  if (isTargeted && profile.aggression > 0.6 && distToOrb < 6.5) {
    // Aggressors step slightly toward the orb to trigger Clash Standoffs
    targetX = orbX;
    targetZ = orbZ;
  } else {
    brain.orbitAngle += brain.orbitDir * dt * (1.0 + profile.aggression * 0.9);
    const desiredRadius =
      (ARENA_RADIUS - CURSOR_BODY_RADIUS * 2.5) * (0.58 + (1 - profile.aggression) * 0.25);
    targetX = Math.cos(brain.orbitAngle) * desiredRadius;
    targetZ = Math.sin(brain.orbitAngle) * desiredRadius;
  }

  let mdx = targetX - self.x;
  let mdz = targetZ - self.z;

  // Curver adds lateral strafe when targeted
  if (isTargeted && profile.curveBias > 0.4 && distToOrb > 0.01) {
    const perpX = -toOrbZ / distToOrb;
    const perpZ = toOrbX / distToOrb;
    mdx += perpX * profile.curveBias * 3.0 * brain.orbitDir;
    mdz += perpZ * profile.curveBias * 3.0 * brain.orbitDir;
  }

  const mLen = Math.hypot(mdx, mdz);
  if (mLen > 0.05) {
    out.moveX = mdx / mLen;
    out.moveZ = mdz / mLen;
  } else {
    out.moveX = 0;
    out.moveZ = 0;
  }

  // Aim toward nearest alive opponent
  let bestOppX = -self.x;
  let bestOppZ = -self.z;
  let bestDistSq = Infinity;
  for (let i = 0; i < cursors.length; i++) {
    const other = cursors[i];
    if (!other.alive || other.id === self.id) continue;
    const dx = other.x - self.x;
    const dz = other.z - self.z;
    const dSq = dx * dx + dz * dz;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestOppX = dx;
      bestOppZ = dz;
    }
  }
  const aimLen = Math.hypot(bestOppX, bestOppZ);
  if (aimLen > 0.001) {
    out.aimX = bestOppX / aimLen;
    out.aimZ = bestOppZ / aimLen;
  } else {
    out.aimX = 0;
    out.aimZ = -1;
  }

  // Parry timing
  if (
    isTargeted &&
    self.parryActiveTimer <= 0 &&
    self.parryLockoutTimer <= 0
  ) {
    const leadDist = brain.desiredReactionDist + orbSpeed * 0.035;
    if (!brain.willMissThisVolley && distToOrb <= leadDist) {
      out.parryPressed = true;
    } else if (brain.willMissThisVolley && distToOrb <= 0.7) {
      // Late / failed attempt
      out.parryPressed = false;
    }
  }

  // Occasional defensive dash if targeted at very high speed on lockout
  if (
    isTargeted &&
    self.parryLockoutTimer > 0 &&
    self.dashCooldownTimer <= 0 &&
    distToOrb < 3.6 &&
    rng.next() < profile.dashChance * 0.15
  ) {
    out.dashPressed = true;
    if (distToOrb > 0.01) {
      out.moveX = -toOrbZ / distToOrb * brain.orbitDir;
      out.moveZ = toOrbX / distToOrb * brain.orbitDir;
    }
  }
}
