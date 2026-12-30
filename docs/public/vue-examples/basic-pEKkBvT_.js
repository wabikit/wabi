import { T as d, a as l, b as r, c as m } from "./tabs-CKJerS8l.js";
import { d as f, c as p, w as e, u as s, r as i, o as b, a as t, b as o } from "./mount-DuN3lKsc.js";
const C = /* @__PURE__ */ f({
  __name: "basic",
  setup(w) {
    const u = i("account");
    return (T, a) => (b(), p(s(m), {
      modelValue: u.value,
      "onUpdate:modelValue": a[0] || (a[0] = (n) => u.value = n),
      class: "max-w-md"
    }, {
      default: e(() => [
        t(s(d), { "aria-label": "Settings" }, {
          default: e(() => [
            t(s(l), { value: "account" }, {
              default: e(() => [...a[1] || (a[1] = [
                o("Account", -1)
              ])]),
              _: 1
            }),
            t(s(l), { value: "password" }, {
              default: e(() => [...a[2] || (a[2] = [
                o("Password", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        }),
        t(s(r), { value: "account" }, {
          default: e(() => [...a[3] || (a[3] = [
            o("Change your name and email.", -1)
          ])]),
          _: 1
        }),
        t(s(r), { value: "password" }, {
          default: e(() => [...a[4] || (a[4] = [
            o("Choose a new password.", -1)
          ])]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  C as default
};
