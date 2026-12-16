# Desk Golf — Phase 2+ design blueprint

Status: roadmap only. None of this is implemented in Phase 1. Phase 1 ships a single
flat felt rectangle with drag-aim, shoot, rolling, wall bounces, the cup and a stroke
count — the physics and input seams everything below builds on.

## Hole system (Phase 2)

- Hole data format: each hole lists tee, cup, wall line segments, zones, obstacles and par.
- Three hand-built holes: straight, dogleg, mug bumper.
- Obstacles: **mug** (round bumper), **sticky-note stacks** (4× slowdown), **ink** (water
  hazard: ball resets to the last shot position and adds one stroke).
- Restart hole, and a scorecard across the three holes.

## Content (Phase 3)

- All nine holes, rising in difficulty: straight, dogleg, mug bumper, sticky notes,
  stapler ramp, spinning pencil gate, ink moat with a bridge, rubber-band boost pad,
  a final that mixes them.
- Moving obstacles use their current position each fixed step.
- A dev-only par solver tries many angles/powers and fails the build if par is unreachable.

## Swept collision (generalized)

Phase 1 clamps the ball inside the axis-aligned felt rectangle exactly, so the ball can
never pass through a wall. Phase 2 generalizes this to swept circle-vs-segment (and
circle-vs-circle) so arbitrary wall lines and round bumpers stay solid at top speed.

## Player progression (Phase 2–3)

- Stars per hole: 3 under par, 2 at par, 1 at one over.
- Survival mode: 12 strokes in the bank, −1 per shot, +3 finishing a hole, +6 for a
  hole-in-one; run ends at 0.
- Daily hole chosen by date (one attempt, same for everyone).
- Ghost shot: a faint replay of the best attempt on a hole.
- Hole-in-one confetti and a brief slow-motion.

## Phone shell (Phase 4)

Full screen, portrait rotate prompt, pause on tab-hide/rotate, touch + keyboard input,
audio unlocked on first tap, loading bar — all per the Platform rules in Part A.

## Feel and polish (Phase 5)

- Squash on each bounce, sound pitch following ball speed.
- A short ball trail at high speed.
- Ball rattles around the cup before dropping.
- Small camera shake on hard wall hits; vibration on the cup drop (with an off switch).
- Models for the desk props (mug, stapler, pencil, paperclip bridge).

## Deferred shared-shell modules this game needs first

- InputLayer pointer position/drag extension (shared with Cursor Clash).
- SafeStorage, SeededRng, ObjectPool, BlobShadow (Phase 3).
- AudioManager, LifecyclePause, OrientationGate, LoadingScreen, ShellUI, Haptics (Phase 4).
