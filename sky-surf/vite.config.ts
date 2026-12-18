import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

const workspaceRoot = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  base: './',
  resolve: {
    alias: [
      {
        find: /^@shell\/headless$/,
        replacement: fileURLToPath(new URL('../shared/shell/src/headless.ts', import.meta.url)),
      },
      {
        find: /^@shell\/three$/,
        replacement: fileURLToPath(new URL('../shared/shell/src/three.ts', import.meta.url)),
      },
      {
        find: /^@shell\/audio$/,
        replacement: fileURLToPath(new URL('../shared/shell/src/audio.ts', import.meta.url)),
      },
      {
        find: /^@shell\/platform$/,
        replacement: fileURLToPath(new URL('../shared/shell/src/platform.ts', import.meta.url)),
      },
      {
        find: /^@shell\/debug$/,
        replacement: fileURLToPath(new URL('../shared/shell/src/debug.ts', import.meta.url)),
      },
      {
        find: /^lil-gui$/,
        replacement: fileURLToPath(
          new URL('./node_modules/lil-gui/dist/lil-gui.esm.min.js', import.meta.url),
        ),
      },
      {
        find: /^three$/,
        replacement: fileURLToPath(
          new URL('./node_modules/three/build/three.module.js', import.meta.url),
        ),
      },
    ],
  },
  server: {
    host: '127.0.0.1',
    port: 5191,
    strictPort: true,
    fs: {
      allow: [workspaceRoot],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4191,
    strictPort: true,
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
