import { SeededRng } from '@shell/headless';
import { BLOB_LEVELS, JAR, PHYSICS } from '../data/jelly';
import { JellySim } from './JellySim';

export type JellyBotPolicy = 'random' | 'lowest';

export interface JellyBotResult {
  seed: number;
  policy: JellyBotPolicy;
  drops: number;
  score: number;
  highestLevel: number;
  merges: number;
}

/**
 * Headless bot for Phase 2 balance verification:
 * - 'random': drops at uniform random X within jar bounds.
 * - 'lowest': scans columns and drops into the lowest open spot (preferring same-level merges).
 */
export function runJellyBot(
  seed: number,
  policy: JellyBotPolicy,
  maxDrops = 240,
): JellyBotResult {
  const sim = new JellySim(seed);
  const choiceRng = new SeededRng(seed * 7919 + 17);
  const dt = 1 / PHYSICS.fixedHz;
  let nowMs = 0;

  while (sim.flow.isPlaying() && sim.getSnapshot().dropsCount < maxDrops) {
    if (policy === 'lowest' && sim.getSnapshot().dangerTimer > 1.0 && sim.canShake()) {
      sim.triggerShake();
    }
    if (sim.canDrop()) {
      const snap = sim.getSnapshot();
      const r = BLOB_LEVELS[snap.heldLevel].radius;
      const minX = JAR.left + r + JAR.wallMarginEps;
      const maxX = JAR.right - r - JAR.wallMarginEps;

      let targetX = 0;
      if (policy === 'random') {
        targetX = choiceRng.range(minX, maxX);
      } else {
        const slots = 25;
        let bestCost = Number.POSITIVE_INFINITY;
        for (let s = 0; s < slots; s += 1) {
          const cx = minX + ((maxX - minX) * s) / (slots - 1);
          let surfaceY: number = JAR.bottom;
          let topBlobLevel = -1;
          let topBlobDx = 99;
          let topBlobR = 1;
          for (const b of sim.blobs) {
            if (!b.hasContacted && b.y > JAR.dangerY) continue;
            const dx = Math.abs(b.x - cx);
            const sumR = b.radius + r;
            if (dx < sumR) {
              const contactY = b.y + Math.sqrt(Math.max(0, sumR * sumR - dx * dx));
              if (contactY > surfaceY) {
                surfaceY = contactY;
                topBlobLevel = b.level;
                topBlobDx = dx;
                topBlobR = b.radius;
              }
            }
          }
          let bonus = 0;
          if (topBlobLevel === snap.heldLevel && topBlobDx <= topBlobR * 0.55) {
            bonus = surfaceY < JAR.dangerY - 1.1 ? -2.2 : -1.0;
          } else if (topBlobLevel === snap.heldLevel + 1) {
            bonus = -0.35;
          } else if (topBlobLevel >= 0 && topBlobLevel < snap.heldLevel) {
            bonus = 0.55;
          }
          const cost = surfaceY + bonus;
          if (cost < bestCost) {
            bestCost = cost;
            targetX = cx;
          }
        }
      }

      sim.setHeldX(targetX);
      sim.drop();
    }

    const waitTicks = policy === 'lowest' ? 50 : 28;
    for (let k = 0; k < waitTicks; k += 1) {
      if (!sim.flow.isPlaying()) break;
      nowMs += dt * 1000;
      sim.step(dt, nowMs);
    }
  }

  const finalSnap = sim.getSnapshot();
  return {
    seed,
    policy,
    drops: finalSnap.dropsCount,
    score: finalSnap.score,
    highestLevel: finalSnap.highestLevel,
    merges: finalSnap.mergeCount,
  };
}
