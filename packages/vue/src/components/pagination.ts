import { h } from "vue"
import { recipes } from "../generated/recipes"
import { chevronLeft, chevronRight, dotsIcon } from "../lib/icons"
import { part } from "../lib/part"
import { classes } from "../lib/recipe"

const r = recipes.pagination
export const Pagination = part("Pagination", "nav", { recipe: r.root, defaults: { "aria-label": "pagination" } })
export const PaginationContent = part("PaginationContent", "ul", { recipe: r.content })
export const PaginationItem = part("PaginationItem", "li")
export const PaginationLink = part("PaginationLink", "a", {
  props: { active: Boolean },
  setup: (props) => () => ({
    class: classes(r.link, { state: props.active ? "active" : "inactive" }),
    attrs: { "aria-current": props.active ? "page" : undefined },
  }),
})
export const PaginationPrevious = part("PaginationPrevious", "a", {
  defaults: { "aria-label": "Go to previous page" },
  setup: () => () => ({ class: [classes(r.link), r.previous.base], children: [chevronLeft(), h("span", "Previous")] }),
})
export const PaginationNext = part("PaginationNext", "a", {
  defaults: { "aria-label": "Go to next page" },
  setup: () => () => ({ class: [classes(r.link), r.next.base], children: [h("span", "Next"), chevronRight()] }),
})
export const PaginationEllipsis = part("PaginationEllipsis", "span", {
  recipe: r.ellipsis,
  setup: () => () => ({ children: [dotsIcon(), h("span", { class: "sr-only" }, "More pages")] }),
})
