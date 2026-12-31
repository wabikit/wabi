import { p as a, r } from "./part-D7YzpDsu.js";
import { h as s } from "./mount-DdHNcGDJ.js";
const e = r.table, p = a("Table", "table", {
  recipe: e.root,
  setup: () => () => ({ wrap: (t) => s("div", { class: e.wrapper.base }, [t]) })
}), b = a("TableHeader", "thead", { recipe: e.header }), d = a("TableBody", "tbody", { recipe: e.body });
a("TableFooter", "tfoot", { recipe: e.footer });
const i = a("TableRow", "tr", {
  recipe: e.row,
  setup: (t, { attrs: o }) => () => ({ attrs: { "aria-selected": o["data-state"] === "selected" ? "true" : void 0 } })
}), T = a("TableHead", "th", { recipe: e.head, defaults: { scope: "col" } }), n = a("TableCell", "td", { recipe: e.cell }), f = a("TableCaption", "caption", { recipe: e.caption });
export {
  p as T,
  b as a,
  i as b,
  T as c,
  d,
  n as e,
  f
};
