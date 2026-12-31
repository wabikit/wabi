// Ships the themes from registry/themes: styles.css is the shared Tailwind layer
// plus the default palette; the other palettes are standalone files.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"

const themes = new URL("../../../registry/themes/", import.meta.url)
const dist = new URL("../dist/", import.meta.url)
const read = (file) => readFileSync(new URL(file, themes), "utf8")

mkdirSync(new URL("themes/", dist), { recursive: true })
// @source makes the consumer's Tailwind scan the classes in this package,
// which it would otherwise skip because it lives in node_modules.
writeFileSync(
  new URL("styles.css", dist),
  `@source "./fesm2022";\n\n${read("_shared.css")}\n${read("default.css")}`,
)
for (const file of readdirSync(themes)) {
  if (file.endsWith(".css") && file !== "_shared.css" && file !== "default.css") {
    writeFileSync(new URL(`themes/${file}`, dist), read(file))
  }
}

// Only dist is published. The package itself stays private, because its exports
// point at the sources.
const manifest = new URL("package.json", dist)
const { private: _private, packageManager: _packageManager, ...published } = JSON.parse(readFileSync(manifest, "utf8"))
writeFileSync(manifest, JSON.stringify(published, null, 2) + "\n")
