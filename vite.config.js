import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
      host : '0.0.0.0',
      allowedHosts: [
        'tennessee-hoping-disks-each.trycloudflare.com',
        'jumping-atmosphere-pollution-bulk.trycloudflare.com',
        'spotlight-doom-surprise-built.trycloudflare.com',
        'testimonials-rabbit-wonderful-funk.trycloudflare.com',
        'sb-6fd3yifbe9mx.vercel.run'
      ]
  }
})
