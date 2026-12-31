import { defineConfig } from "@playwright/test"

const server = (args: string, port: number) => ({
  command: `ng serve playground ${args} --port ${port}`,
  url: `http://localhost:${port}`,
  timeout: 120_000,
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
    { name: "client", use: { baseURL: "http://localhost:5189" } },
    { name: "hydrated", use: { baseURL: "http://localhost:5190" } },
  ],
  webServer: [server("", 5189), server("--configuration ssr", 5190)],
})
