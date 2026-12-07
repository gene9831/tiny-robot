import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  optimizeDeps: { include: ['react', 'react/jsx-runtime', 'react-dom/client'] },
  server: { port: 4183, strictPort: true },
  preview: { host: '127.0.0.1', port: 4184, strictPort: true },
  build: {
    outDir: 'dist/react-sender',
    rollupOptions: { input: ['sender-react', 'react'].map((page) => resolve(`${page}.html`)) },
  },
})
