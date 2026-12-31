import { B as s } from "./button-DXIgMOSY.js";
import { D as n, l as r, m as u, n as d, o as f, p, q as m, r as g, s as D } from "./dialog-CRkl5Eww.js";
import { I as C } from "./input-CFQeUQQG.js";
import { d as _, c as k, w as e, u as a, o as x, a as o, b as t } from "./mount-DdHNcGDJ.js";
const A = /* @__PURE__ */ _({
  __name: "basic",
  setup(B) {
    return (b, l) => (x(), k(a(D), null, {
      default: e(({ close: i }) => [
        o(a(n), { as: a(s) }, {
          default: e(() => [...l[0] || (l[0] = [
            t("Edit profile", -1)
          ])]),
          _: 1
        }, 8, ["as"]),
        o(a(r), null, {
          default: e(() => [
            o(a(u), null, {
              default: e(() => [
                o(a(d), null, {
                  default: e(() => [...l[1] || (l[1] = [
                    t("Edit profile", -1)
                  ])]),
                  _: 1
                }),
                o(a(f), null, {
                  default: e(() => [...l[2] || (l[2] = [
                    t("Other people see this name.", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            o(a(C), {
              "aria-label": "Name",
              "model-value": "Ada Lovelace"
            }),
            o(a(p), null, {
              default: e(() => [
                o(a(m), null, {
                  default: e(() => [...l[3] || (l[3] = [
                    t("Cancel", -1)
                  ])]),
                  _: 1
                }),
                o(a(g), { onClick: i }, {
                  default: e(() => [...l[4] || (l[4] = [
                    t("Save", -1)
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
  A as default
};
