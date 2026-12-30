import { B as s } from "./button-BHu15B86.js";
import { D as d, f as i, g as p, h as a, i as f, j as m, k as D, l as w, m as M, n as g } from "./menu-BBEzKn8r.js";
import { d as S, e as b, a as n, w as l, u as t, j as v, t as x, F as k, r as B, o as C, b as o } from "./mount-DUhP2Rd4.js";
const E = { class: "mt-4 text-sm text-muted-foreground" }, _ = /* @__PURE__ */ S({
  __name: "basic",
  setup(y) {
    const u = B("nothing yet");
    return (F, e) => (C(), b(k, null, [
      n(t(g), {
        onSelect: e[0] || (e[0] = (r) => u.value = r)
      }, {
        default: l(() => [
          n(t(d), {
            as: t(s),
            appearance: "outline"
          }, {
            default: l(() => [...e[1] || (e[1] = [
              o("Actions", -1)
            ])]),
            _: 1
          }, 8, ["as"]),
          n(t(i), null, {
            default: l(() => [
              n(t(p), null, {
                default: l(() => [...e[2] || (e[2] = [
                  o("File", -1)
                ])]),
                _: 1
              }),
              n(t(a), { value: "edit" }, {
                default: l(() => [
                  e[4] || (e[4] = o("Edit ", -1)),
                  n(t(f), null, {
                    default: l(() => [...e[3] || (e[3] = [
                      o("⌘E", -1)
                    ])]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              n(t(a), { value: "duplicate" }, {
                default: l(() => [...e[5] || (e[5] = [
                  o("Duplicate", -1)
                ])]),
                _: 1
              }),
              n(t(m), null, {
                default: l(() => [
                  n(t(D), null, {
                    default: l(() => [...e[6] || (e[6] = [
                      o("Share", -1)
                    ])]),
                    _: 1
                  }),
                  n(t(w), null, {
                    default: l(() => [
                      n(t(a), { value: "email" }, {
                        default: l(() => [...e[7] || (e[7] = [
                          o("Email", -1)
                        ])]),
                        _: 1
                      }),
                      n(t(a), { value: "link" }, {
                        default: l(() => [...e[8] || (e[8] = [
                          o("Copy link", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              n(t(M)),
              n(t(a), {
                value: "delete",
                disabled: ""
              }, {
                default: l(() => [...e[9] || (e[9] = [
                  o("Delete", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      v("p", E, "Last action: " + x(u.value), 1)
    ], 64));
  }
});
export {
  _ as default
};
