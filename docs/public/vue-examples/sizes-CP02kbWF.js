import { B as t } from "./button-BHu15B86.js";
import { d, e as r, a as s, w as a, u as l, o as i, b as o } from "./mount-DUhP2Rd4.js";
const n = { class: "flex flex-wrap items-center gap-3" }, x = /* @__PURE__ */ d({
  __name: "sizes",
  setup(u) {
    return (f, e) => (i(), r("div", n, [
      s(l(t), { size: "sm" }, {
        default: a(() => [...e[0] || (e[0] = [
          o("Small", -1)
        ])]),
        _: 1
      }),
      s(l(t), null, {
        default: a(() => [...e[1] || (e[1] = [
          o("Medium", -1)
        ])]),
        _: 1
      }),
      s(l(t), { size: "lg" }, {
        default: a(() => [...e[2] || (e[2] = [
          o("Large", -1)
        ])]),
        _: 1
      }),
      s(l(t), {
        size: "icon",
        "aria-label": "Add"
      }, {
        default: a(() => [...e[3] || (e[3] = [
          o("+", -1)
        ])]),
        _: 1
      }),
      s(l(t), { disabled: "" }, {
        default: a(() => [...e[4] || (e[4] = [
          o("Disabled", -1)
        ])]),
        _: 1
      })
    ]));
  }
});
export {
  x as default
};
