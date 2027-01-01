// Writes examples/api.json, the props of every part, for the tables in the docs.
// Macros write many of the parts, so it reads the source as the compiler expands
// it. Usage: node scripts/api.mjs [package] [--check], for "leptos" unless you name another.
import { execFileSync } from "node:child_process"
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { fileURLToPath } from "node:url"

const name = process.argv.slice(2).find((word) => word !== "--check") ?? "leptos"
const root = `../../${name}/`
const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const slugs = readdirSync(path("../../../core/recipes")).map((file) => file.replace(".json", ""))
const pascal = (slug) => slug.replace(/(^|_)([a-z])/g, (_, __, letter) => letter.toUpperCase())
const EXTRA = { Calendar: "date_picker", Toaster: "toast" }

/** "SelectTrigger" belongs to select, "ToggleGroupItem" to toggle_group. */
function slugOf(name) {
  const owner = EXTRA[name] ?? slugs.filter((slug) => name.startsWith(pascal(slug))).sort((a, b) => b.length - a.length)[0]
  if (!owner) throw new Error(`No documentation page for ${name}`)
  return owner
}

const source = execFileSync("cargo", ["rustc", "--quiet", "--lib", ...(name === "leptos" ? ["--features", "ssr"] : []), "--profile", "check", "--", "-Zunpretty=expanded"], {
  cwd: path(root), encoding: "utf8", maxBuffer: 1e8,
  env: { ...process.env, PATH: `${homedir()}/.cargo/bin:${process.env.PATH}`, CARGO_TARGET_DIR: path(`${root}target/api`), RUSTC_BOOTSTRAP: "1" },
})

const tidy = (code) => code.replace(/\s+/g, " ").replace(/ ?:: ?/g, "::").trim()

/** ButtonSize => { variants: ["Md", "Sm"], start: "Md" } */
const enums = {}
/** Recipes call theirs button::Size, and the components export it as ButtonSize. */
const aliases = {}
for (const [, module, names] of source.matchAll(/pub use crate::recipes::(\w+)::(\{.*?\}|[^;]*);/gs)) {
  for (const [, name, alias] of names.matchAll(/(\w+)(?: as (\w+))?/g)) aliases[`${module}::${name}`] = alias ?? name
}
let module
for (const [, opened, enumName, body] of source.matchAll(/^ *pub mod (\w+) \{|^ *pub enum (\w+) \{(.*?)\}/gms)) {
  if (opened) {
    module = opened
    continue
  }
  const name = aliases[`${module}::${enumName}`] ?? enumName
  const variants = [...body.matchAll(/(#\[default\]\s*)?\b([A-Z]\w*)\s*(?:,|$)/g)]
  enums[name] = { variants: variants.map((variant) => variant[2]), start: variants.find((variant) => variant[1])?.[2] }
}

/** The type as a reader needs it: an enum also lists its values. */
function typeOf(rust) {
  const optional = rust.match(/^Option<(.*)>$/)?.[1]
  const type = (optional ?? rust).replace("&'static str", "&str").replace("Callback<()>", "Callback")
  const name = type.match(/\w+/g).find((word) => enums[word])
  return { type, optional: optional !== undefined, ...(name && { values: enums[name].variants }) }
}

/** What a prop starts with when nobody passes it. */
function defaultOf(rust, code) {
  if (code !== undefined) return tidy(code).replaceAll('\\"', '"').replace(/^ReadSignal::new\(Signal::new\((.*)\)\)$/, "$1").replace(/^Model::from\((.*)\)$/, "$1").replace(/\.(into|to_string)\(\)$/, "").replace(/^DEFAULT_TOASTER$/, "\"wabi-toaster\"")
  const inner = rust.replace(/^(?:Model|Signal)<(.*)>$/, "$1")
  const zero = { bool: "false", u32: "0", f64: "0.0" }[inner]
  if (zero) return zero
  if (enums[inner]?.start) return `${inner}::${enums[inner].start}`
}

/** Leptos writes the code of a default as text, and Dioxus as it is. */
const startCode = (attributes) =>
  (attributes.match(/default_code =\s*r?#*"((?:\\.|[^"\\])*)"/s) ?? attributes.match(/#\[props\(default =\s*(.*?)(?:,\s*into)?\)\]/s))?.[1]

const api = {}
for (const [, name, body] of source.matchAll(/^ *pub struct (\w+)Props \{\n(.*?)\n {8}\}/gms)) {
  const props = []
  const events = []
  let from = 0
  for (const field of body.matchAll(/^ {12}pub (?:r#)?(\w+):\s*(.*?),\n(?= {12}[#p]|$)/gms)) {
    const attributes = body.slice(from, field.index)
    from = field.index + field[0].length
    if (["class", "children", "attributes"].includes(field[1])) continue
    // onclick and the like do what they do on any element.
    if (/^on[a-z]+$/.test(field[1])) {
      events.push(field[1])
      continue
    }
    const rust = tidy(field[2]).replace("web_sys::File", "File")
    const { type, optional, values } = typeOf(rust)
    const required = !/\bdefault\b|\bdefault_code\b/.test(attributes)
    const start = defaultOf(rust, startCode(attributes))
    const text = [...attributes.matchAll(/^ *#\[doc =\s*r?"((?:\\.|[^"\\])*)"\]/gms)].map((line) => line[1].trim().replaceAll('\\"', '"')).join(" ")
    props.push({
      name: field[1], type, ...(values && { values }), ...(required && !optional && { required }),
      ...(!required && start !== undefined && start !== "None" && { default: start }), ...(text && { text }),
    })
  }
  ;(api[slugOf(name)] ??= {})[name] = { props, events }
}

const missing = slugs.filter((slug) => !api[slug])
if (missing.length) throw new Error(`No components found for: ${missing.join(", ")}`)

const target = path(`${root}examples/api.json`)
const json = JSON.stringify(api, null, 1) + "\n"
if (process.argv.includes("--check")) {
  if (readFileSync(target, "utf8") !== json) {
    console.error("examples/api.json is out of date: run pnpm examples")
    process.exit(1)
  }
} else writeFileSync(target, json)
