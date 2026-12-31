import { I as o } from "./input-CFQeUQQG.js";
import { d as n, c as s, u as t, r, o as m } from "./mount-DdHNcGDJ.js";
const c = /* @__PURE__ */ n({
  __name: "invalid",
  setup(u) {
    const a = r("ada@");
    return (i, e) => (m(), s(t(o), {
      modelValue: a.value,
      "onUpdate:modelValue": e[0] || (e[0] = (l) => a.value = l),
      class: "max-w-sm",
      "aria-label": "Email",
      invalid: !/.+@.+/.test(a.value)
    }, null, 8, ["modelValue", "invalid"]));
  }
});
export {
  c as default
};
