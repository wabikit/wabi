import { S as d, a as n, b as u, c, d as s, e as m } from "./slider-BBwasaJ0.js";
import { d as p, c as f, w as r, u as e, r as _, o as S, a, b as x, t as o } from "./mount-DuN3lKsc.js";
const w = /* @__PURE__ */ p({
  __name: "range",
  setup(b) {
    const l = _([20, 80]);
    return (V, t) => (S(), f(e(m), {
      modelValue: l.value,
      "onUpdate:modelValue": t[0] || (t[0] = (i) => l.value = i),
      name: "price",
      class: "max-w-sm"
    }, {
      default: r(() => [
        a(e(d), null, {
          default: r(() => [
            x("Price: " + o(l.value[0]) + " to " + o(l.value[1]), 1)
          ]),
          _: 1
        }),
        a(e(n), null, {
          default: r(() => [
            a(e(u), null, {
              default: r(() => [
                a(e(c))
              ]),
              _: 1
            }),
            a(e(s), {
              index: 0,
              "aria-label": "Lowest price"
            }),
            a(e(s), {
              index: 1,
              "aria-label": "Highest price"
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  w as default
};
