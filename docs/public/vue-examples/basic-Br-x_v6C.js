import { p as t, r as i } from "./part-aaveuBUz.js";
import { c as p, d as m } from "./icons-avLY0XWm.js";
import { h as b, d as f, c as B, w as a, u as e, o as _, a as r, b as u } from "./mount-C9wA9Bgj.js";
const l = i.breadcrumb, g = t("Breadcrumb", "nav", { defaults: { "aria-label": "breadcrumb" } }), k = t("BreadcrumbList", "ol", { recipe: l.list }), n = t("BreadcrumbItem", "li", { recipe: l.item }), d = t("BreadcrumbLink", "a", { recipe: l.link }), h = t("BreadcrumbPage", "span", { recipe: l.page, defaults: { "aria-current": "page" } }), c = t("BreadcrumbSeparator", "li", {
  recipe: l.separator,
  defaults: { role: "presentation", "aria-hidden": "true" },
  setup: () => (o) => ({ children: o() ?? [p()] })
});
t("BreadcrumbEllipsis", "span", {
  recipe: l.ellipsis,
  defaults: { role: "presentation" },
  setup: () => () => ({ children: [m(), b("span", { class: "sr-only" }, "More")] })
});
const v = /* @__PURE__ */ f({
  __name: "basic",
  setup(o) {
    return (x, s) => (_(), B(e(g), null, {
      default: a(() => [
        r(e(k), null, {
          default: a(() => [
            r(e(n), null, {
              default: a(() => [
                r(e(d), { href: "#" }, {
                  default: a(() => [...s[0] || (s[0] = [
                    u("Home", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(e(c)),
            r(e(n), null, {
              default: a(() => [
                r(e(d), { href: "#" }, {
                  default: a(() => [...s[1] || (s[1] = [
                    u("Projects", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(e(c)),
            r(e(n), null, {
              default: a(() => [
                r(e(h), null, {
                  default: a(() => [...s[2] || (s[2] = [
                    u("Website", -1)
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
  v as default
};
