import { T as t } from "./toggle-DI8e1iGF.js";
import { d as l, c as r, w as s, u as n, r as u, o as d, b as p } from "./mount-I33Pyruv.js";
const _ = /* @__PURE__ */ l({
  __name: "basic",
  setup(m) {
    const a = u(!1);
    return (f, e) => (d(), r(n(t), {
      modelValue: a.value,
      "onUpdate:modelValue": e[0] || (e[0] = (o) => a.value = o),
      appearance: "outline"
    }, {
      default: s(() => [...e[1] || (e[1] = [
        p("Bold", -1)
      ])]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  _ as default
};
