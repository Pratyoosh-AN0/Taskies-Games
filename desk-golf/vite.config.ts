import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const workspaceRoot = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  base: './',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      manifest: {
        name: 'Desk Golf',
        short_name: 'Desk Golf',
        description: '3D Miniclip-style mini golf across 9 multi-tier holes & 4 themes',
        start_url: './',
        display: 'standalone',
        orientation: 'any',
        theme_color: '#2fae7a',
        background_color: '#2fae7a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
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
        globPatterns: ['**/*.{js,css,html,png,webmanifest}'],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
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
        find: /^three$/,
        replacement: fileURLToPath(
          new URL('./node_modules/three/build/three.module.js', import.meta.url),
        ),
      },
    ],
  },
  server: {
    host: '127.0.0.1',
    port: 5190,
    strictPort: true,
    fs: {
      allow: [workspaceRoot],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4190,
    strictPort: true,
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 700,
  },
});
