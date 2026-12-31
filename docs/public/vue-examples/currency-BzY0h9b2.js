import { N as n } from "./number-input-tio2ApfM.js";
import { d as o, c as u, u as c, r as l, o as t } from "./mount-SnJmq5X-.js";
const f = /* @__PURE__ */ o({
  __name: "currency",
  setup(s) {
    const e = l(12.5);
    return (m, r) => (t(), u(c(n), {
      modelValue: e.value,
      "onUpdate:modelValue": r[0] || (r[0] = (a) => e.value = a),
      name: "price",
      "aria-label": "Price",
      format: "currency",
      currency: "USD",
      step: 0.5,
      min: 0,
      class: "w-40"
    }, null, 8, ["modelValue"]));
  }
});
export {
  f as default
};
