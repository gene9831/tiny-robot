import vue from '@vitejs/plugin-vue'
import { basename, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

const reactOnly = process.env.REACT_ONLY === '1'
const port = process.env.SENDER_DEMO_PORT
const demoPages = { sender: 'Sender Playground', vue: 'Vue', react: 'React', angular: 'Angular', vanilla: 'Vanilla JS' }
const pageNames = ['index', ...Object.keys(demoPages)]

function frameworkNavigation(): Plugin {
  return {
    name: 'framework-navigation',
    transformIndexHtml(_html, { filename }) {
      const page = basename(filename, '.html')
      if (!pageNames.includes(page)) return

      return [
        {
          tag: 'nav',
          attrs: { class: 'framework-nav', 'aria-label': '框架' },
          injectTo: 'body-prepend',
          children: Object.entries(demoPages).map(([name, label]) => ({
            tag: 'a',
            attrs: {
              href: `./${name}.html`,
              ...(page === name ? { 'aria-current': 'page' } : {}),
            },
            children: label,
          })),
        },
      ]
    },
  }
}

export default defineConfig({
  plugins: reactOnly ? [] : [vue(), frameworkNavigation()],
  optimizeDeps: {
    include: reactOnly
      ? ['react', 'react/jsx-runtime', 'react-dom/client']
      : [
          'vue',
          'react',
          'react/jsx-runtime',
          'react/jsx-dev-runtime',
          'react-dom/client',
          '@angular/core',
          '@angular/common',
          '@angular/compiler',
          '@angular/platform-browser',
          'rxjs',
          'rxjs/operators',
        ],
  },
  server: { port: Number(port ?? (reactOnly ? 4183 : 4173)), strictPort: true },
  preview: { host: '127.0.0.1', port: Number(port ?? (reactOnly ? 4184 : 4174)), strictPort: true },
  build: {
    outDir: reactOnly ? 'dist/react-sender' : 'dist',
    rollupOptions: {
      input: (reactOnly ? ['react'] : pageNames).map((page) =>
        resolve(`${page}.html`),
      ),
    },
  },
})
