import { p as l, r as P, c as N } from "./part-cHHYRMjU.js";
import { c as A } from "./context-Dl3U5bEZ.js";
import { p as R, c as B } from "./icons-UwCTIi5e.js";
import { a3 as F } from "./zag-BZ5afQ41.js";
import { T as G, f as W, g as j } from "./popover-D1TcA-_D.js";
import { r as v, k as T, f as V, g as C, B as q, h as f, l as H, d as U, e as $, a as i, w as p, u, o as X, b as E, j as M } from "./mount-DUhP2Rd4.js";
const t = P.sidebar, L = { side: { type: String, default: "left" } }, h = A("SidebarProvider"), Y = (e) => e instanceof HTMLElement && (e.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(e.tagName)), z = l("SidebarProvider", "div", {
  recipe: t.provider,
  props: {
    variant: { type: String, default: "sidebar" },
    collapsed: F,
    defaultCollapsed: Boolean,
    persistKey: { type: String, default: "wabi-sidebar" }
  },
  emits: { "update:collapsed": (e) => !0 },
  setup(e, { emit: n }) {
    const o = v(e.defaultCollapsed), r = H(() => e.collapsed ?? o.value), s = v(!1), b = v(!0), m = v(), y = v();
    let g = null;
    const S = (a) => {
      o.value = a, n("update:collapsed", a);
    }, _ = () => {
      if (!b.value) {
        s.value = !s.value;
        return;
      }
      S(!r.value), e.persistKey && localStorage.setItem(e.persistKey, String(r.value));
    };
    T(s, (a) => {
      a && (g = document.activeElement);
      for (const w of m.value?.children ?? [])
        w !== y.value && !w.hasAttribute("data-wabi-backdrop") && w.toggleAttribute("inert", a);
      a ? y.value?.focus() : g?.focus();
    }, { flush: "post" });
    const k = (a) => {
      a.key === "Escape" && s.value && (s.value = !1), (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "b" && !Y(a.target) && (a.preventDefault(), _());
    };
    let d;
    const c = () => {
      b.value = d.matches, d.matches && (s.value = !1);
    };
    return V(() => {
      const a = e.persistKey ? localStorage.getItem(e.persistKey) : null;
      a !== null && a === "true" !== r.value && S(a === "true"), d = window.matchMedia("(min-width: 1024px)"), c(), d.addEventListener("change", c), document.addEventListener("keydown", k);
    }), C(() => {
      d?.removeEventListener("change", c), document.removeEventListener("keydown", k);
    }), h.provide({ collapsed: r, mobileOpen: s, isDesktop: b, panel: y, panelId: q(), toggle: _ }), (a) => ({
      class: e.variant === "inset" && "bg-sidebar",
      attrs: {
        ref: m,
        "data-state": r.value ? "collapsed" : "expanded",
        "data-mobile": s.value ? "open" : "closed",
        "data-variant": e.variant
      },
      children: [
        f("div", { "aria-hidden": "true", "data-wabi-backdrop": "", class: t.backdrop.base, onClick: () => s.value = !1 }),
        a()
      ]
    });
  }
}), J = l("Sidebar", "aside", {
  props: L,
  defaults: { "aria-label": "Sidebar" },
  setup(e) {
    const { mobileOpen: n, isDesktop: o, panel: r, panelId: s } = h.use();
    return () => ({
      class: [t.root_base.base, t.root_side.variants.value[e.side]],
      attrs: {
        ref: r,
        id: s,
        tabindex: -1,
        inert: !o.value && !n.value,
        role: n.value ? "dialog" : void 0,
        "aria-modal": n.value ? "true" : void 0
      }
    });
  }
}), Q = l("SidebarTrigger", "button", {
  recipe: t.trigger,
  defaults: { type: "button", "aria-label": "Toggle sidebar" },
  setup() {
    const { collapsed: e, mobileOpen: n, isDesktop: o, panelId: r, toggle: s } = h.use();
    return (b) => ({
      attrs: { "aria-controls": r, "aria-expanded": o.value ? !e.value : n.value, onClick: s },
      children: b() ?? [R("h-[18px] w-[18px]")]
    });
  }
});
l("SidebarRail", "button", {
  props: L,
  defaults: { type: "button", "aria-label": "Toggle sidebar", tabindex: -1 },
  setup(e) {
    const { toggle: n } = h.use();
    return () => ({ class: [t.rail_base.base, t.rail_side.variants.value[e.side]], attrs: { onClick: n } });
  }
});
l("SidebarHeader", "div", { recipe: t.header });
const Z = l("SidebarContent", "div", { recipe: t.content });
l("SidebarFooter", "div", { recipe: t.footer });
const ee = l("SidebarInset", "main", { recipe: t.inset });
l("SidebarInput", "input", { recipe: t.input, defaults: { type: "search", "aria-label": "Search" } });
const te = l("SidebarGroup", "div", {
  recipe: t.group,
  props: { collapsible: Boolean, label: String, defaultOpen: { type: Boolean, default: !0 } },
  setup: (e) => (n) => e.collapsible ? {
    tag: "details",
    class: "group/collapsible-group wabi-collapsible",
    attrs: { open: e.defaultOpen },
    children: [
      f("summary", { class: t.group_summary.base }, [
        f("span", e.label),
        B("ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible-group:rotate-90")
      ]),
      n()
    ]
  } : { attrs: { role: "group" } }
}), ae = l("SidebarGroupLabel", "div", { recipe: t.group_label }), oe = l("SidebarMenu", "ul", { recipe: t.menu }), I = l("SidebarMenuItem", "li", { recipe: t.menu_item }), D = "group-data-[state=collapsed]/sidebar:[&>span]:block group-data-[state=collapsed]/sidebar:[&>span]:sr-only", K = { href: String, active: Boolean }, O = (e) => ({
  tag: e.href === void 0 ? "button" : "a",
  attrs: { href: e.href, type: e.href === void 0 ? "button" : void 0, "aria-current": e.active ? "page" : void 0 }
}), x = l("SidebarMenuButton", "a", {
  recipe: t.menu_button,
  props: { ...K, tooltip: String },
  setup(e) {
    const { collapsed: n, isDesktop: o } = h.use();
    return () => ({
      ...O(e),
      class: D,
      wrap: (r) => e.tooltip ? f(j, { class: "w-full", openDelay: 0, closeDelay: 0, disabled: !n.value || !o.value }, () => [
        f(G, { type: null, ...r.props, as: r.type }, () => r.children),
        f(W, () => e.tooltip)
      ]) : r
    });
  }
});
l("SidebarMenuAction", "button", { recipe: t.menu_action, defaults: { type: "button" } });
const le = l("SidebarMenuBadge", "span", { recipe: t.menu_badge });
l("SidebarMenuSkeleton", "div", {
  recipe: t.menu_skeleton,
  props: { showIcon: { type: Boolean, default: !0 } },
  setup: (e) => () => ({
    children: [e.showIcon && f("div", { class: t.menu_skeleton_icon.base }), f("div", { class: t.menu_skeleton_bar.base })]
  })
});
l("SidebarMenuCollapsible", "details", {
  recipe: t.menu_collapsible,
  props: { label: { type: String, required: !0 }, icon: Function, defaultOpen: Boolean },
  setup(e) {
    const { collapsed: n, isDesktop: o } = h.use(), r = v(), s = v(), b = v(!1);
    let m;
    const y = () => r.value?.querySelector(":scope > ul"), g = () => {
      clearTimeout(m), b.value = !1;
    }, S = (d) => {
      d.key === "Escape" && g();
    }, _ = () => {
      clearTimeout(m), n.value && o.value && (b.value = !0);
    }, k = () => {
      clearTimeout(m), m = setTimeout(g, 150);
    };
    return T(b, (d) => {
      const c = y();
      if (!(!c || !s.value))
        if (c.dataset.flyout = d ? "open" : "closed", d) {
          const a = s.value.getBoundingClientRect(), w = a.right + 8 + c.offsetWidth > window.innerWidth;
          c.style.top = `${Math.round(a.top)}px`, c.style.left = `${Math.round(w ? a.left - c.offsetWidth - 8 : a.right + 8)}px`, document.addEventListener("keydown", S);
        } else
          c.style.top = c.style.left = "", document.removeEventListener("keydown", S);
    }, { flush: "post" }), T(n, g), C(() => {
      clearTimeout(m), document.removeEventListener("keydown", S);
    }), (d) => ({
      // Closed <details> do not render their content, so the flyout needs it open.
      attrs: { ref: r, open: e.defaultOpen || b.value || void 0, onMouseenter: _, onMouseleave: k, onFocusin: _, onFocusout: k },
      children: [
        f("summary", { ref: s, class: N(t.menu_collapsible_summary.base, D) }, [
          e.icon?.(),
          f("span", e.label),
          B("chevron ml-auto h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible:rotate-90")
        ]),
        d()
      ]
    });
  }
});
l("SidebarMenuSub", "ul", { recipe: t.menu_sub });
l("SidebarMenuSubItem", "li", { recipe: t.menu_sub_item });
l("SidebarMenuSubButton", "a", { recipe: t.menu_sub_button, props: K, setup: (e) => () => O(e) });
const ne = { class: "h-80 transform-gpu overflow-hidden rounded-md border border-border" }, pe = /* @__PURE__ */ U({
  __name: "basic",
  setup(e) {
    return (n, o) => (X(), $("div", ne, [
      i(u(z), {
        "persist-key": "docs-vue-sidebar",
        class: "h-full min-h-0"
      }, {
        default: p(() => [
          i(u(J), { class: "h-full" }, {
            default: p(() => [
              i(u(Z), null, {
                default: p(() => [
                  i(u(te), null, {
                    default: p(() => [
                      i(u(ae), null, {
                        default: p(() => [...o[0] || (o[0] = [
                          E("Workspace", -1)
                        ])]),
                        _: 1
                      }),
                      i(u(oe), null, {
                        default: p(() => [
                          i(u(I), null, {
                            default: p(() => [
                              i(u(x), {
                                href: "#",
                                active: "",
                                tooltip: "Inbox"
                              }, {
                                default: p(() => [...o[1] || (o[1] = [
                                  M("b", { "aria-hidden": "true" }, "I", -1),
                                  M("span", null, "Inbox", -1)
                                ])]),
                                _: 1
                              }),
                              i(u(le), null, {
                                default: p(() => [...o[2] || (o[2] = [
                                  E("3", -1)
                                ])]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          i(u(I), null, {
                            default: p(() => [
                              i(u(x), {
                                href: "#",
                                tooltip: "Projects"
                              }, {
                                default: p(() => [...o[3] || (o[3] = [
                                  M("b", { "aria-hidden": "true" }, "P", -1),
                                  M("span", null, "Projects", -1)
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
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          i(u(ee), { class: "min-h-0 p-4" }, {
            default: p(() => [
              i(u(Q)),
              o[4] || (o[4] = M("p", { class: "mt-4 text-sm" }, "Your page goes here.", -1))
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]));
  }
});
export {
  pe as default
};
