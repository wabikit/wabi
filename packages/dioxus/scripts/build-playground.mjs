// Builds the test page twice: rendered in the browser, and by a Dioxus server.
// node scripts/build-playground.mjs [client|hydrated]
import { execFile } from "node:child_process"
import { cpSync, rmSync } from "node:fs"
import { homedir } from "node:os"
import { promisify } from "node:util"

const root = new URL("..", import.meta.url).pathname
/** Each build has its own target folder: cargo locks it, and they run at the same time. */
const run = (target, command, args) => {
  const env = { ...process.env, PATH: `${homedir()}/.cargo/bin:${process.env.PATH}`, NO_COLOR: "true", CARGO_TARGET_DIR: `${root}target/${target}` }
  return promisify(execFile)(command, args, { cwd: root, env, maxBuffer: 1e8 }).catch(({ stdout, stderr, message }) => {
    console.error(`${stdout}${stderr || message}`)
    process.exit(1)
  })
}
const BUILDS = {
  client: { mode: ["--fullstack", "false"], from: "public", css: "" },
  hydrated: { mode: ["--fullstack", "true", "--features", "fullstack"], from: "", css: "public/" },
}
const build = async (name) => {
  const { mode, from, css } = BUILDS[name]
  // Release: a debug page looks for the development server of dx.
  await run(name, "dx", ["build", "--release", "--platform", "web", ...mode, "-p", "playground", "--debug-symbols", "false"])
  rmSync(`${root}dist/${name}`, { recursive: true, force: true })
  cpSync(`${root}target/${name}/dx/playground/release/web/${from}`, `${root}dist/${name}`, { recursive: true })
  await run(name, "node_modules/.bin/tailwindcss", ["-i", "playground/style.css", "-o", `dist/${name}/${css}style.css`])
}
const [only] = process.argv.slice(2)
await Promise.all((only ? [only] : Object.keys(BUILDS)).map(build))
