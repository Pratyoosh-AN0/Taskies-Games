import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      manifest: {
        name: 'Jelly Drop',
        short_name: 'JellyDrop',
        description: 'Singleplayer 3D physics jelly merge game',
        start_url: './',
        display: 'standalone',
        orientation: 'any',
        theme_color: '#B8E8FC',
        background_color: '#B8E8FC',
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
        ignoreURLParametersMatching: [/^daily$/, /^seed$/],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  resolve: {
    alias: {
      '@shell/headless': fileURLToPath(new URL('../shared/shell/src/headless.ts', import.meta.url)),
      '@shell/three': fileURLToPath(new URL('../shared/shell/src/three.ts', import.meta.url)),
      '@shell/audio': fileURLToPath(new URL('../shared/shell/src/audio.ts', import.meta.url)),
      '@shell/platform': fileURLToPath(new URL('../shared/shell/src/platform.ts', import.meta.url)),
      three: fileURLToPath(new URL('./node_modules/three', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5192,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4192,
    strictPort: true,
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
