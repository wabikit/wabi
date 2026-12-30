import { L as s, I as m } from "./input-BkbTWWt9.js";
import { d as r, e as n, a as l, w as u, u as o, r as d, o as i, b as p } from "./mount-DUhP2Rd4.js";
const f = { class: "grid w-full max-w-sm gap-2" }, w = /* @__PURE__ */ r({
  __name: "basic",
  setup(c) {
    const a = d("");
    return (_, e) => (i(), n("div", f, [
      l(o(s), { for: "email" }, {
        default: u(() => [...e[1] || (e[1] = [
          p("Email", -1)
        ])]),
        _: 1
      }),
      l(o(m), {
        id: "email",
        modelValue: a.value,
        "onUpdate:modelValue": e[0] || (e[0] = (t) => a.value = t),
        type: "email",
        placeholder: "you@example.com"
      }, null, 8, ["modelValue"])
    ]));
  }
});
export {
  w as default
};
