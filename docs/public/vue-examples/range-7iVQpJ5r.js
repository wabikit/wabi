import { D as o } from "./date-picker-CPugoI3S.js";
import { d as l, c as t, u as n, r as s, o as u } from "./mount-DUhP2Rd4.js";
const i = /* @__PURE__ */ l({
  __name: "range",
  setup(m) {
    const e = s([]);
    return (p, a) => (u(), t(n(o), {
      modelValue: e.value,
      "onUpdate:modelValue": a[0] || (a[0] = (r) => e.value = r),
      name: "stay",
      "aria-label": "Stay",
      "selection-mode": "range",
      placeholder: "Arrival to departure",
      class: "w-72"
    }, null, 8, ["modelValue"]));
  }
});
export {
  i as default
};
