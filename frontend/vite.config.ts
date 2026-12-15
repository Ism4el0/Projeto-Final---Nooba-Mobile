import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'prompt',
    includeAssets: ['icon.svg', 'icon-192.png', 'icon-512.png'],
    manifest: {
      name: 'NOOBA — Núcleo de Otorrino da Bahia', short_name: 'NOOBA',
      description: 'Aplicativo oficial NOOBA para consultas e resultados.',
      lang: 'pt-BR', start_url: '/', scope: '/', display: 'standalone',
      theme_color: '#891d41', background_color: '#faf7f8',
      icons: [
        { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
      runtimeCaching: [],
      navigateFallback: 'index.html',
      navigateFallbackDenylist: [/^\/api(?:\/|\?|$)/],
      cleanupOutdatedCaches: true
    },
    devOptions: { enabled: false }
  })]
})
