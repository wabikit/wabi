import { p, r as d } from "./part-Bb0-4wn7.js";
import { d as n, e as i, a, w as t, u as r, o as l, b as s } from "./mount-SnJmq5X-.js";
const o = p("Badge", "div", { recipe: d.badge.root }), u = { class: "flex flex-wrap gap-2" }, _ = /* @__PURE__ */ n({
  __name: "basic",
  setup(f) {
    return (m, e) => (l(), i("div", u, [
      a(r(o), null, {
        default: t(() => [...e[0] || (e[0] = [
          s("New", -1)
        ])]),
        _: 1
      }),
      a(r(o), { appearance: "secondary" }, {
        default: t(() => [...e[1] || (e[1] = [
          s("Draft", -1)
        ])]),
        _: 1
      }),
      a(r(o), { appearance: "outline" }, {
        default: t(() => [...e[2] || (e[2] = [
          s("Archived", -1)
        ])]),
        _: 1
      }),
      a(r(o), { appearance: "destructive" }, {
        default: t(() => [...e[3] || (e[3] = [
          s("Overdue", -1)
        ])]),
        _: 1
      })
    ]));
  }
});
export {
  _ as default
};
