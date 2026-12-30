import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 15_000,
  expect: { timeout: 2_000 },
  forbidOnly: !!process.env.CI,
  use: { baseURL: "http://localhost:5188" },
  webServer: { command: "vite --config vite.playground.config.ts", url: "http://localhost:5188", reuseExistingServer: !process.env.CI },
})
