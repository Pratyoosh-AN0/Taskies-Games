# Sky Surf — Phase 1 & Phase 2 Technical Plan

---

# Phase 1: "Surf Feel Prototype"

## 1. Project Isolation, Ports & Workspace Rules
- **Isolated Game Folder**: `./sky-surf/` with its own `package.json`, `vite.config.ts`, `tsconfig.json`, `playwright.config.ts`, `index.html`, `.gitignore`, and `src/`.
- **Strict Isolation**: Zero edits to `./tabletop-siege/`, `./desk-golf/`, or `./desktop-dash/`. Zero Git writes and zero branch switches.
- **Ports**:
  - Dev server: `5191` (`strictPort: true`)
  - Preview server: `4191` (`strictPort: true`)
- **Shared Shell Reuse**: Imports `../shared/shell/` via Vite/TS aliases (`@shell/headless`, `@shell/three`, `@shell/platform`, `@shell/audio`, `@shell/debug`).
- **Orientation & Mobile Readiness**:
  - **Landscape-first** (`844×390` mobile landscape, `1280×720` desktop) with adaptive FOV/aspect recalculation on `resize` and `orientationchange`, plus `@shell/platform` `OrientationGate` rotate-device overlay if portrait is detected.
  - `touch-action: none` on `<canvas>`, `viewport-fit=cover`, `apple-mobile-web-app-capable`, and `env(safe-area-inset-*)` HUD padding.
  - `pixelRatio` capped at `2` via `@shell/three` `createRenderer` / `resizeRenderer`.
- **Workflow Hygiene**:
  - Keep `test-results/` for routine Playwright PNGs (gitignored in `sky-surf/.gitignore`).
  - Copy/move this plan into `sky-surf/` once `./sky-surf/` is scaffolded.

---

## 2. Single-Source Ramp Geometry & Headless 120 Hz Physics (`src/data/rampGeometry.ts`, `src/sim/SurfSim.ts`)
- **Single-Source Ramp Geometry (`src/data/rampGeometry.ts`)**:
  - Pure TypeScript generator (zero `three` or DOM imports) shared by both `SurfSim` (physics triangles + forward spine tangent) and `WorldView` (rendered wedge meshes) so collision and visuals match identically.
  - Derives ramp half-width mathematically from `height` and `slopeDeg`:
    $$\text{halfWidth} = \frac{\text{height}}{\tan(\text{slopeDeg})}$$
  - Outputs exact wedge vertices, face normals, spine tangent vector, and world-space length for UV tiling.
- **Zero External Physics / Zero `three` or DOM Imports (`src/sim/SurfSim.ts`)**:
  - Deterministic simulation stepped at `120 Hz` (`dt = 1/120 s`) via `@shell/headless` `FixedLoop`.
  - **Strict Step Order** (eliminates ramp micro-bounce):
    1. `Gravity + AirAccelerate` (update velocity)
    2. `Integrate` (advance `prevPos -> currPos`)
    3. `Substepped Collision & Zero-Friction Projection (restitution = 0)` (up to 3 depenetration passes per substep)
- **Player Collider & Zero-Friction Slope Projection**:
  - Sphere collider (`radius = 0.55 m`) vs `WedgeRamp` primitives (`48°–55°` slope angle) with broadphase AABB + iterative closest-point depenetration for snag-free ramp transitions.
  - When colliding with a surfable ramp normal (`0.15 < n.y < 0.72`) and `v · n < 0`, project out the normal component with zero surface friction (`restitution = 0`):
    $$v' = v - (v \cdot n)\,n$$
- **Accessible Source-Style `AirAccelerate`**:
  - `wishSpeed = min(|wishVel|, AIR_SPEED_CAP)`
  - `addSpeed = wishSpeed - (v_xz · wishDir)`
  - If `addSpeed > 0`: `v_xz += min(AIR_ACCELERATE * dt * wishSpeed, addSpeed) * wishDir`
- **Swept Boost-Ring Trigger & Course Entities**:
  - `BoostRing`: Tests the **swept segment (`prevPos -> currPos`)** against the ring trigger volume (segment-vs-disc/cylinder/sphere intersection) so high-speed (`56+ m/s`, i.e. `1400+ u/s`) passes never tunnel through rings; applies forward + upward velocity impulse with a `0.6 s` per-ring cooldown.
  - `StagePad`: Walkable flat start, checkpoint, and finish pads (`n.y >= 0.72`) with gentle ground damping.
  - `KillPlane`: Falling below `y < killY` triggers an instant `<150 ms` reset to the active stage's spawn pad.
- **Speed Scale**: `1 m/s = 25 u/s` display conversion so Three.js world coordinates stay compact while the HUD reads classic `300 → 1400+ u/s`.

