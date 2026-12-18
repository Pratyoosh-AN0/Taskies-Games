import { CONTENT } from '../data/content';
import { OBSTACLES } from '../data/obstacles';
import { PHYSICS } from '../data/physics';
import type { ChunkDef, MovingPlatformDef, PlatformDef, SeesawDef } from '../data/chunks';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

interface RouteSurface {
  id: string;
  minLeft: number;
  maxLeft: number;
  w: number;
  minY: number;
  maxY: number;
  bottom: number;
  hasSpringboard: boolean;
  hasBoost: boolean;
}

const EPS = 1e-6;

/**
 * Exact airborne time from launch at y = 0 to landing at y = deltaY using
 * the first jump (launchVy) followed by the mid-air double jump triggered at
 * the first apex. Returns null if deltaY exceeds the maximum reachable height.
 */
export function computeDoubleJumpAirtime(
  deltaY: number,
  launchVy: number = PHYSICS.jumpVelocity,
): number | null {
  const g = Math.abs(PHYSICS.gravity);
  const v2 = PHYSICS.doubleJumpVelocity;
  const h1 = (launchVy * launchVy) / (2 * g);
  const t1Apex = launchVy / g;
  const maxHeight = h1 + (v2 * v2) / (2 * g);

  if (deltaY > maxHeight + EPS) return null;

  const discriminant = Math.max(0, v2 * v2 - 2 * g * (deltaY - h1));
  const t2 = (v2 + Math.sqrt(discriminant)) / g;
  return t1Apex + t2;
}

export function computeMaxSafeReach(
  deltaY: number,
  speed: number,
  launchVy: number = PHYSICS.jumpVelocity,
): number | null {
  const g = Math.abs(PHYSICS.gravity);
  const v2 = PHYSICS.doubleJumpVelocity;
  const maxHeight = (launchVy * launchVy) / (2 * g) + (v2 * v2) / (2 * g);
  if (deltaY > PHYSICS.validatorSafetyMargin * maxHeight + EPS) {
    return null;
  }
  const airtime = computeDoubleJumpAirtime(deltaY, launchVy);
  if (airtime === null) return null;
  return PHYSICS.validatorSafetyMargin * speed * airtime;
}

function toPrimarySurfaces(chunk: ChunkDef): RouteSurface[] {
  const surfaces: RouteSurface[] = [];

  chunk.platforms.forEach((p: PlatformDef, index: number) => {
    if (p.optional) return;
    const hasSpringboard = chunk.obstacles.some(
      (o) => o.kind === 'springboard' && o.platformIndex === index,
    );
    const hasBoost = chunk.obstacles.some(
      (o) => o.kind === 'boost' && o.platformIndex === index,
    );
    surfaces.push({
      id: `platform[${index}]`,
      minLeft: p.x,
      maxLeft: p.x,
      w: p.w,
      minY: p.y,
      maxY: p.y,
      bottom: p.y - p.h,
      hasSpringboard,
      hasBoost,
    });
  });

  chunk.movingPlatforms.forEach((mp: MovingPlatformDef, index: number) => {
    const dx = mp.axis === 'x' ? mp.amplitude : 0;
    const dy = mp.axis === 'y' ? mp.amplitude : 0;
    surfaces.push({
      id: `moving[${index}]`,
      minLeft: mp.x - dx,
      maxLeft: mp.x + dx,
      w: mp.w,
      minY: mp.y - dy,
      maxY: mp.y + dy,
      bottom: mp.y - dy - mp.h,
      hasSpringboard: false,
      hasBoost: false,
    });
  });

  (chunk.seesaws ?? []).forEach((sw: SeesawDef, index: number) => {
    const halfW = sw.w / 2;
    const dy = halfW * Math.sin(CONTENT.seesaw.maxAngleRad);
    surfaces.push({
      id: `seesaw[${index}]`,
      minLeft: sw.x - halfW,
      maxLeft: sw.x - halfW,
      w: sw.w,
      minY: sw.y - dy,
      maxY: sw.y + dy,
      bottom: sw.y - dy - CONTENT.seesaw.thickness,
      hasSpringboard: false,
      hasBoost: false,
    });
  });

  surfaces.sort((a, b) => a.minLeft - b.minLeft);
  return surfaces;
}

function checkJump(
  label: string,
  gap: number,
  deltaY: number,
  hasSpringboard: boolean,
  hasBoost: boolean,
  errors: string[],
): void {
  const launchVy = hasSpringboard ? OBSTACLES.springboard.normalVy : PHYSICS.jumpVelocity;
  const minSpeed = PHYSICS.runSpeedMin + (hasBoost ? OBSTACLES.boost.impulseVx * 0.5 : 0);
  const maxOverdriveBoostSpeed =
    PHYSICS.runSpeedMax + CONTENT.overdrive.speedBonus + OBSTACLES.boost.impulseVx;

  for (const speed of [minSpeed, PHYSICS.runSpeedMax, maxOverdriveBoostSpeed]) {
    const maxReach = computeMaxSafeReach(deltaY, speed, launchVy);
    if (maxReach === null) {
      errors.push(`${label}: step-up deltaY=${deltaY.toFixed(2)} exceeds 75% vertical reach`);
      return;
    }
    if (gap > maxReach + EPS) {
      errors.push(
        `${label}: gap=${gap.toFixed(2)} exceeds 75% reach=${maxReach.toFixed(2)} at speed=${speed.toFixed(1)}`,
      );
      return;
    }
  }
}

