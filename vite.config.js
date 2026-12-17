import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  build: { target: 'es2022' },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false, // o registro é feito em src/main.jsx
      manifest: false, // usa public/manifest.webmanifest
      workbox: {
        globPatterns: ['**/*.{html,js,mjs,css,json,png,pdf,woff2,webmanifest}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024, // a tabela de pautas tem ~2 MB
      },
    }),
  ],
})
