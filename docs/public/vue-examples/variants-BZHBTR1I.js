import { T as i, a as u, b as d, c as f } from "./tabs-DrBWMzrC.js";
import { d as m, e as n, F as p, i as T, o, a, w as t, u as s, b as l } from "./mount-DUhP2Rd4.js";
const b = { class: "grid gap-8" }, g = /* @__PURE__ */ m({
  __name: "variants",
  setup(v) {
    return (k, e) => (o(), n("div", b, [
      (o(), n(p, null, T(["pill", "underline"], (r) => a(s(f), {
        key: r,
        variant: r,
        "default-value": "day"
      }, {
        default: t(() => [
          a(s(i), {
            "aria-label": `Period, ${r}`
          }, {
            default: t(() => [
              a(s(u), { value: "day" }, {
                default: t(() => [...e[0] || (e[0] = [
                  l("Day", -1)
                ])]),
                _: 1
              }),
              a(s(u), { value: "week" }, {
                default: t(() => [...e[1] || (e[1] = [
                  l("Week", -1)
                ])]),
                _: 1
              }),
              a(s(u), { value: "month" }, {
                default: t(() => [...e[2] || (e[2] = [
                  l("Month", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["aria-label"]),
          a(s(d), { value: "day" }, {
            default: t(() => [...e[3] || (e[3] = [
              l("Today", -1)
            ])]),
            _: 1
          }),
          a(s(d), { value: "week" }, {
            default: t(() => [...e[4] || (e[4] = [
              l("This week", -1)
            ])]),
            _: 1
          }),
          a(s(d), { value: "month" }, {
            default: t(() => [...e[5] || (e[5] = [
              l("This month", -1)
            ])]),
            _: 1
          })
        ]),
        _: 2
      }, 1032, ["variant"])), 64))
    ]));
  }
});
export {
  g as default
};
