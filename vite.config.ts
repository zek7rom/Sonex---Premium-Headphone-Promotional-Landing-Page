import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts', css: false, exclude: ['node_modules/**', 'e2e/**'] },
  build: { rollupOptions: { output: { manualChunks(id) { if (id.includes('/motion/') || id.includes('/framer-motion/') || id.includes('/motion-dom/')) return 'motion' } } } },
})
