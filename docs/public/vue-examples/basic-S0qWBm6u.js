import { B as t } from "./button-Cl5N8q77.js";
import { d as o, e as p, a, w as r, u as n, o as l, b as s } from "./mount-C9wA9Bgj.js";
const u = { class: "flex flex-wrap items-center gap-3" }, x = /* @__PURE__ */ o({
  __name: "basic",
  setup(d) {
    return (i, e) => (l(), p("div", u, [
      a(n(t), null, {
        default: r(() => [...e[0] || (e[0] = [
          s("Primary", -1)
        ])]),
        _: 1
      }),
      a(n(t), { appearance: "secondary" }, {
        default: r(() => [...e[1] || (e[1] = [
          s("Secondary", -1)
        ])]),
        _: 1
      }),
      a(n(t), { appearance: "outline" }, {
        default: r(() => [...e[2] || (e[2] = [
          s("Outline", -1)
        ])]),
        _: 1
      }),
      a(n(t), { appearance: "ghost" }, {
        default: r(() => [...e[3] || (e[3] = [
          s("Ghost", -1)
        ])]),
        _: 1
      }),
      a(n(t), { appearance: "destructive" }, {
        default: r(() => [...e[4] || (e[4] = [
          s("Destructive", -1)
        ])]),
        _: 1
      }),
      a(n(t), { appearance: "link" }, {
        default: r(() => [...e[5] || (e[5] = [
          s("Link", -1)
        ])]),
        _: 1
      })
    ]));
  }
});
export {
  x as default
};
