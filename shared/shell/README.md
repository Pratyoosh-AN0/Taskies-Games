# Taskies shared game shell

Build-time source shared by the Taskies 3D games. Each game keeps its own
`package.json`, Vite config and bundle; nothing here is fetched across games at
runtime. Files are created once and imported through the `@shell` aliases. The
folder's minimal `package.json` sets only `"type": "module"` (no dependencies or
scripts) so Node and Playwright treat the sources as ESM; there is no root
package and no shared install.

## Entry points

- `@shell/headless` (`src/headless.ts`): `FixedLoop` and `InputLayer`. Strictly
  zero `three` imports, so Node unit tests can import them without evaluating
  WebGL or Three.js code.
- `@shell/three` (`src/three.ts`): `createRenderer`, `resizeRenderer` and
  `disposeObject3D`. This is the only entry that imports `three`.

Consumers resolve `three` through their own installation (Vite alias + TS
`paths`); there is no root package and no shared `node_modules`.

## Modules built in Desktop Dash Phase 1

| Module | File | Purpose |
|---|---|---|
| `FixedLoop` | `core/FixedLoop.ts` | Fixed-timestep accumulator, interpolated render alpha in `[0, 1)`, pause/resume, time scale, perf samples. Drops backlog when the substep cap is hit. |
| `InputLayer` | `input/InputLayer.ts` | Multi-pointer + keyboard latched actions, preallocated pointer ID/startY arrays, swipe-down gestures, final-release `up`. |
| Renderer helpers | `core/Renderer.ts` | WebGL renderer factory (sRGB, optional tone mapping/shadows) and DPR-capped resize. |
| `disposeObject3D` | `util/dispose.ts` | Fresh traversal disposing geometries, materials and material textures. |

## Deferred modules

| Module | First needed |
|---|---|
| GameFlow (menu/play/pause/game over/restart) | Phase 2 / Phase 4 |
| SafeStorage, SeededRng, ObjectPool, BlobShadow | Phase 3 |
| AudioManager, LifecyclePause, OrientationGate, PWA config, LoadingScreen/AssetLoader, ShellUI, AdaptiveDpr, Haptics, full GestureGuards/Viewport | Phase 4 |
| InstancedBatchManager | Phase 3 / first reuse by Cursor Clash |
| DebugGui (lil-gui, dev-only) | Phase 6 |
| InputLayer pointer position/drag extension beyond slam | Desk Golf / Cursor Clash |

## Typical consumer setup

```ts
// vite.config.ts
resolve: {
  alias: {
    '@shell/headless': fileURLToPath(new URL('../shared/shell/src/headless.ts', import.meta.url)),
    '@shell/three': fileURLToPath(new URL('../shared/shell/src/three.ts', import.meta.url)),
    three: fileURLToPath(new URL('./node_modules/three', import.meta.url)),
  },
}
```

```jsonc
// tsconfig.json (no baseUrl)
"paths": {
  "@shell/headless": ["../shared/shell/src/headless.ts"],
  "@shell/three": ["../shared/shell/src/three.ts"],
  "three": ["./node_modules/@types/three"],
  "three/*": ["./node_modules/@types/three/*"]
}
```
