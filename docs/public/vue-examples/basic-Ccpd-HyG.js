import { D as l } from "./date-picker-B8w2AFtH.js";
import { d as r, c as s, u as n, r as t, o as u } from "./mount-C9wA9Bgj.js";
const f = /* @__PURE__ */ r({
  __name: "basic",
  setup(d) {
    const a = t("");
    return (m, e) => (u(), s(n(l), {
      modelValue: a.value,
      "onUpdate:modelValue": e[0] || (e[0] = (o) => a.value = o),
      name: "day",
      "aria-label": "Day",
      placeholder: "Choose a day",
      class: "w-72"
    }, null, 8, ["modelValue"]));
  }
});
export {
  f as default
};
