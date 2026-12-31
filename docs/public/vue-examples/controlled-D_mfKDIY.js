import { B as r } from "./button-DXIgMOSY.js";
import { l as u, n as p, o as i, p as f, s as d } from "./dialog-CRkl5Eww.js";
import { d as m, e as g, a as o, w as t, u as l, F as v, r as C, o as D, b as a } from "./mount-DdHNcGDJ.js";
const N = /* @__PURE__ */ m({
  __name: "controlled",
  setup(k) {
    const n = C(!1);
    return (x, e) => (D(), g(v, null, [
      o(l(r), {
        appearance: "outline",
        onClick: e[0] || (e[0] = (s) => n.value = !0)
      }, {
        default: t(() => [...e[3] || (e[3] = [
          a("Open from code", -1)
        ])]),
        _: 1
      }),
      o(l(d), {
        open: n.value,
        "onUpdate:open": e[2] || (e[2] = (s) => n.value = s)
      }, {
        default: t(() => [
          o(l(u), null, {
            default: t(() => [
              o(l(p), null, {
                default: t(() => [...e[4] || (e[4] = [
                  a("Opened with v-model:open", -1)
                ])]),
                _: 1
              }),
              o(l(i), null, {
                default: t(() => [...e[5] || (e[5] = [
                  a("Set it to false to close the dialog.", -1)
                ])]),
                _: 1
              }),
              o(l(f), null, {
                default: t(() => [
                  o(l(r), {
                    onClick: e[1] || (e[1] = (s) => n.value = !1)
                  }, {
                    default: t(() => [...e[6] || (e[6] = [
                      a("Close", -1)
                    ])]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["open"])
    ], 64));
  }
});
export {
  N as default
};
