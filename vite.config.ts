import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    // Les specs Playwright de e2e/ ont leur propre lanceur : sans cette exclusion,
    // Vitest les ramasse et échoue sur un `test` qui n'est pas le sien.
    exclude: ['node_modules/**', 'dist/**', 'e2e/**'],
  },
})
