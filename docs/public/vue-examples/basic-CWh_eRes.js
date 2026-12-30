import { p as n, a as i, r as l } from "./part-CTCpjATl.js";
import { d, e as p, j as a, a as o, u as r, o as u } from "./mount-I33Pyruv.js";
const s = n("Separator", "div", {
  props: {
    orientation: { type: String, default: "horizontal" },
    /** Decorative separators are hidden from assistive technology. */
    decorative: { type: Boolean, default: !0 }
  },
  setup: (e) => () => ({
    tag: e.decorative ? "div" : "hr",
    class: [i(l.separator.root, e), !e.decorative && "border-0"],
    attrs: e.decorative ? { role: "none" } : { "aria-orientation": e.orientation }
  })
}), m = { class: "max-w-sm text-sm" }, c = { class: "flex h-5 items-center gap-4" }, B = /* @__PURE__ */ d({
  __name: "basic",
  setup(e) {
    return (f, t) => (u(), p("div", m, [
      t[3] || (t[3] = a("p", null, "Profile", -1)),
      o(r(s), { class: "my-4" }),
      a("div", c, [
        t[0] || (t[0] = a("span", null, "Posts", -1)),
        o(r(s), { orientation: "vertical" }),
        t[1] || (t[1] = a("span", null, "Drafts", -1)),
        o(r(s), { orientation: "vertical" }),
        t[2] || (t[2] = a("span", null, "Archive", -1))
      ])
    ]));
  }
});
export {
  B as default
};
