import { defineConfig, devices } from '@playwright/test'
const port = process.env.PLAYWRIGHT_PORT || '4173'
const baseURL = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: './e2e', fullyParallel: false, workers: 1, timeout: 45000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { ...devices['Desktop Chrome'], channel: 'chrome', baseURL, reducedMotion: 'reduce', trace: 'retain-on-failure' },
  webServer: { command: 'npm run preview -- --port ' + port + ' --strictPort', url: baseURL, reuseExistingServer: false, timeout: 30000 },
})
