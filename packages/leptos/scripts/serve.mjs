// A static server for the test page: node scripts/serve.mjs <folder> <port>
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize, resolve } from "node:path"

const [folder, port] = process.argv.slice(2)
const root = resolve(folder)
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".wasm": "application/wasm" }
createServer((request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname))
  const file = join(root, path === "/" ? "index.html" : path)
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) return response.writeHead(404).end()
  response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" })
  createReadStream(file).pipe(response)
}).listen(Number(port), "127.0.0.1", () => console.log(`http://localhost:${port}`))