export function validateChunk(chunk: ChunkDef): string[] {
  const errors: string[] = [];

  if (chunk.width < 12 || chunk.width > 20) {
    errors.push(`${chunk.id}: width=${chunk.width} must be in [12, 20]`);
  }

  for (let i = 0; i < chunk.movingPlatforms.length; i += 1) {
    const mp = chunk.movingPlatforms[i];
    if (mp.w < PHYSICS.minLandingPadWidth) {
      errors.push(
        `${chunk.id}.moving[${i}]: width=${mp.w} < minLandingPadWidth=${PHYSICS.minLandingPadWidth}`,
      );
    }
    if (mp.axis === 'x') {
      const peakSpeed = (2 * Math.PI * mp.amplitude) / mp.periodSec;
      if (peakSpeed > PHYSICS.maxMovingPlatformHorizSpeed + EPS) {
        errors.push(
          `${chunk.id}.moving[${i}]: peak horizontal speed=${peakSpeed.toFixed(2)} > ${PHYSICS.maxMovingPlatformHorizSpeed}`,
        );
      }
    }
  }

  for (let i = 0; i < (chunk.seesaws ?? []).length; i += 1) {
    const sw = chunk.seesaws![i];
    if (sw.w < PHYSICS.minLandingPadWidth) {
      errors.push(
        `${chunk.id}.seesaw[${i}]: width=${sw.w} < minLandingPadWidth=${PHYSICS.minLandingPadWidth}`,
      );
    }
  }

  for (let i = 0; i < (chunk.rollingProps ?? []).length; i += 1) {
    const rp = chunk.rollingProps![i];
    const host = chunk.platforms[rp.platformIndex];
    if (!host) {
      errors.push(`${chunk.id}.rollingProp[${i}]: invalid platformIndex=${rp.platformIndex}`);
    } else if (rp.minX < host.x || rp.maxX > host.x + host.w || rp.minX >= rp.maxX) {
      errors.push(`${chunk.id}.rollingProp[${i}]: patrol [${rp.minX}, ${rp.maxX}] outside host`);
    }
  }

  for (let i = 0; i < (chunk.hazards ?? []).length; i += 1) {
    const hz = chunk.hazards![i];
    const scale = CONTENT.hazards.hitboxScale;
    if (hz.kind === 'error-popup') {
      const hitH = CONTENT.hazards.errorPopup.visualH * scale;
      if (hitH > 1.8) {
        errors.push(`${chunk.id}.hazard[${i}]: error-popup too tall to jump over`);
      }
    } else if (hz.kind === 'loading-circle') {
      const hitR = CONTENT.hazards.loadingCircle.visualRadius * scale;
      if (hz.y + hitR > 2.2) {
        errors.push(`${chunk.id}.hazard[${i}]: loading-circle too high to clear`);
      }
    } else if (hz.kind === 'swinging-cursor') {
      // Swinging cursor sweeps down to pivotHeight - ropeLength - (visualH/2 * scale)
      // and is an intentional anti-jump hazard: player must fit cleanly underneath.
      const lowestY =
        CONTENT.hazards.swingingCursor.pivotHeight -
        CONTENT.hazards.swingingCursor.ropeLength -
        (CONTENT.hazards.swingingCursor.visualH * scale) / 2;
      if (lowestY < PHYSICS.playerHeight + 0.2) {
        errors.push(
          `${chunk.id}.hazard[${i}]: swinging-cursor lowestY=${lowestY.toFixed(2)} blocks grounded run`,
        );
      }
    }
    if (hz.x < 1.2 || hz.x > chunk.width - 1.2) {
      errors.push(`${chunk.id}.hazard[${i}]: x=${hz.x} too close to chunk boundary`);
    }
  }

  for (let i = 0; i < chunk.platforms.length; i += 1) {
    const p = chunk.platforms[i];
    if (!p.optional && p.w < PHYSICS.minLandingPadWidth) {
      errors.push(
        `${chunk.id}.platform[${i}]: width=${p.w} < minLandingPadWidth=${PHYSICS.minLandingPadWidth}`,
      );
    }
    if (p.optional) {
      for (let j = 0; j < chunk.platforms.length; j += 1) {
        if (i === j || chunk.platforms[j].optional) continue;
        const lower = chunk.platforms[j];
        const overlapX = Math.min(p.x + p.w, lower.x + lower.w) - Math.max(p.x, lower.x);
        if (overlapX > 0 && p.y > lower.y) {
          const clearance = p.y - p.h - lower.y;
          if (clearance < PHYSICS.playerHeight + 0.8) {
            errors.push(
              `${chunk.id}.platform[${i}]: upper route clearance=${clearance.toFixed(2)} < ${PHYSICS.playerHeight + 0.8}`,
            );
          }
        }
      }
    }
  }

  for (let i = 0; i < chunk.obstacles.length; i += 1) {
    const obs = chunk.obstacles[i];
    const host = chunk.platforms[obs.platformIndex];
    if (!host) {
      errors.push(`${chunk.id}.obstacle[${i}]: invalid platformIndex=${obs.platformIndex}`);
      continue;
    }
    if (obs.x < host.x || obs.x > host.x + host.w) {
      errors.push(`${chunk.id}.obstacle[${i}]: x=${obs.x} outside host platform`);
    }
    if (obs.kind === 'boost') {
      const boostedSpeed =
        PHYSICS.runSpeedMax + CONTENT.overdrive.speedBonus + OBSTACLES.boost.impulseVx;
      const minClearAhead = boostedSpeed * 0.15;
      if (host.x + host.w - obs.x < minClearAhead && host.x + host.w < chunk.width - EPS) {
        const boostLanding = chunk.platforms.some(
          (p) => !p.optional && p.x > host.x + host.w && p.y <= host.y + 1.5,
        );
        if (!boostLanding) {
          errors.push(`${chunk.id}.obstacle[${i}]: boost pad lacks safe landing runway`);
        }
      }
    }
  }

  const surfaces = toPrimarySurfaces(chunk);
  if (surfaces.length === 0) {
    errors.push(`${chunk.id}: no primary surfaces`);
    return errors;
  }

  if (surfaces[0].minLeft > EPS) {
    errors.push(`${chunk.id}: entry surface must start at x=0`);
  }
  const last = surfaces[surfaces.length - 1];
  if (last.maxLeft + last.w < chunk.width - EPS) {
    errors.push(`${chunk.id}: exit surface must reach chunk width=${chunk.width}`);
  }

  for (let i = 0; i < surfaces.length - 1; i += 1) {
    const prev = surfaces[i];
    const next = surfaces[i + 1];
    const worstGap = Math.max(0, next.maxLeft - (prev.minLeft + prev.w));
    const worstDeltaY = next.maxY - prev.minY;
    checkJump(
      `${chunk.id} (${prev.id} -> ${next.id})`,
      worstGap,
      worstDeltaY,
      prev.hasSpringboard,
      prev.hasBoost,
      errors,
    );
  }

  return errors;
}

