import { S as o } from "./checkbox--a2_k5BF.js";
import { d as r, c as s, w as l, u as n, r as u, o as m, b as d } from "./mount-I33Pyruv.js";
const _ = /* @__PURE__ */ r({
  __name: "basic",
  setup(p) {
    const a = u(!0);
    return (f, e) => (m(), s(n(o), {
      modelValue: a.value,
      "onUpdate:modelValue": e[0] || (e[0] = (t) => a.value = t),
      name: "alerts"
    }, {
      default: l(() => [...e[1] || (e[1] = [
        d("Email alerts", -1)
      ])]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  _ as default
};
