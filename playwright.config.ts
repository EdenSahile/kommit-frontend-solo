import { defineConfig, devices } from '@playwright/test'

const baseURL = 'http://localhost:5173'

// Ralentit chaque action pour que le parcours soit suivable à l'œil. À 0, Playwright
// enchaîne à pleine vitesse : c'est ce que fait `pnpm test:e2e`.
const slowMo = Number(process.env.SLOW_MO ?? 0)

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, trace: 'on-first-retry', launchOptions: { slowMo } },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm dev',
    url: baseURL,
    // Jamais de réutilisation : un serveur déjà ouvert sur 5173 ferait passer les
    // parcours contre un autre front que celui du commit en cours.
    reuseExistingServer: false,
  },
})
