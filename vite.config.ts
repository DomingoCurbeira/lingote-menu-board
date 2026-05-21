import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'lingote-192.png', 'lingote-512.png'],
      manifest: {
        name: 'El Lingote Español - Menu Board',
        short_name: 'LingoteBoard',
        description: 'Digital Menu Board Premium para El Lingote Español',
        theme_color: '#0F0F0F',
        background_color: '#0F0F0F',
        display: 'standalone',
        orientation: 'landscape',
        icons: [
          {
            src: 'lingote-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'lingote-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'lingote-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
})
