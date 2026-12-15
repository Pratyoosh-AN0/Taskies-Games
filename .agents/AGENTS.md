# Three.js Games Workspace Rules

Follow these workspace-wide rules for every game built in this directory:

## 1. Multi-Game Layout
- Keep every game isolated in its own subfolder (e.g., `./<game-slug>/`) with its own `package.json`, assets, and build configuration.
- Do not scaffold game source files into the workspace root folder.

## 2. Strict Single-Player
- Build strictly single-player games with no multiplayer networking, lobbies, or backend accounts.
- Persist scores, unlocks, and settings locally via `localStorage`.

## 3. Browser-First (PC + Mobile Web)
- Deliver a single web build targeting desktop browsers (keyboard/mouse) and mobile browsers (iOS Safari and Android Chrome) — no native app wrappers (Capacitor/Electron) unless explicitly requested.
- Route all actions through a unified input layer with responsive touch controls (virtual joystick, drag, or tap/swipe), visible on-screen affordances, `touch-action: none` on the canvas, and `env(safe-area-inset-*)` HUD padding.

## 4. Mobile Screen Orientation
- Declare each game's orientation mode upfront.
- Default to **adaptive framing** across both portrait and landscape by dynamically recalculating camera aspect ratio and FOV on `resize` and `orientationchange` so playable bounds never clip.
- Only lock to portrait-first or landscape-first when core mechanics require it, and provide a clean rotate-device overlay if the wrong orientation is detected.

## 5. PWA & Offline Support
- Configure every game as an installable Progressive Web App with a valid `manifest.webmanifest` (`display: "standalone"`, app icons, theme/background colors), mobile viewport meta tags (`viewport-fit=cover`, `apple-mobile-web-app-capable`), and a service worker (e.g., via `vite-plugin-pwa`) that precaches the built bundle and local assets for smooth home-screen launch and offline play.

## 6. Mobile-First Performance
- Cap `pixelRatio` at `2`.
- Use `InstancedMesh` and object pooling for repeated entities.
- Keep post-processing lightweight on mobile viewports.
- Unlock Web Audio cleanly on the first tap or keypress.

## 7. Addictive Replayability
- Every game needs a tight 30–120 second escalating core loop, zero-latency one-tap/key instant restart, tactile feedback (hit-stop, camera shake, particles, procedural Web Audio), and local meta-progression or high-score chase.

## 8. Dual-Viewport QA
- Always verify desktop (`1280x720`), mobile portrait (`390x844`), and mobile landscape (`844x390`, when adaptive).
- Confirm PWA manifest and service worker registration succeed without console errors before marking a game done.
