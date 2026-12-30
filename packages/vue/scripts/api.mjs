// Writes examples/api.json, the props and events of every component, for the
// tables in the docs. Names and defaults come from the components themselves;
// types come from TypeScript. Usage: node scripts/api.mjs [--check]
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import ts from "typescript"
import { createServer } from "vite"

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const slugs = readdirSync(path("../../../core/recipes")).map((file) => file.replace(".json", ""))
const pascal = (slug) => slug.replace(/(^|_)([a-z])/g, (_, __, letter) => letter.toUpperCase()).replace("InputOtp", "InputOTP")
const EXTRA = { Calendar: "date_picker", Toaster: "toast" }

/** "SelectTrigger" belongs to select, "ToggleGroupItem" to toggle_group. */
function slugOf(component) {
  const owner = slugs.filter((slug) => component.startsWith(pascal(slug))).sort((a, b) => b.length - a.length)[0]
  if (!EXTRA[component] && !owner) throw new Error(`No documentation page for ${component}`)
  return EXTRA[component] ?? owner
}

const program = ts.createProgram([path("../src/index.ts")], {
  ...ts.parseJsonConfigFileContent(ts.readConfigFile(path("../tsconfig.json"), ts.sys.readFile).config, ts.sys, path("..")).options,
})
const checker = program.getTypeChecker()
const entry = checker.getSymbolAtLocation(program.getSourceFile(path("../src/index.ts")))
const exported = new Map(checker.getExportsOfModule(entry).map((symbol) => [symbol.name, symbol]))

function propType(component, prop) {
  const symbol = exported.get(component)
  const resolved = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  const instance = checker.getTypeOfSymbol(resolved).getConstructSignatures()[0].getReturnType()
  const props = checker.getTypeOfSymbol(instance.getProperty("$props"))
  const member = props.getProperty(prop)
  if (!member) return { type: "unknown", required: false }
  const type = checker.getNonNullableType(checker.getTypeOfSymbol(member))
  return {
    type: checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation).replaceAll('"', "'"),
    required: !(member.flags & ts.SymbolFlags.Optional),
  }
}

const server = await createServer({ root: path(".."), configFile: path("../vite.config.ts"), server: { middlewareMode: true }, logLevel: "error" })
const api = {}
try {
  const library = await server.ssrLoadModule("/src/index.ts")
  for (const [name, component] of Object.entries(library)) {
    if (!/^[A-Z]/.test(name)) continue
    const props = Object.entries(component.props).filter(([prop]) => prop !== "as").map(([prop, options]) => {
      const { type, required } = propType(name, prop)
      const value = options?.default
      const fallback = typeof value === "function" ? "[]" : value === undefined ? undefined : JSON.stringify(value).replaceAll('"', "'")
      return { name: prop, type, ...(required && { required }), ...(fallback && { default: fallback }) }
    })
    ;(api[slugOf(name)] ??= {})[name] = { props, events: Object.keys(component.emits ?? {}) }
  }
} finally {
  await server.close()
}

const missing = slugs.filter((slug) => !api[slug])
if (missing.length) throw new Error(`No components found for: ${missing.join(", ")}`)

const target = path("../examples/api.json")
const json = JSON.stringify(api, null, 1) + "\n"
if (process.argv.includes("--check")) {
  if (readFileSync(target, "utf8") !== json) {
    console.error("examples/api.json is out of date: run pnpm examples")
    process.exit(1)
  }
} else writeFileSync(target, json)
