import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.mp4', '**/*.pdf'],
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 1500,
  },
  optimizeDeps: {
    include: ['gsap', 'framer-motion', 'lenis', 'three'],
  },
})