---

## 3. State-Split Steering & Dynamic Camera (`src/input/SurfInput.ts`, `src/view/CameraRig.ts`)
- **State-Split Steering**:
  - **Pointer Lock ON (desktop)**: Mouse owns `yaw` / `pitch`; `A`/`D` (or `ArrowLeft`/`ArrowRight`) is pure sideways `wishDir` strafe.
  - **Pointer Lock OFF (keyboard-only / mobile touch-drag)**:
    - While **AIRBORNE**: Horizontal input turns `yaw` + synced sideways `wishDir` strafe.
    - While **ON A SURF RAMP**: Horizontal input carves up/down the ramp face while `yaw` gently soft-aligns along the ramp's forward spine tangent (never steering the player's nose over the spine).
  - **Grounded Pad Movement (`W` + `Space`)**: Strictly restricted to grounded flat `StagePad` (`n.y >= 0.72`); `W` is ignored while surfing or airborne so holding `W` never ruins surf momentum.
- **Desktop & Mobile Controls**:
  - Desktop: Immediate `A`/`D` or `Left`/`Right` steering on load (no click required); optional click-to-Pointer-Lock mouse look (`Esc` releases cleanly); `R` instant `<150 ms` reset; `C` toggle between First-Person and Tight 3rd-Person chase camera (with stylized glowing orb/glider in 3rd-person).
  - Mobile (`844×390` landscape): Single-finger horizontal touch-drag anywhere on canvas (ignoring `[data-ui-control]`) + minimal top-right Restart button (`>= 44×44 px`, `data-ui-control="true"`).
- **Dynamic Camera Feel**:
  - Smoothly damped roll banking (`±12°–16°`) driven by active ramp normal and carve input.
  - Speed-linked FOV (`78° → 102°`) recalculated cleanly on `resize`/`orientationchange`.

---

## 4. Playable 3-Stage Surf Test Course, Render Budget & HUD (`src/data/course.ts`, `src/view/WorldView.ts`, `src/ui/Hud.ts`)
- **Visual Direction (`surf_utopia` / `surf_kitsune` readability)**:
  - Gradient sky dome, crisp directional sun + hemisphere fill light, high-contrast ramps with glowing neon spine trim, procedural directional chevron textures, emissive boost rings, and distinct stage pads.
- **Render Budget & UV Scaling**:
  - **Draw-call cap `<= 20`**: Merge/batch static ramp bodies, spine trims, and stage pads into single draw calls; render boost rings via `InstancedMesh`.
  - **World-space UV tiling**: Tile chevron UVs by world-space ramp length so surface markings give crisp, consistent speed perception regardless of ramp length.
- **3-Stage Escalating Layout**:
  1. **Stage 1 — "First Glide"**: Wide `50°` starter wedge ramp → boost ring → landing pad.
  2. **Stage 2 — "Sky Switch"**: Left-to-right `52°` air-strafe ramp transfer → boost ring → checkpoint pad.
  3. **Stage 3 — "Apex Curve"**: High-speed `54°` S-curve ramp chain → launch ramp → finish pad.
- **Minimal HUD**: Speed (`u/s`), Run Timer (`MM:SS.ms`), Stage (`1 / 3`), and top-right Restart button.

---

## 5. Phase 1 Verification & Live Playtest Plan
- **Headless Simulation Tests (`tests/sim/surf-sim.spec.ts`, `node-sim`)**:
  - Zero `three` or DOM imports in `SurfSim.ts` and `rampGeometry.ts`.
  - `halfWidth === height / tan(slopeDeg)` consistency.
  - Zero-friction slope projection (no micro-bounce), `AirAccelerate` speed gain, state-split steering (`W` ignored in air/on ramp), swept boost-ring collision at `56+ m/s`, 3-stage progression, and `<150 ms` deterministic reset.
- **Browser UI & Viewport Tests (`tests/ui/phase1.spec.ts`)**:
  - Run on `desktop-chrome` (`1280×720`) and `mobile-landscape` (`844×390`).
  - Assert zero console/page errors, non-blank canvas, draw calls `<= 20`, keyboard steering, `C` camera toggle, `R` reset, mobile touch-drag steering, and Restart button `>= 44×44 px`.
  - Save screenshots to `test-results/`.
- **Live Playtest Server**:
  - Launch `npm run dev -- --host --port 5191` and print Desktop (`http://localhost:5191/`) + Wi-Fi Phone (`http://<LAN-IP>:5191/`) URLs.

---
---

# Phase 2: "Speedrun Flow, Juice & Course Polish"

