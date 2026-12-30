import { B as p } from "./button-BHu15B86.js";
import { D as m, f, o as i, m as w, p as D, q as l, n as k } from "./menu-BBEzKn8r.js";
import { d as v, c as M, w as o, u as a, o as x, a as r, b as n, r as s } from "./mount-DUhP2Rd4.js";
const C = /* @__PURE__ */ v({
  __name: "checkbox_and_radio",
  setup(B) {
    const d = s(!0), u = s("name");
    return (V, e) => (x(), M(a(k), null, {
      default: o(() => [
        r(a(m), {
          as: a(p),
          appearance: "outline"
        }, {
          default: o(() => [...e[2] || (e[2] = [
            n("View", -1)
          ])]),
          _: 1
        }, 8, ["as"]),
        r(a(f), null, {
          default: o(() => [
            r(a(i), {
              checked: d.value,
              "onUpdate:checked": e[0] || (e[0] = (t) => d.value = t),
              value: "grid"
            }, {
              default: o(() => [...e[3] || (e[3] = [
                n("Show grid", -1)
              ])]),
              _: 1
            }, 8, ["checked"]),
            r(a(w)),
            r(a(D), {
              modelValue: u.value,
              "onUpdate:modelValue": e[1] || (e[1] = (t) => u.value = t),
              "aria-label": "Order"
            }, {
              default: o(() => [
                r(a(l), { value: "name" }, {
                  default: o(() => [...e[4] || (e[4] = [
                    n("By name", -1)
                  ])]),
                  _: 1
                }),
                r(a(l), { value: "date" }, {
                  default: o(() => [...e[5] || (e[5] = [
                    n("By date", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }));
  }
});
export {
  C as default
};
