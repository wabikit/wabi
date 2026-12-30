import { h } from "vue"
import { recipes } from "../generated/recipes"
import { chevronRight, dotsIcon } from "../lib/icons"
import { part } from "../lib/part"

const r = recipes.breadcrumb
export const Breadcrumb = part("Breadcrumb", "nav", { defaults: { "aria-label": "breadcrumb" } })
export const BreadcrumbList = part("BreadcrumbList", "ol", { recipe: r.list })
export const BreadcrumbItem = part("BreadcrumbItem", "li", { recipe: r.item })
export const BreadcrumbLink = part("BreadcrumbLink", "a", { recipe: r.link })
export const BreadcrumbPage = part("BreadcrumbPage", "span", { recipe: r.page, defaults: { "aria-current": "page" } })
export const BreadcrumbSeparator = part("BreadcrumbSeparator", "li", {
  recipe: r.separator,
  defaults: { role: "presentation", "aria-hidden": "true" },
  setup: () => (slot) => ({ children: slot() ?? [chevronRight()] }),
})
export const BreadcrumbEllipsis = part("BreadcrumbEllipsis", "span", {
  recipe: r.ellipsis,
  defaults: { role: "presentation" },
  setup: () => () => ({ children: [dotsIcon(), h("span", { class: "sr-only" }, "More")] }),
})
