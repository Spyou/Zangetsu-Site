import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Allow quick Cloudflare tunnels (`cloudflared tunnel --url ...`) to reach the dev server.
    allowedHosts: ['.trycloudflare.com'],
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
})
