import { I as n } from "./number-input-D7ag538C.js";
import { d as l, c as r, u as t, r as s, o as u } from "./mount-DUhP2Rd4.js";
const i = /* @__PURE__ */ l({
  __name: "basic",
  setup(c) {
    const e = s("");
    return (m, a) => (u(), r(t(n), {
      modelValue: e.value,
      "onUpdate:modelValue": a[0] || (a[0] = (o) => e.value = o),
      name: "code",
      length: 6,
      "aria-label": "Verification code"
    }, null, 8, ["modelValue"]));
  }
});
export {
  i as default
};
