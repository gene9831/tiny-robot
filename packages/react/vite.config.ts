import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'es2022',
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: [/^react(?:-dom)?(?:\/|$)/, '@opentiny/tiny-robot-core', '@opentiny/tiny-robot-web'],
    },
  },
})
