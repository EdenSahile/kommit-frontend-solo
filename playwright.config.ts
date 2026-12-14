import { defineConfig, devices } from '@playwright/test'

const baseURL = 'http://localhost:5173'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm dev',
    url: baseURL,
    // Jamais de réutilisation : un serveur déjà ouvert sur 5173 ferait passer les
    // parcours contre un autre front que celui du commit en cours.
    reuseExistingServer: false,
  },
})
