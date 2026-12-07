import { defineConfig, devices } from '@playwright/test'

const port = process.env.PRODUCTION ? 4184 : 4183
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './test',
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
    command: process.env.PRODUCTION ? 'pnpm exec vite preview' : 'pnpm dev:react',
    url: baseURL + '/sender-react.html',
    reuseExistingServer: false,
    timeout: 120000,
  },
})
