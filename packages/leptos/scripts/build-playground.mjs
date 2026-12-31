// Builds the test page twice: rendered in the browser, and hydrating server HTML.
import { spawnSync } from "node:child_process"
import { homedir } from "node:os"
import { readFileSync, writeFileSync } from "node:fs"

const root = new URL("..", import.meta.url).pathname
const env = { ...process.env, PATH: `${homedir()}/.cargo/bin:${process.env.PATH}`, NO_COLOR: "true" }
const run = (command, args, options = {}) => {
  const { status, stdout } = spawnSync(command, args, { cwd: root, env, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], maxBuffer: 1e8, ...options })
  if (status !== 0) process.exit(status ?? 1)
  return stdout
}
const trunk = (feature, dist) => run("trunk", ["build", "playground/index.html", "--features", feature, "--dist", `${root}dist/${dist}`], { stdio: "inherit" })

trunk("csr", "client")
trunk("hydrate", "hydrated")
const html = run("cargo", ["run", "--quiet", "-p", "playground", "--features", "ssr"])
const page = `${root}dist/hydrated/index.html`
writeFileSync(page, readFileSync(page, "utf8").replace(/(<body[^>]*>)\s*/, (_, body) => body + html.trimEnd()))
for (const dist of ["client", "hydrated"]) {
  run("node_modules/.bin/tailwindcss", ["-i", "playground/style.css", "-o", `dist/${dist}/style.css`])
}
