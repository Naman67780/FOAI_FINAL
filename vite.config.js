import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward /api/iss → wheretheiss.at (returns raw wheretheiss format)
      '/api/iss': {
        target: 'https://api.wheretheiss.at',
        changeOrigin: true,
        rewrite: () => '/v1/satellites/25544',
      },
      // Forward /api/astros → open-notify
      '/api/astros': {
        target: 'http://api.open-notify.org',
        changeOrigin: true,
        rewrite: () => '/astros.json',
      },
    },
  },
})
