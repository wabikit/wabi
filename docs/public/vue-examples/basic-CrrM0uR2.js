import { p as t, r as o } from "./part-D7YzpDsu.js";
import { d as r, e as c, a as e, u as s, j as n, o as l } from "./mount-DdHNcGDJ.js";
const a = t("Skeleton", "div", {
  recipe: o.skeleton.root,
  defaults: { role: "status", "aria-busy": "true", "aria-label": "Loading…" }
}), i = { class: "flex items-center gap-4" }, d = { class: "grid gap-2" }, h = /* @__PURE__ */ r({
  __name: "basic",
  setup(p) {
    return (u, _) => (l(), c("div", i, [
      e(s(a), { class: "size-12 rounded-full" }),
      n("div", d, [
        e(s(a), { class: "h-4 w-48" }),
        e(s(a), { class: "h-4 w-32" })
      ])
    ]));
  }
});
export {
  h as default
};
