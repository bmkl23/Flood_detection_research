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

// WhatsApp needs a full image address. Vercel provides the live domain at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', host ? `https://${host}` : ''),
}

export default defineConfig({ plugins: [react(), siteUrl], server: { proxy }, preview: { proxy } })
