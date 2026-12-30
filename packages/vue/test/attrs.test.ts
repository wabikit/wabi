import { renderToString } from "@vue/server-renderer"
import { createSSRApp, h, type Component } from "vue"
import { describe, expect, it } from "vitest"
import { recipes } from "../src/generated/recipes"
import { mergeAttrs } from "../src/lib/part"
import * as wabi from "../src"

const render = (component: unknown, props = {}, slot?: () => unknown) =>
  renderToString(createSSRApp({ render: () => h(component as Component, props, slot as any) }))

describe("mergeAttrs", () => {
  it("runs the caller's handler first and keeps both", () => {
    const calls: string[] = []
    const merged = mergeAttrs({ onClick: () => calls.push("caller") }, { onClick: () => calls.push("wabi") })
    for (const handler of merged.onClick as (() => void)[]) handler()
    expect(calls).toEqual(["caller", "wabi"])
  })

  it("ignores undefined, but null removes", () => {
    expect(mergeAttrs({ id: "a", role: "x" }, { id: undefined, role: null })).toEqual({ id: "a", role: null })
  })
})

it("keeps variants out of the DOM and applies them", async () => {
  const html = await render(wabi.Badge, { appearance: "secondary", id: "b" }, () => "New")
  expect(html).toContain('id="b"')
  expect(html).not.toContain("appearance")
  expect(html).toContain(recipes.badge.root.variants.appearance.secondary.split(" ")[0])
})

it("renders `as` with that component's own variants", async () => {
  const html = await render(wabi.Dialog, {}, () => h(wabi.DialogTrigger, { as: wabi.Button, appearance: "outline" }, () => "Open"))
  expect(html).toMatch(/<button[^>]*aria-haspopup="dialog"/)
  expect(html).toContain(recipes.button.root.variants.appearance.outline.split(" ")[1])
})

it("renders no FormMessage without text", async () => {
  expect(await render(wabi.FormMessage)).not.toContain("<p")
  expect(await render(wabi.FormMessage, { text: "Required" })).toMatch(/<p[^>]*role="alert"[^>]*>Required/)
})

it("clamps heading levels", async () => {
  expect(await render(wabi.CardTitle, { level: 9 }, () => "x")).toMatch(/^<h6/)
})

it("covers every core recipe", () => {
  const exported = Object.keys(wabi).map((name) => name.toLowerCase())
  const missing = Object.keys(recipes).filter((name) => !exported.includes(name.replaceAll("_", "")))
  expect(missing).toEqual([])
})
