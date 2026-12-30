import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  define: {
    // Drop the PDF at this path and the /advertise button becomes a download.
    __HAS_MEDIA_KIT__: existsSync('public/ishan-bangla-media-kit.pdf'),
  },
  build: {
    assetsDir: 'static', // hashed files, kept apart from the images in public/assets
    assetsInlineLimit: 0,
  },
})
