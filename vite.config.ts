import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      // No external dependencies for now
    },
  },
  server: {
    port: 3000,
    host: true, // Allow all hosts
    cors: true,
    hmr: {
      port: 3000,
    },
  },
  preview: {
    port: 3000,
    host: true,
    cors: true,
    allowedHosts: [
      'ams-pioneer.preview.emergentagent.com',
      'localhost',
      '127.0.0.1',
    ],
  },
})
