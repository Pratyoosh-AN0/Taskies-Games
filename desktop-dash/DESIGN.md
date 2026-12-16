# Desktop Dash — Phase 2–3 design blueprint

Status: roadmap only. None of this is implemented in Phase 1. Phase 1 ships the
reactive variable-jump movement, Slam, `applyImpulse(dvx, dvy, overrideVy)` and
`boostVx` decay seams that these systems will build on.

## Physics obstacles

- **Springboards** — upward launch pads; a Slam landing receives a Super-Bounce.
  Built on `applyImpulse(..., overrideVy = true)` and `justSlammed`.
- **Torque-driven tilting seesaw planks** — pivoted planks that rotate under the
  player's landing/weight and throw the player depending on where they land.
- **Gravity-dropping crumbling tiles** — tiles that start falling a short moment
  after the player touches them.
- **Momentum boost ramps** — horizontal accelerators feeding `boostVx`.
- **Bouncing rolling desk props** — moving props that collide with and bounce the
  player without ending the run.

## 1-Charge Zone Checkpoints

- Physical checkpoint flags placed roughly every **320 units**.
- Touching a flag grants **one Second-Wind respawn** at that checkpoint and
  resets the multiplier to **1×**.
- Dying twice before reaching the next checkpoint ends the run.

## Difficulty and addictiveness

- **Speed ramp:** 8 → 14 units/s.
- **Split risk-reward paths.**
- **Sub-150 ms instant restart.**
- **Near-Miss Flow Multiplier:** 1× → 5×.
- **3D Personal-Best distance flag** placed on the course.
- **Overdrive burst bar.**
