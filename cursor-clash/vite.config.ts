import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const shellSrc = path.resolve(__dirname, '../shared/shell/src');
const threeEntry = path.resolve(__dirname, 'node_modules/three');

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@shell/headless': path.join(shellSrc, 'headless.ts'),
      '@shell/three': path.join(shellSrc, 'three.ts'),
      '@shell/audio': path.join(shellSrc, 'audio.ts'),
      '@shell/platform': path.join(shellSrc, 'platform.ts'),
      '@shell/debug': path.join(shellSrc, 'debug.ts'),
      three: threeEntry,
    },
  },
  server: {
    port: 5194,
    strictPort: true,
    host: true,
    fs: {
      allow: [path.resolve(__dirname, '..')],
    },
  },
  preview: {
    port: 4194,
    strictPort: true,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
  },
});
