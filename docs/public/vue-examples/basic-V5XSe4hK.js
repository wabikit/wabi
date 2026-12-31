import { B as l } from "./button-DXIgMOSY.js";
import { t as o, v as n, w as u, x as i, y as d, z as f, B as p, C as w } from "./dialog-CRkl5Eww.js";
import { d as D, c as m, w as a, u as e, o as _, a as t, b as s } from "./mount-DdHNcGDJ.js";
const T = /* @__PURE__ */ D({
  __name: "basic",
  setup(x) {
    return (B, r) => (_(), m(e(w), null, {
      default: a(() => [
        t(e(o), {
          as: e(l),
          appearance: "outline"
        }, {
          default: a(() => [...r[0] || (r[0] = [
            s("Open filters", -1)
          ])]),
          _: 1
        }, 8, ["as"]),
        t(e(n), { side: "right" }, {
          default: a(() => [
            t(e(u), null, {
              default: a(() => [
                t(e(i), null, {
                  default: a(() => [...r[1] || (r[1] = [
                    s("Filters", -1)
                  ])]),
                  _: 1
                }),
                t(e(d), null, {
                  default: a(() => [...r[2] || (r[2] = [
                    s("Narrow down the list.", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            t(e(f), null, {
              default: a(() => [
                t(e(p), null, {
                  default: a(() => [...r[3] || (r[3] = [
                    s("Done", -1)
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
    }));
  }
});
export {
  T as default
};