export function validateChunkCatalog(
  chunks: readonly ChunkDef[],
  checkpointChunk: ChunkDef,
): ValidationResult {
  const errors: string[] = [];
  const all = [...chunks, checkpointChunk];

  for (const chunk of all) {
    errors.push(...validateChunk(chunk));
  }

  if (!checkpointChunk.hasCheckpoint || checkpointChunk.flagX === undefined) {
    errors.push('checkpointChunk: must have hasCheckpoint=true and flagX');
  } else if (checkpointChunk.width < OBSTACLES.checkpoint.safeRunwayLength) {
    errors.push(
      `checkpointChunk: width=${checkpointChunk.width} < safeRunwayLength=${OBSTACLES.checkpoint.safeRunwayLength}`,
    );
  } else if (
    checkpointChunk.platforms.length !== 1 ||
    checkpointChunk.platforms[0].w < OBSTACLES.checkpoint.safeRunwayLength ||
    checkpointChunk.movingPlatforms.length > 0 ||
    checkpointChunk.obstacles.length > 0 ||
    (checkpointChunk.seesaws?.length ?? 0) > 0 ||
    (checkpointChunk.rollingProps?.length ?? 0) > 0 ||
    (checkpointChunk.hazards?.length ?? 0) > 0
  ) {
    errors.push('checkpointChunk: must be a single clear flat runway with no hazards or props');
  }

  for (const prev of all) {
    const prevSurfaces = toPrimarySurfaces(prev);
    const prevExit = prevSurfaces[prevSurfaces.length - 1];
    const exitGap = Math.max(0, prev.width - (prevExit.minLeft + prevExit.w));

    for (const next of all) {
      if (next.startOnly) continue;
      if (prev.difficulty >= 4 && next.difficulty >= 4) continue;

      const nextEntry = toPrimarySurfaces(next)[0];
      const transitionGap = exitGap + Math.max(0, nextEntry.maxLeft);
      const deltaY = nextEntry.maxY - prevExit.minY;

      checkJump(
        `transition ${prev.id} -> ${next.id}`,
        transitionGap,
        deltaY,
        prevExit.hasSpringboard,
        prevExit.hasBoost,
        errors,
      );
    }
  }

  return { valid: errors.length === 0, errors };
}

export function assertValidCatalog(
  chunks: readonly ChunkDef[],
  checkpointChunk: ChunkDef,
): void {
  const result = validateChunkCatalog(chunks, checkpointChunk);
  if (!result.valid) {
    throw new Error(`Invalid chunk catalog:\n${result.errors.join('\n')}`);
  }
}
