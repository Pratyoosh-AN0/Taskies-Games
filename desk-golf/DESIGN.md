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

Full screen, **adaptive orientation** (`manifest.orientation: "any"` — seamlessly playable in both portrait `390×844` and landscape `844×390`, with no blocking `OrientationGate`), unified pause coordinator (`'user' | 'hidden' | 'blur' | 'contextlost'`), touch + keyboard input, audio unlocked on first tap, mute & haptics toggles, loading bar, `AdaptiveDpr` (`[1, 2]`), and PWA/offline caching via `vite-plugin-pwa`.

## Feel, juice & attractive procedural audio (Phase 5)

- **Physical rolling spin & shear-free impact squash (`BallView.ts`):** `rotateOnWorldAxis` rolling spin on the inner dimpled sphere; damped elastic squash-and-stretch on a separate outer `squashPivot` aligned to the impact normal (skipped under `prefers-reduced-motion`).
- **Pre-warmed high-speed ball trail (`BallView.ts`):** Single preallocated `InstancedMesh` of 20 fading beads (warmed at scale `0` on init, emitted above `6.5 u/s`, cleared on reset/ink/hole swap).
- **Cup rim spiral rattle (`GolfSim.ts` + `Game.ts`):** Smooth `0.28 s` sinking phase — decaying rim spiral (`0.08 u -> 0`) over the first `0.12 s` synced to `playCupRattle()`, then clean vertical drop to `cupY - sinkDepth` and hard lock (`x = prevX = cup.x`, `z = prevZ = cup.z`, `vx = vy = vz = 0`) for zero post-hole jitter.
- **Impact camera shake & tactile haptics (`CameraRig.ts` + `Game.ts`):** Subtle trauma-based shake on hard impacts (`impactSpeed > 7.5 u/s`, skipped under `prefers-reduced-motion`, zeroed immediately on drag-aim start); optional vibration patterns via `@shell/platform` `Haptics` (`desk-golf:v1:haptics`).
- **Studio-grade procedural Web Audio (`src/audio/SoundFx.ts`):**
  - Built on `@shell/audio` `AudioManager` (`desk-golf:v1:muted`), unlocking `'suspended'`/`'interrupted'` contexts on first gesture.
  - Master `DynamicsCompressorNode`, single preallocated reusable noise buffer, and single preallocated `~0.35 s` stereo room `ConvolverNode` impulse response (`~18%` wet reverb send — zero per-event `AudioBuffer` allocations).
  - `>= 40 ms` per-cue cooldown, `onended` disconnect on all one-shot nodes, subtle `StereoPannerNode` panning by ball X, and `±5%` pitch jitter.
  - Velocity-scaled, theme-aware cues: soft wooden `playAimTick`, 3-layer acoustic `playPutt`, persistent filtered turf roll whisper (`updateRollAudio`), theme-tinted `playWallBounce`, 3-partial ceramic `playMugBounce`, `playGateBounce`, `playDropLand`, elastic `playBoost`, `playInkSplash` + bubbles, plastic `playCupRattle`, `playCupDrop` with marimba/harp fanfare (`Ace` maj9 arpeggio, `Birdie` triad, `Par` chime, `Bogey` cadence), whisper-quiet `setThemeAmbience` air bed, and crisp `playUiClick`.
- Models for the desk props (mug, stapler ramp, spinning pencil gate, elevated bridge).

## Deferred shared-shell modules this game needs first

- InputLayer pointer position/drag extension (shared with Cursor Clash).
- SafeStorage, SeededRng, ObjectPool, BlobShadow (Phase 3).
- AudioManager, LifecyclePause, OrientationGate, LoadingScreen, ShellUI, Haptics (Phase 4).
