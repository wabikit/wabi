import { C as l } from "./date-picker-CPugoI3S.js";
import { d as n, c as r, u as s, r as t, o as u } from "./mount-DUhP2Rd4.js";
const f = /* @__PURE__ */ n({
  __name: "calendar",
  setup(d) {
    const e = t("2026-06-15");
    return (m, a) => (u(), r(s(l), {
      modelValue: e.value,
      "onUpdate:modelValue": a[0] || (a[0] = (o) => e.value = o),
      name: "day",
      class: "w-fit"
    }, null, 8, ["modelValue"]));
  }
});
export {
  f as default
};