## 1. PB Ghost Replay & Live Split Timers (`src/sim/GhostRecorder.ts`, `src/sim/SplitTracker.ts`, `src/view/GhostView.ts`)
- **Headless Ghost Recording (`GhostRecorder.ts`)**:
  - Records `{ t, x, y, z, yaw }` samples at `20 Hz` during uninterrupted full-course runs (Stage 1 → Stage 3).
  - Persists the Personal Best (PB) run and per-stage split times in `localStorage` via `@shell/headless` `SafeStorage` (with JSON shape validation and in-memory fallback).
  - Render-time linear/yaw-shortest-angle interpolation between adjacent `20 Hz` samples for silky 60/120 fps playback.
- **Live Split Delta Banner (`SplitTracker.ts`, `Hud.ts`)**:
  - Records elapsed time at each `StagePad` crossing and compares against the saved PB split:
    - Ahead of PB: green/gold delta (e.g., `-0.42s`)
    - Behind PB: coral/red delta (e.g., `+0.18s`)
- **Ghost View (`GhostView.ts`)**:
  - Lightweight 1–2 draw-call holographic translucent orb/glider runner (`depthWrite: false`, additive rim glow) toggled on/off from the HUD.

---

## 2. Procedural Web Audio & Speed Soundscape (`src/game/SoundFx.ts` via `@shell/audio`)
- **Clean Unlock & Persisted Mute**: Uses `@shell/audio` `AudioManager` to unlock `AudioContext` on first tap/keypress and persist mute state in `SafeStorage`.
- **Dynamic Speed & Contact Soundscape**:
  - Filtered noise + subtle harmonic wind/rail hum whose gain and bandpass cutoff scale smoothly with player speed (`300 → 1400+ u/s`) and ramp-contact state.
- **Procedural Event Cues**:
  - Crisp boost-ring synth chord, ramp touchdown whoosh, PB split chime, finish fanfare, and instant reset tick.

---

## 3. Tactile Game Feel & Speed VFX (`src/view/SpeedVfx.ts`, `CameraRig.ts`)
- **Peripheral Speed Streaks**: Pooled/instanced streaks around screen edges that fade in above `650 u/s` without cluttering the center sightline.
- **Carve Sparks & Boost-Ring Bursts**: Preallocated `@shell/headless` `ObjectPool` + `@shell/three` `InstancedBatchManager` for high-speed ramp carve sparks and boost-ring burst particles (zero runtime allocations).
- **Camera & Haptics**:
  - Subtle boost FOV kick (`+4°` decaying over `0.25 s`) + micro camera trauma on boost/landing.
  - Optional `@shell/platform` `Haptics` pulse on boost rings, stage pads, and finish (mobile).

---

## 4. Replayability, Finish Flow & Dev Tuning (`src/ui/FinishOverlay.ts`, `src/ui/Hud.ts`, `src/debug/TuningPanel.ts`)
- **Full-Run Time Trial vs. Stage Practice**:
  - Keys `1` / `2` / `3` (or compact HUD stage selector) jump directly to any stage for practice; PB recording and ghost saving are strictly gated to uninterrupted full Stage 1 → Stage 3 runs.
- **Finish Summary Overlay (`FinishOverlay.ts`)**:
  - Displays Final Time, PB Delta (or `NEW PB!`), Top Speed (`u/s`), and Stage 1–3 Split breakdown, with one-tap / `R` instant restart (`<150 ms`).
- **HUD Controls**:
  - Mute toggle and Ghost toggle buttons (`>= 44×44 px`, `data-ui-control="true"`).
- **Dev-Only Tuning Panel (`TuningPanel.ts`)**:
  - Uses `@shell/debug` `DebugGui` (lazy-loaded in dev only, tagged `data-ui-control`) to expose `gravity`, `airAccelerate`, `airSpeedCap`, `boostImpulse`, and `fovRange` sliders for live feel tuning.

---

## 5. Phase 2 Render Budget & Verification
- **Render Budget**: Keep total scene draw calls `<= 28` (Phase 1 `<= 20` + ghost runner + instanced speed streaks/sparks).
- **Headless Tests (`tests/sim/phase2.spec.ts`, `node-sim`)**:
  - Ghost serialization/deserialization round-trip via `SafeStorage`, `20 Hz` sample interpolation accuracy, split delta math, and PB gating (practice jumps must not overwrite full-run PB).
- **Browser UI & Viewport Tests (`tests/ui/phase2.spec.ts`)**:
  - Run on `desktop-chrome` (`1280×720`) and `mobile-landscape` (`844×390`).
  - Assert split banner rendering, Finish Summary overlay + instant `R` / tap restart, HUD Mute & Ghost button hit-targets `>= 44×44 px`, draw calls `<= 28`, and zero console/page errors.
  - Capture screenshots in `test-results/`.
