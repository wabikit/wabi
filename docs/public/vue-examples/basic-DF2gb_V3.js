import { B as s } from "./button-BHu15B86.js";
import { A as i, a as n, b as u, c as d, d as f, e as p, f as D, g, h as A } from "./dialog-DthAOBEc.js";
import { d as m, c as _, w as l, u as t, o as C, a, b as r } from "./mount-DUhP2Rd4.js";
const b = /* @__PURE__ */ m({
  __name: "basic",
  setup(c) {
    return (k, e) => (C(), _(t(A), null, {
      default: l(({ close: o }) => [
        a(t(i), {
          as: t(s),
          appearance: "destructive"
        }, {
          default: l(() => [...e[0] || (e[0] = [
            r("Delete project", -1)
          ])]),
          _: 1
        }, 8, ["as"]),
        a(t(n), null, {
          default: l(() => [
            a(t(u), null, {
              default: l(() => [
                a(t(d), null, {
                  default: l(() => [...e[1] || (e[1] = [
                    r("Delete this project?", -1)
                  ])]),
                  _: 1
                }),
                a(t(f), null, {
                  default: l(() => [...e[2] || (e[2] = [
                    r("Its files are removed for everyone.", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            a(t(p), null, {
              default: l(() => [
                a(t(D), null, {
                  default: l(() => [...e[3] || (e[3] = [
                    r("Keep it", -1)
                  ])]),
                  _: 1
                }),
                a(t(g), {
                  appearance: "destructive",
                  onClick: o
                }, {
                  default: l(() => [...e[4] || (e[4] = [
                    r("Delete", -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 2
            }, 1024)
          ]),
          _: 2
        }, 1024)
      ]),
      _: 1
    }));
  }
});
export {
  b as default
};
