import { C as o } from "./checkbox-CVT2jkwz.js";
import { d as s, c as r, w as m, u as l, r as n, o as u, b as p } from "./mount-SnJmq5X-.js";
const x = /* @__PURE__ */ s({
  __name: "basic",
  setup(d) {
    const t = n(!1);
    return (f, e) => (u(), r(l(o), {
      modelValue: t.value,
      "onUpdate:modelValue": e[0] || (e[0] = (a) => t.value = a),
      name: "terms"
    }, {
      default: m(() => [...e[1] || (e[1] = [
        p("Accept the terms", -1)
      ])]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  x as default
};
