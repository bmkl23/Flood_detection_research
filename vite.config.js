import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The browser calls /api/*, Vite forwards it to API Gateway (avoids CORS in development)
const proxy = {
  '/api': {
    target: 'https://5ycnd71120.execute-api.ap-south-1.amazonaws.com',
    changeOrigin: true,
    rewrite: (p) => p.replace(/^\/api/, '/dev'),
  },
}

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } })
