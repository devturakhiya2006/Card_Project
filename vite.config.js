import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Card_Project/',
  build: {
    outDir: 'docs',       // 👈 Tells Vite to build into 'docs' instead of 'dist'
  },
})