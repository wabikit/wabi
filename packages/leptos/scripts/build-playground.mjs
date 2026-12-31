// Builds the test page twice: rendered in the browser, and hydrating server HTML.
import { execFile } from "node:child_process"
import { homedir } from "node:os"
import { readFileSync, writeFileSync } from "node:fs"
import { promisify } from "node:util"

const root = new URL("..", import.meta.url).pathname
const PATH = `${homedir()}/.cargo/bin:${process.env.PATH}`
/** Each build has its own target folder: cargo locks it, and they run at the same time. */
const run = (target, command, args) => {
  const env = { ...process.env, PATH, NO_COLOR: "true", CARGO_TARGET_DIR: `${root}target/${target}` }
  return promisify(execFile)(command, args, { cwd: root, env, maxBuffer: 1e8 }).then(
    ({ stdout }) => stdout,
    ({ stdout, stderr, message }) => {
      console.error(`${stdout}${stderr || message}`)
      process.exit(1)
    },
  )
}
const browser = async (feature, dist) => {
  await run(dist, "trunk", ["build", "playground/index.html", "--features", feature, "--dist", `${root}dist/${dist}`])
  await run(dist, "node_modules/.bin/tailwindcss", ["-i", "playground/style.css", "-o", `dist/${dist}/style.css`])
}
const PAGES = ["home", "basics", "forms", "pickers", "overlays", "navigation", "sidebar"]
const server = async () => {
  await run("server", "cargo", ["build", "--quiet", "-p", "playground", "--features", "ssr"])
  return Promise.all(PAGES.map((page) => run("server", "target/server/debug/playground", [page])))
}

const [pages] = await Promise.all([server(), browser("csr", "client"), browser("hydrate", "hydrated")])
const shell = readFileSync(`${root}dist/hydrated/index.html`, "utf8")
PAGES.forEach((page, index) => {
  writeFileSync(`${root}dist/hydrated/${page}.html`, shell.replace(/(<body[^>]*>)\s*/, (_, body) => body + pages[index].trimEnd()))
})
