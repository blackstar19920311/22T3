import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repo name is used as base so the SPA works under github.io/<user>/22T3/
export default defineConfig({
  plugins: [react()],
  base: '/22T3/',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
