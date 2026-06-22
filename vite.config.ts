import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react()],
  server: {
    watch: {
      // Source content/assets/design folders aren't part of the build (only public/assets is served)
      // and live under OneDrive, which can hold transient file locks that crash the watcher.
      ignored: ['**/assets/**', '**/content/**', '**/design/**'],
    },
  },
})
