import { B as l } from "./button-BHu15B86.js";
import { p as n, r as s } from "./part-cHHYRMjU.js";
import { h as u, d as i, e as m, a as t, u as o, w as p, r as d, o as c, b as v } from "./mount-DUhP2Rd4.js";
const f = n("Progress", "div", {
  recipe: s.progress.root,
  props: { value: { type: Number, default: 0 }, max: { type: Number, default: 100 } },
  defaults: { role: "progressbar", "aria-label": "Progress" },
  setup: (a) => () => {
    const e = Math.min(100, Math.max(0, a.value / a.max * 100));
    return {
      attrs: { "aria-valuemin": 0, "aria-valuemax": a.max, "aria-valuenow": a.value },
      children: [u("div", { class: s.progress.bar.base, style: { transform: `translateX(-${100 - e}%)` } })]
    };
  }
}), x = { class: "grid max-w-sm gap-4" }, N = /* @__PURE__ */ i({
  __name: "basic",
  setup(a) {
    const e = d(30);
    return (b, r) => (c(), m("div", x, [
      t(o(f), {
        value: e.value,
        "aria-label": "Upload"
      }, null, 8, ["value"]),
      t(o(l), {
        appearance: "outline",
        class: "w-fit",
        onClick: r[0] || (r[0] = (g) => e.value = (e.value + 10) % 110)
      }, {
        default: p(() => [...r[1] || (r[1] = [
          v("Add 10%", -1)
        ])]),
        _: 1
      })
    ]));
  }
});
export {
  N as default
};
