import { defineConfig } from "@playwright/test"

const server = (folder: string, port: number) => ({
  command: `node scripts/serve.mjs dist/${folder} ${port}`,
  url: `http://127.0.0.1:${port}`,
  reuseExistingServer: !process.env.CI,
})

// Every test runs twice: on a client-only page and on a server-rendered one.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 15_000,
  expect: { timeout: 2_000 },
  forbidOnly: !!process.env.CI,
  projects: [
    { name: "client", use: { baseURL: "http://127.0.0.1:5191" } },
    { name: "hydrated", use: { baseURL: "http://127.0.0.1:5192" } },
  ],
  webServer: [server("client", 5191), server("hydrated", 5192)],
})
