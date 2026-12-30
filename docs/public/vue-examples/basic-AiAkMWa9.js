import { h as u, d, c as f, w as n, u as a, o as g, a as e, n as p, e as P, F as k, i as m, b as h, t as _, r as x } from "./mount-DUhP2Rd4.js";
import { p as i, r as C, a as v } from "./part-cHHYRMjU.js";
import { a as N, c as b, d as B } from "./icons-UwCTIi5e.js";
const t = C.pagination, L = i("Pagination", "nav", { recipe: t.root, defaults: { "aria-label": "pagination" } }), M = i("PaginationContent", "ul", { recipe: t.content }), r = i("PaginationItem", "li"), w = i("PaginationLink", "a", {
  props: { active: Boolean },
  setup: (c) => () => ({
    class: v(t.link, { state: c.active ? "active" : "inactive" }),
    attrs: { "aria-current": c.active ? "page" : void 0 }
  })
}), y = i("PaginationPrevious", "a", {
  defaults: { "aria-label": "Go to previous page" },
  setup: () => () => ({ class: [v(t.link), t.previous.base], children: [N(), u("span", "Previous")] })
}), E = i("PaginationNext", "a", {
  defaults: { "aria-label": "Go to next page" },
  setup: () => () => ({ class: [v(t.link), t.next.base], children: [u("span", "Next"), b()] })
}), I = i("PaginationEllipsis", "span", {
  recipe: t.ellipsis,
  setup: () => () => ({ children: [B(), u("span", { class: "sr-only" }, "More pages")] })
}), R = /* @__PURE__ */ d({
  __name: "basic",
  setup(c) {
    const s = x(2);
    return ($, l) => (g(), f(a(L), null, {
      default: n(() => [
        e(a(M), null, {
          default: n(() => [
            e(a(r), null, {
              default: n(() => [
                e(a(y), {
                  href: "#",
                  onClick: l[0] || (l[0] = p((o) => s.value = Math.max(1, s.value - 1), ["prevent"]))
                })
              ]),
              _: 1
            }),
            (g(), P(k, null, m(3, (o) => e(a(r), { key: o }, {
              default: n(() => [
                e(a(w), {
                  href: "#",
                  active: o === s.value,
                  onClick: p((F) => s.value = o, ["prevent"])
                }, {
                  default: n(() => [
                    h(_(o), 1)
                  ]),
                  _: 2
                }, 1032, ["active", "onClick"])
              ]),
              _: 2
            }, 1024)), 64)),
            e(a(r), null, {
              default: n(() => [
                e(a(I))
              ]),
              _: 1
            }),
            e(a(r), null, {
              default: n(() => [
                e(a(E), {
                  href: "#",
                  onClick: l[1] || (l[1] = p((o) => s.value = Math.min(3, s.value + 1), ["prevent"]))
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
  R as default
};
