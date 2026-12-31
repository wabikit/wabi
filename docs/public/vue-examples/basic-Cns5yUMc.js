import { L as l, T as r } from "./input-BQDoomtZ.js";
import { d, e as u, a as o, w as n, u as t, r as i, o as m, b as f } from "./mount-C9wA9Bgj.js";
const p = { class: "grid w-full max-w-sm gap-2" }, x = /* @__PURE__ */ d({
  __name: "basic",
  setup(b) {
    const a = i("");
    return (c, e) => (m(), u("div", p, [
      o(t(l), { for: "bio" }, {
        default: n(() => [...e[1] || (e[1] = [
          f("Bio", -1)
        ])]),
        _: 1
      }),
      o(t(r), {
        id: "bio",
        modelValue: a.value,
        "onUpdate:modelValue": e[0] || (e[0] = (s) => a.value = s),
        placeholder: "A few words about you"
      }, null, 8, ["modelValue"])
    ]));
  }
});
export {
  x as default
};
