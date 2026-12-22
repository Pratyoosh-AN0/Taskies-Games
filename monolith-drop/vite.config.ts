import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const shellSrc = path.resolve(__dirname, '../shared/shell/src');
const threeEntry = path.resolve(__dirname, 'node_modules/three');

export default defineConfig({
  base: './',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      manifest: {
        name: 'Monolith Drop',
        short_name: 'Monolith',
        description: 'Multi-layer 3D metallic tumbling puzzle',
        start_url: './',
        display: 'standalone',
        orientation: 'any',
        theme_color: '#110e14',
        background_color: '#110e14',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,png,woff2,webmanifest}'],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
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
