import { N as o } from "./number-input-B332HtRJ.js";
import { d as t, c as l, u as n, r, o as m } from "./mount-DdHNcGDJ.js";
const f = /* @__PURE__ */ t({
  __name: "basic",
  setup(u) {
    const e = r(4);
    return (p, a) => (m(), l(n(o), {
      modelValue: e.value,
      "onUpdate:modelValue": a[0] || (a[0] = (s) => e.value = s),
      name: "seats",
      "aria-label": "Seats",
      min: 1,
      max: 20,
      class: "w-40"
    }, null, 8, ["modelValue"]));
  }
});
export {
  f as default
};
