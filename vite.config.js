import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Preview hosts are supplied by the environment, e.g. VITE_ALLOWED_HOSTS=foo.example.dev
const allowedHosts = (process.env.VITE_ALLOWED_HOSTS || '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts
  }
})
