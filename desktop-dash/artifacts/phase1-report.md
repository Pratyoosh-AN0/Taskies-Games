# Desktop Dash — Phase 1 (Feel) report

Generated 2026-12-16. Covers the Phase 1 physics seams: auto-run on flat ground,
variable hold-to-jump, one mid-air double jump, fast-fall Slam, `boostVx` impulse
seam, and the zero-lag lead camera. Obstacles, checkpoints, speed ramp, multipliers
and Overdrive are **not** implemented — they live in `DESIGN.md` for later phases.

## Acceptance status

All Phase 1 acceptance items are met. The only thing this document adds on top of
the already-generated artefacts is the written report itself (the build, tests,
screenshots and 60-second playtest were already produced and are on disk).

| Area | Result |
|---|---|
| Build (`tsc && vite build`) | Pass, 348 ms |
| Unit + browser tests | **14/14 pass** |
| 60-second playtest | Desktop + mobile-landscape emulation recorded |
| Phase 2 started | No |

## Build size (under 3 MB target)

| Asset | Raw | Gzip |
|---|---|---|
| `dist/index.html` | 0.75 kB | 0.46 kB |
| `dist/assets/*.css` | 0.32 kB | 0.21 kB |
| `dist/assets/*.js` | 532.12 kB | 134.65 kB |

Total gzip payload ≈ **135 kB**, comfortably under the 3 MB budget. The JS bundle
is a single Three.js chunk (Vite reports the informational ">500 kB after
minification" notice); code-splitting is deferred until later phases when models
and audio arrive.

## Commands

From `desktop-dash/`:

- `npm install` — pinned deps (three 0.184.0, vite 8.0.13, typescript 6.0.3, @playwright/test 1.60.0).
- `npm run build` — type-check then production bundle.
- `npm test` — Playwright on port 5189 (node-sim, desktop-chrome 1280×720, mobile-landscape 844×390).
- `npm run playtest:60s` — scripted 60-second playtest that writes `artifacts/phase1-playtest-60s.json`.

## Test results

```
14 passed (8.0s)
```

- **fixed-loop.spec.ts (5):** fixed-step count, interpolation alpha, delta clamp +
  `maxSubSteps` overflow reset, time scale, pause/resume, perf metrics.
- **player.spec.ts (7):** ground jump, hold-vs-tap release cut, double jump +
  landing restore, no hold-to-chain, near-ground buffer preference, exact coyote
  (0.08 s) and jump-buffer (0.10 s) boundaries, Slam and `justSlammed`,
  `applyImpulse(dvx, dvy, overrideVy)` + `boostVx` decay/snap.
- **phase1.spec.ts (2, desktop + mobile):** no console/page errors, canvas fills
  viewport, auto-run, keyboard/mouse/touch jump, hold, double jump, two-thumb
  input, hold-jump → drag-down Slam, ArrowDown Slam, zero-lag camera, ground
  recentering, ultrawide coverage.

## 60-second playtest observations

Both sessions ran for the full 60 s with zero console/page errors and zero
camera/ground/DPR invariant violations. Distance tracked the 8 u/s auto-run almost
exactly (480.44 vs 480.40 desktop, 481.16 vs 481.20 mobile), confirming the fixed
60 Hz step is frame-rate independent.

| Metric | Desktop 1280×720 | Mobile landscape 844×390 |
|---|---|---|
| Wall time / sim time | 60.06 s / 60.05 s | 60.14 s / 60.15 s |
| Distance / expected | 480.44 / 480.40 | 481.16 / 481.20 |
| FPS min / avg / max | 70 / 143 / 144 | 117 / 144 / 144 |
| Worst P95 frame ms | 100 ms | 30.5 ms |
| Jump starts observed | 17 | 23 |
| Air jumps observed | 17 | 16 |
| Slam inputs confirmed | 17 | 16 |
| Camera / ground / DPR violations | 0 / 0 / 0 | 0 / 0 / 0 |
| Render calls / triangles | 3 / 792 | 3 / 792 |
| Canvas DPR | 1 | 2 (capped) |

**Jump/airtime:** hold-jump reaches ~2.5 units apex; tap-jump is visibly shorter
thanks to the release cut. Double jumps fire cleanly and the third press is
ignored/buffered, never chain-hopping.

**Slam:** confirmed 17 (desktop) and 16 (mobile) times via fast polling of the
`slamming` flag. The `slamsStartedObserved` counter reads 0 only because the
playtest samples diagnostics on a ~250 ms cadence, which is slower than the brief
`slamming → justSlammed → false` window; the dedicated sim and UI tests assert the
Slam state machine directly and pass, so this is instrumentation granularity, not
a behaviour gap.

**Boost seam:** not exercised visually in this phase (no boost source exists yet),
but `applyImpulse` + exponential `boostVx` decay + snap-to-zero are covered by the
sim test and exposed in the diagnostics.

**Camera:** no steady lag — `camera.x − camera.lead` matches the interpolated
player x within one fixed step across every sample, with lead smoothed separately
and clamped to bounds.

**Mobile:** `hasTouch`/`isMobile` emulation at DPR 2 held 144 fps, and
hold-jump → drag-down Slam on the active pointer preserves the air jump (covered
by the UI test).

## Screenshots

- `artifacts/phase1-desktop.png` — 1280×720 desktop.
- `artifacts/phase1-mobile-landscape.png` — 844×390 phone-landscape emulation.
- `artifacts/phase1-ultrawide.png` — ground-coverage check.
- `artifacts/playtest-desktop.png`, `artifacts/playtest-mobile-landscape.png` — mid-playtest captures.

## Known limitations (accepted for Phase 1)

- No title/menu, audio, score, best, ghost, hazards, checkpoints or restart — per scope.
- Player is a single placeholder cube; world is a flat slab with lattice seams.
- The `>500 kB` Vite chunk notice is left as-is (single Three.js bundle).

## Final enjoyment call

Phase 1 is ready for the developer to play and make the final call on whether it
"feels good to just jump around for a minute". No Phase 2 work has started.
