// Writes examples/api.json, the inputs and outputs of every part, for the
// tables in the docs, read from the source. Usage: node scripts/api.mjs [--check]
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const slugs = readdirSync(path("../../../core/recipes")).map((file) => file.replace(".json", ""))
const pascal = (slug) => slug.replace(/(^|_)([a-z])/g, (_, __, letter) => letter.toUpperCase()).replace("InputOtp", "InputOTP")
const EXTRA = { Calendar: "date_picker", Toaster: "toast" }

/** "WabiSelectTrigger" belongs to select, "WabiToggleGroupItem" to toggle_group. */
function slugOf(name) {
  const component = name.replace("Wabi", "")
  const owner = EXTRA[component] ?? slugs.filter((slug) => component.startsWith(pascal(slug))).sort((a, b) => b.length - a.length)[0]
  if (!owner) throw new Error(`No documentation page for ${name}`)
  return owner
}

const config = ts.parseJsonConfigFileContent(ts.readConfigFile(path("../tsconfig.json"), ts.sys.readFile).config, ts.sys, path(".."))
const program = ts.createProgram([path("../src/index.ts")], config.options)
const checker = program.getTypeChecker()
const entry = checker.getSymbolAtLocation(program.getSourceFile(path("../src/index.ts")))
const flags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType | ts.TypeFormatFlags.InTypeAlias

const SIGNALS = { InputSignalWithTransform: "input", InputSignal: "input", ModelSignal: "model", OutputEmitterRef: "output" }

function describe(member) {
  const node = member.valueDeclaration
  if (!node || !ts.isPropertyDeclaration(node) || member.getJsDocTags().some((tag) => tag.name === "internal")) return
  if (ts.getCombinedModifierFlags(node) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)) return
  const type = checker.getTypeOfSymbol(member)
  const kind = SIGNALS[(type.aliasSymbol ?? type.symbol)?.name]
  const call = node.initializer
  if (!kind || !call || !ts.isCallExpression(call)) return
  const required = ts.isPropertyAccessExpression(call.expression) && call.expression.name.text === "required"
  const options = call.arguments.find((arg) => ts.isObjectLiteralExpression(arg))
  const alias = options?.properties.find((property) => property.name.text === "alias")?.initializer.text
  // The value a signal holds: calling it for inputs, listening for outputs.
  const args = type.aliasTypeArguments ?? checker.getTypeArguments(type)
  let value = checker.getNonNullableType(args[0])
  if (value.flags & ts.TypeFlags.TypeParameter) value = checker.getBaseConstraintOfType(value)
  const nullable = kind === "model" && args[0].types?.some((part) => part.flags & ts.TypeFlags.Null)
  const constant = call.arguments[0] && ts.isIdentifier(call.arguments[0]) && checker.getSymbolAtLocation(call.arguments[0])?.valueDeclaration?.initializer
  const first = constant || call.arguments[0]
  const start = first && !required && !(ts.isIdentifier(first) && first.text === "undefined")
    ? (ts.isAsExpression(first) ? first.expression : first).getText().replaceAll('"', "'") : undefined
  return {
    kind, name: alias ?? member.name, type: checker.typeToString(value, undefined, flags).replace(/^T\[/, "string[") + (nullable ? " | null" : ""),
    ...(required && { required }), ...(start && start !== "''" && { default: start }),
  }
}

const api = {}
for (const symbol of checker.getExportsOfModule(entry)) {
  const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  const declaration = target.valueDeclaration
  if (!symbol.name.startsWith("Wabi") || !declaration || !ts.isClassDeclaration(declaration)) continue
  const metadata = ts.getDecorators(declaration)?.[0]?.expression.arguments[0]
  const selector = metadata?.properties.find((property) => property.name.text === "selector")?.initializer.text
  if (!selector) continue // a service

  const members = checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(target)).map(describe).filter(Boolean)
    .filter(({ name }) => name !== "class" && name !== "aria-label")
  ;(api[slugOf(symbol.name)] ??= {})[symbol.name] = {
    selector: selector.startsWith("[") ? selector.slice(1, -1) : selector,
    props: members.filter(({ kind }) => kind !== "output").map(({ kind, ...prop }) => ({ ...prop, ...(kind === "model" && { model: true }) })),
    events: members.filter(({ kind }) => kind === "output").map(({ name }) => name),
  }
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
