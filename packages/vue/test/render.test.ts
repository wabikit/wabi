import { renderToString } from "@vue/server-renderer"
import { createSSRApp, h } from "vue"
import { describe, expect, it } from "vitest"
import { Button, cn, Dialog, DialogContent, DialogTitle, Select, SelectTrigger, SelectValue } from "../src"
import { recipes } from "../src/generated/recipes"
import { classes } from "../src/lib/recipe"

const render = (vnode: ReturnType<typeof h>) => renderToString(createSSRApp({ render: () => vnode }))

describe("recipes", () => {
  it("applies defaults and overrides", () => {
    const { base, variants } = recipes.button.root
    expect(classes(recipes.button.root)).toBe(`${base} ${variants.appearance.primary} ${variants.size.md}`)
    expect(classes(recipes.button.root, { size: "lg" })).toContain("h-11 px-8")
  })

  it("lets the caller's classes win", () => {
    expect(cn("h-10 px-4", { "h-12": true })).toBe("px-4 h-12")
    expect(cn("", undefined)).toBeUndefined()
  })
})

describe("server rendering", () => {
  it("renders a button with merged classes and attributes", async () => {
    const html = await render(h(Button, { class: "h-20", disabled: true, type: "submit" }, () => "Go"))
    expect(html).toContain("h-20")
    expect(html).not.toContain("h-10")
    expect(html).toMatch(/<button[^>]* disabled/)
  })

  it("renders a closed dialog as inert", async () => {
    const html = await render(h(Dialog, () => h(DialogContent, () => h(DialogTitle, () => "Hi"))))
    expect(html).toMatch(/role="dialog"[^>]* inert/)
  })

  it("renders the select's default value", async () => {
    const items = [{ value: "a", label: "Alpha" }]
    const html = await render(h(Select, { items, defaultValue: "a" }, () => h(SelectTrigger, () => h(SelectValue))))
    expect(html).toMatch(/<option value="a" selected>/)
    expect(html).toMatch(/data-part="value-text"[^>]*>Alpha</)
  })
})

it("fails loudly when a part is used outside its root", async () => {
  await expect(render(h(DialogTitle))).rejects.toThrow("inside <Dialog>")
})
