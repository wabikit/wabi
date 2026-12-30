import { h } from "vue"
import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

const r = recipes.table
export const Table = part("Table", "table", {
  recipe: r.root,
  setup: () => () => ({ wrap: (el) => h("div", { class: r.wrapper.base }, [el]) }),
})
export const TableHeader = part("TableHeader", "thead", { recipe: r.header })
export const TableBody = part("TableBody", "tbody", { recipe: r.body })
export const TableFooter = part("TableFooter", "tfoot", { recipe: r.footer })
export const TableRow = part("TableRow", "tr", {
  recipe: r.row,
  setup: (_, { attrs }) => () => ({ attrs: { "aria-selected": attrs["data-state"] === "selected" ? "true" : undefined } }),
})
export const TableHead = part("TableHead", "th", { recipe: r.head, defaults: { scope: "col" } })
export const TableCell = part("TableCell", "td", { recipe: r.cell })
export const TableCaption = part("TableCaption", "caption", { recipe: r.caption })
