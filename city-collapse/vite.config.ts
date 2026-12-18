import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@shell/headless': fileURLToPath(new URL('../shared/shell/src/headless.ts', import.meta.url)),
      '@shell/platform': fileURLToPath(new URL('../shared/shell/src/platform.ts', import.meta.url)),
      '@shell/three': fileURLToPath(new URL('../shared/shell/src/three.ts', import.meta.url)),
      three: fileURLToPath(new URL('./node_modules/three', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5193,
    strictPort: true,
    fs: {
      allow: [fileURLToPath(new URL('..', import.meta.url))],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4193,
    strictPort: true,
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
