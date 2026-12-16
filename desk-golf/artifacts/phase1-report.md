# Desk Golf — Phase 1 (Feel) report

Generated 2026-12-16. Covers the Phase 1 seams: a flat felt rectangle with
drag-aim, shoot, rolling, wall bounces, the cup and a stroke count. Holes,
obstacles, moving parts, par solver, scorecard and the phone shell are **not**
implemented — they live in `DESIGN.md` for later phases.

## Acceptance status

| Area | Result |
|---|---|
| Build (`tsc && vite build`) | Pass, 219 ms |
| Unit + browser tests | **12/12 pass** |
| Sink in under three tries | Sinks on the first shot (tested) |
| Ball never passes through a wall at top speed | Verified (sim invariant) |
| Phase 2 started | No |

## Build size (under 3 MB target)

| Asset | Raw | Gzip |
|---|---|---|
| `dist/index.html` | 0.75 kB | 0.45 kB |
| `dist/assets/*.css` | 0.32 kB | 0.21 kB |
| `dist/assets/*.js` | 536.92 kB | 136.19 kB |

Total gzip payload ≈ **136 kB**, comfortably under the 3 MB budget. The JS bundle
is a single Three.js chunk (the informational ">500 kB after minification" notice
is left as-is; code-splitting arrives with models/audio in later phases).

## Commands

From `desk-golf/`:

- `npm install` — pinned deps (three 0.184.0, vite 8.0.13, typescript 6.0.3, @playwright/test 1.60.0).
- `npm run build` — type-check then production bundle.
- `npm test` — Playwright on port 5190 (node-sim, desktop-chrome 1280×720, mobile-landscape 844×390).

## Test results

```
12 passed (12.7s)
```

- **fixed-loop.spec.ts (2):** interpolation alpha always in `[0, 1)` at 120 Hz;
  oversized-frame clamp resets the backlog.
- **golf.spec.ts (8):** tee reset, shoot direction + max-speed clamp, rolling
  slowdown to stop, wall bounce at 75%, **no wall pass-through at top speed**
  (3000 steps, bounds asserted every step), slow-ball capture snapping to the cup,
  fast-ball lip-out, re-shoot after stop.
- **phase1.spec.ts (2, desktop + mobile):** canvas fills viewport, no console/page
  errors, dead-zone tap fires no shot, drag-aim shows a live aim indicator, a
  full drag sinks the ball on the first try with stroke count 1, Space/R restarts
  the hole, and a second sink confirms re-playability.

## Feel verification

- **Drag-aim:** drag is resolved from a ray-plane intersection against the felt,
  so aim direction and power track the pointer in world space, independent of
  screen resolution. The aim arrow and power ring shift green → red with pull.
- **Opposite-direction shot:** pulling back (toward the near wall) launches the
  ball toward the cup, exactly as specced ("the ball goes opposite to the drag").
- **Dead zone:** a tap (zero pull) is inside the 0.2-unit dead zone and cancels
  the shot.
- **Rolling / bounce / stop:** constant 2.2 u/s² slowdown, 0.75 wall restitution,
  0.15 u/s stop threshold, all asserted at the 120 Hz fixed step.
- **Swept-collision guarantee:** Phase 1 clamps inside the axis-aligned felt
  exactly, so the ball cannot tunnel through a wall at any speed; Phase 2
  generalizes this to swept circle-vs-segment.

## Screenshots

- `artifacts/phase1-aim-desktop.png`, `artifacts/phase1-aim-mobile-landscape.png` — live aim indicator mid-drag.
- `artifacts/phase1-desktop.png`, `artifacts/phase1-mobile-landscape.png` — ball holed in the cup.

## Known limitations (accepted for Phase 1)

- Single flat course, no walls-as-books/mug/stapler/ink props, no scorecard or
  par, no audio or loading bar, no rotate prompt — all Phase 2+.
- No moving-obstacle collision yet (nothing moves in Phase 1).

## Final enjoyment call

Phase 1 is ready for the developer to play and make the final call on whether a
new player can line up and sink a putt in under three tries, and whether the
drag-aim feels right. No Phase 2 work has started.
