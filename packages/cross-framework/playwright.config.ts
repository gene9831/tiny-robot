import { defineConfig, devices } from '@playwright/test'

const reactOnly = process.env.REACT_ONLY === '1'
const defaultPort = process.env.PRODUCTION ? (reactOnly ? 4184 : 4174) : reactOnly ? 4183 : 4173
const port = Number(process.env.SENDER_DEMO_PORT ?? defaultPort)
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './test',
  ...(reactOnly && { testIgnore: '**/sender-playground.spec.ts' }),
  fullyParallel: true,
  workers: 3,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'chromium-shadow', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: process.env.PRODUCTION ? 'pnpm exec vite preview' : reactOnly ? 'pnpm dev:react' : 'pnpm dev',
    url: baseURL + (reactOnly ? '/react.html' : '/'),
    reuseExistingServer: false,
    timeout: 120000,
  },
})
