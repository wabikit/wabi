import { defineConfig } from "@playwright/test"

const server = (command: string, port: number) => ({ command, url: `http://127.0.0.1:${port}`, reuseExistingServer: !process.env.CI })

// Every test runs twice: on a client-only page and on a server-rendered one.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 15_000,
  expect: { timeout: 2_000 },
  forbidOnly: !!process.env.CI,
  projects: [
    { name: "client", use: { baseURL: "http://127.0.0.1:5193" } },
    { name: "hydrated", use: { baseURL: "http://127.0.0.1:5194" } },
  ],
  webServer: [
    server("node ../leptos/scripts/serve.mjs dist/client 5193", 5193),
    server("cd dist/hydrated && IP=127.0.0.1 PORT=5194 ./server", 5194),
  ],
})
