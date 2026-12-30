import { p as L, r as fe } from "./part-cHHYRMjU.js";
import { c as me } from "./context-Dl3U5bEZ.js";
import { u as Te, v as Ee } from "./overlay-CFxu53wq.js";
import { c as ye, X as re, au as we, d as G, e as x, k as Ie, h as X, m as be, M as he, o as Ce } from "./zag-BZ5afQ41.js";
import { g as ne } from "./tabbable-Cb5pn3d0.js";
import { q as K } from "./query-Z7RvwDG0.js";
import { n as F } from "./navigate-wrTrTgJD.js";
import { r as Oe } from "./raf-BdJpLtVt.js";
import { t as Ne } from "./dismissable-layer-DX016SLQ.js";
import { k as Pe, f as Ve, g as Re, r as Z, d as ke, c as Le, w as I, u as b, o as Ae, a as N, b as D } from "./mount-DUhP2Rd4.js";
import { v as Se } from "./visually-hidden-D4zWbAmo.js";
import { t as E } from "./number-Dc8z7wwU.js";
var De = ye("navigation-menu").parts(
  "root",
  "viewportPositioner",
  "viewport",
  "trigger",
  "content",
  "list",
  "item",
  "link",
  "indicator",
  "itemIndicator",
  "arrow"
), h = De.build(), oe = (e) => e.ids?.root ?? `nav-menu:${e.id}`, ie = (e, t) => e.ids?.trigger?.(t) ?? `nav-menu:${e.id}:trigger:${t}`, H = (e, t) => e.ids?.triggerProxy?.(t) ?? `nav-menu:${e.id}:trigger-proxy:${t}`, M = (e, t) => e.ids?.content?.(t) ?? `nav-menu:${e.id}:content:${t}`, ae = (e) => e.ids?.viewport ?? `nav-menu:${e.id}:viewport`, se = (e) => e.ids?.list ?? `nav-menu:${e.id}:list`, Me = (e, t) => e.ids?.item?.(t) ?? `nav-menu:${e.id}:item:${t}`, B = (e) => e.getById(oe(e)), k = (e) => e.getById(ae(e)), $ = (e, t) => t ? e.getById(ie(e, t)) : null, xe = (e, t) => t ? e.getById(H(e, t)) : null, U = (e) => e.getById(se(e)), V = (e, t) => t ? e.getById(M(e, t)) : null, Fe = (e) => K(e.getDoc(), `[data-scope=navigation-menu][data-part=content][data-uid='${e.id}']`), J = (e, t) => ne(V(e, t)), le = (e) => K(U(e), `[data-part=trigger][data-uid='${e.id}']`), ue = (e, t) => {
  const r = V(e, t);
  return K(r, `[data-part=link][data-ownedby="${M(e, t)}"]`);
}, Q = (e) => {
  const t = `[data-part=trigger][data-uid='${e.id}']:not([data-disabled])`;
  return K(U(e), `${t}, [data-part=item] > [data-part=link]`);
};
function _(e, t) {
  if (!e.length) return;
  let r = 0;
  const n = re(e[0]), i = new n.ResizeObserver(() => {
    cancelAnimationFrame(r), r = requestAnimationFrame(t);
  });
  return e.forEach((a) => {
    a && i.observe(a);
  }), () => {
    cancelAnimationFrame(r), e.forEach((a) => {
      a && i.unobserve(a);
    });
  };
}
function Be(e, t, r) {
  const n = le(e), i = n[0].dir;
  let a = n.map((u) => u.getAttribute("data-value"));
  i === "rtl" && a.reverse();
  const f = a.indexOf(t), v = a.indexOf(r);
  Fe(e).forEach((u) => {
    const c = u.dataset.value, m = t === c, T = v === a.indexOf(c);
    if (!m && !T) {
      delete u.dataset.motion;
      return;
    }
    const C = (() => {
      if (f !== v) {
        if (m && v !== -1) return f > v ? "from-end" : "from-start";
        if (T && f !== -1) return f > v ? "to-start" : "to-end";
      }
      return null;
    })();
    C ? u.dataset.motion = C : delete u.dataset.motion;
  });
}
function de(e, t) {
  const r = e.getActiveElement();
  return t.some((n) => n === r ? !0 : (n.focus(), e.getActiveElement() !== r));
}
function $e(e) {
  return e.forEach((t) => {
    t.dataset.tabindex = t.getAttribute("tabindex") || "", t.setAttribute("tabindex", "-1");
  }), () => {
    e.forEach((t) => {
      const r = t.dataset.tabindex;
      t.setAttribute("tabindex", r);
    });
  };
}
function Ke(e, t) {
  const { context: r, send: n, prop: i, scope: a } = e, f = i("translations"), v = r.get("triggerRect"), g = r.get("viewportSize"), u = r.get("viewportPosition"), c = r.get("value"), m = r.get("previousValue"), T = !!c, C = r.get("isViewportRendered"), R = c && !m;
  function y(o) {
    const l = c === o.value, s = !c && m === o.value;
    return {
      itemId: Me(a, o.value),
      triggerId: ie(a, o.value),
      triggerProxyId: H(a, o.value),
      contentId: M(a, o.value),
      selected: l,
      wasSelected: s,
      open: l || s,
      disabled: !!o.disabled
    };
  }
  return {
    open: T,
    value: c,
    orientation: i("orientation"),
    isViewportRendered: C,
    getViewportNode() {
      return k(a);
    },
    setValue(o) {
      n({ type: "VALUE.SET", value: o });
    },
    reposition() {
      n({ type: "VIEWPORT.POSITION" });
    },
    getRootProps() {
      return t.element({
        ...h.root.attrs,
        id: oe(a),
        "aria-label": f?.rootLabel,
        "data-orientation": i("orientation"),
        dir: i("dir"),
        style: {
          "--trigger-width": E(v?.width),
          "--trigger-height": E(v?.height),
          "--trigger-x": E(v?.x),
          "--trigger-y": E(v?.y),
          "--viewport-width": E(g?.width),
          "--viewport-height": E(g?.height),
          "--viewport-x": E(u?.x),
          "--viewport-y": E(u?.y)
        }
      });
    },
    getListProps() {
      return t.element({
        ...h.list.attrs,
        id: se(a),
        dir: i("dir"),
        "data-orientation": i("orientation"),
        style: { position: "relative" }
      });
    },
    getItemProps(o) {
      const l = y(o);
      return t.element({
        ...h.item.attrs,
        id: l.itemId,
        dir: i("dir"),
        "data-value": o.value,
        "data-state": l.open ? "open" : "closed",
        "data-orientation": i("orientation"),
        "data-disabled": G(l.disabled),
        onKeyDown(s) {
          switch (s.key) {
            case "ArrowDown":
            case "ArrowUp":
            case "ArrowLeft":
            case "ArrowRight":
            case "Home":
            case "End": {
              n({ type: "ITEM.NAVIGATE", value: o.value, key: s.key }), s.preventDefault(), s.stopPropagation();
              break;
            }
          }
        }
      });
    },
    getIndicatorProps() {
      return t.element({
        ...h.indicator.attrs,
        "aria-hidden": !0,
        dir: i("dir"),
        hidden: !T,
        "data-state": T ? "open" : "closed",
        "data-orientation": i("orientation"),
        style: {
          position: "absolute",
          transition: R ? "none" : void 0
        }
      });
    },
    getArrowProps() {
      return t.element({
        ...h.arrow.attrs,
        "aria-hidden": !0,
        dir: i("dir"),
        "data-orientation": i("orientation")
      });
    },
    getTriggerProps(o) {
      const l = y(o);
      return t.button({
        ...h.trigger.attrs,
        id: l.triggerId,
        "data-uid": i("id"),
        "data-trigger-proxy-id": H(a, o.value),
        dir: i("dir"),
        disabled: l.disabled,
        "data-value": o.value,
        "data-state": l.selected ? "open" : "closed",
        "data-disabled": G(l.disabled),
        "aria-controls": l.contentId,
        "aria-expanded": l.selected,
        onPointerEnter(s) {
          i("disableHoverTrigger") || s.pointerType === "mouse" && (l.disabled || n({ type: "TRIGGER.POINTERENTER", value: o.value }));
        },
        onPointerLeave(s) {
          i("disableHoverTrigger") || s.pointerType === "mouse" && (l.disabled || n({ type: "TRIGGER.POINTERLEAVE", value: o.value }));
        },
        onClick() {
          i("disableClickTrigger") || n({ type: "TRIGGER.CLICK", value: o.value });
        },
        onKeyDown(s) {
          const d = {
            horizontal: "ArrowDown",
            vertical: i("dir") === "rtl" ? "ArrowLeft" : "ArrowRight"
          }[i("orientation")];
          if (T && s.key === d) {
            n({ type: "CONTENT.FOCUS", side: "start" }), s.preventDefault(), s.stopPropagation();
            return;
          }
          const O = Q(a), w = s.currentTarget, P = F(O, w, {
            key: s.key,
            orientation: i("orientation"),
            dir: i("dir"),
            loop: !1
          });
          P && (P.focus(), s.preventDefault(), s.stopPropagation());
        }
      });
    },
    getTriggerProxyProps(o) {
      const l = y(o);
      return t.element({
        "aria-hidden": !0,
        tabIndex: 0,
        "data-trigger-proxy": "",
        id: l.triggerProxyId,
        "data-trigger-id": l.triggerId,
        hidden: !l.selected,
        style: Se,
        onFocus(s) {
          const p = V(a, o.value);
          if (!p) return;
          const d = s.relatedTarget, O = d === $(a, o.value), w = x(p, d);
          (O || !w) && n({ type: "CONTENT.FOCUS", side: O ? "start" : "end" });
        }
      });
    },
    getViewportProxyProps(o) {
      return !y(o).selected || !C ? { hidden: !0 } : t.element({
        "aria-owns": M(a, o.value)
      });
    },
    getLinkProps(o) {
      const { closeOnClick: l = !0 } = o;
      return t.element({
        ...h.link.attrs,
        dir: i("dir"),
        "data-value": o.value,
        "data-current": G(o.current),
        "aria-current": o.current ? "page" : void 0,
        "data-ownedby": M(a, o.value),
        onClick(s) {
          const p = s.currentTarget, d = re(p), O = o.onSelect;
          p.addEventListener("link.select", O, { once: !0 });
          const w = new d.CustomEvent("link.select", {
            bubbles: !0,
            cancelable: !0,
            detail: { originalEvent: s }
          });
          p.dispatchEvent(w), l && !w.defaultPrevented && !s.metaKey && n({ type: "CLOSE" });
        },
        onKeyDown(s) {
          const p = s.currentTarget, O = p.closest('[data-scope="navigation-menu"][data-part="content"]') ? ue(a, o.value) : Q(a), w = F(O, p, {
            key: s.key,
            orientation: i("orientation"),
            dir: i("dir"),
            loop: !1
          });
          w && (w.focus(), s.preventDefault(), s.stopPropagation());
        }
      });
    },
    getContentProps(o) {
      const l = y(o), s = r.get("value") || r.get("previousValue"), p = C ? s === o.value : l.selected;
      return t.element({
        ...h.content.attrs,
        id: l.contentId,
        dir: i("dir"),
        hidden: !p,
        "aria-labelledby": l.triggerId,
        "data-uid": i("id"),
        "data-state": p ? "open" : "closed",
        "data-orientation": i("orientation"),
        "data-value": o.value,
        onPointerEnter(d) {
          d.pointerType === "mouse" && n({ type: "CONTENT.POINTERENTER", value: o.value });
        },
        onPointerLeave(d) {
          d.pointerType === "mouse" && n({ type: "CONTENT.POINTERLEAVE", value: o.value });
        },
        onKeyDown(d) {
          if (d.defaultPrevented || d.currentTarget.closest("[data-scope=navigation-menu][data-part=root]") !== B(a))
            return;
          const O = d.altKey || d.ctrlKey || d.metaKey, w = d.key === "Tab" && !O, P = ne(d.currentTarget);
          if (w) {
            const ge = a.getActiveElement(), j = P.findIndex((pe) => pe === ge), ve = d.shiftKey ? P.slice(0, j).reverse() : P.slice(j + 1, P.length);
            if (de(a, ve))
              d.preventDefault();
            else {
              xe(a, o.value)?.focus();
              return;
            }
          }
          if (!we(d)) return;
          const q = F(P, a.getActiveElement(), {
            key: d.key,
            dir: i("dir"),
            loop: !1
          });
          q && (q.focus(), d.preventDefault(), d.stopPropagation());
        }
      });
    },
    getViewportPositionerProps(o = {}) {
      const { align: l = "center" } = o;
      return t.element({
        ...h.viewportPositioner.attrs,
        dir: i("dir"),
        "data-orientation": i("orientation"),
        "data-align": l
      });
    },
    getViewportProps(o = {}) {
      const { align: l = "center" } = o, s = !!c;
      return t.element({
        ...h.viewport.attrs,
        id: ae(a),
        dir: i("dir"),
        hidden: !s,
        "data-state": s ? "open" : "closed",
        "data-orientation": i("orientation"),
        "data-align": l,
        style: {
          transition: R ? "none" : void 0,
          pointerEvents: s ? void 0 : "none",
          "--viewport-width": E(g?.width),
          "--viewport-height": E(g?.height),
          "--viewport-x": E(u?.x),
          "--viewport-y": E(u?.y)
        },
        onPointerEnter() {
          n({ type: "CONTENT.POINTERENTER" });
        },
        onPointerLeave(p) {
          i("disablePointerLeaveClose") || p.pointerType === "mouse" && n({ type: "CONTENT.POINTERLEAVE" });
        }
      });
    },
    getItemState: y,
    getItemIndicatorProps(o) {
      const l = y(o);
      return t.element({
        ...h.itemIndicator.attrs,
        "aria-hidden": !0,
        dir: i("dir"),
        hidden: !l.selected,
        "data-state": l.selected ? "open" : "closed",
        "data-orientation": i("orientation"),
        "data-value": o.value
      });
    }
  };
}
function We(e, t, r) {
  ce(e);
  const n = window.setTimeout(() => {
    t.set("value", "");
  }, r("closeDelay"));
  e.set("closeTimeoutId", n);
}
function ce(e) {
  const t = e.get("closeTimeoutId");
  t && (clearTimeout(t), e.set("closeTimeoutId", null));
}
function Ge(e, t, r) {
  const n = e.get("openTimeoutIds");
  e.set("openTimeoutIds", {
    ...n,
    [t]: r
  });
}
function _e(e, t) {
  const r = e.get("openTimeoutIds"), n = r[t];
  if (n) {
    clearTimeout(n);
    const { [t]: i, ...a } = r;
    e.set("openTimeoutIds", a);
  }
}
function ze(e) {
  const t = e.get("openTimeoutIds");
  Object.values(t).forEach((r) => {
    r && clearTimeout(r);
  }), e.set("openTimeoutIds", {});
}
var { createMachine: He } = he(), Ue = He({
  props({ props: e }) {
    return be(e, ["id"]), {
      dir: "ltr",
      openDelay: 200,
      closeDelay: 300,
      orientation: "horizontal",
      defaultValue: "",
      ...e
    };
  },
  context({ prop: e, bindable: t }) {
    return {
      // value tracking
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        sync: !0,
        onChange(r) {
          e("onValueChange")?.({ value: r });
        }
      })),
      previousValue: t(() => ({
        defaultValue: "",
        sync: !0
      })),
      // viewport
      viewportSize: t(() => ({
        defaultValue: null,
        sync: !0
      })),
      isViewportRendered: t(() => ({
        defaultValue: !1
      })),
      viewportPosition: t(() => ({
        defaultValue: null
      })),
      // nodes
      contentNode: t(() => ({
        defaultValue: null
      })),
      triggerRect: t(() => ({
        defaultValue: null,
        sync: !0
      })),
      triggerNode: t(() => ({
        defaultValue: null
      }))
    };
  },
  computed: {
    open: ({ context: e }) => e.get("value") != null
  },
  watch({ track: e, action: t, context: r }) {
    e([() => r.get("value")], () => {
      t(["restoreTabOrder", "setTriggerNode", "syncContentNode", "syncMotionAttribute"]);
    });
  },
  refs() {
    return {
      restoreContentTabOrder: void 0,
      contentResizeObserverCleanup: void 0,
      contentDismissableCleanup: void 0,
      contentExitCompleteCleanup: void 0,
      triggerResizeObserverCleanup: void 0,
      closeTimeoutId: null,
      openTimeoutIds: {}
    };
  },
  entry: ["checkViewportNode"],
  exit: ["cleanupObservers"],
  effects: ["trackDocumentResize"],
  initialState() {
    return "idle";
  },
  on: {
    "VALUE.SET": {
      actions: ["setValue"]
    },
    "VIEWPORT.POSITION": {
      actions: ["setViewportPosition"]
    },
    "TRIGGER.POINTERENTER": {
      actions: ["clearCloseTimeout", "setValueWithDelay"]
    },
    "TRIGGER.POINTERLEAVE": [
      {
        actions: ["setCloseTimeout", "resetValueWithDelay"]
      }
    ],
    "TRIGGER.CLICK": [
      {
        guard: "isItemOpen",
        actions: ["deselectValue"]
      },
      {
        actions: ["selectValue"]
      }
    ],
    "CONTENT.FOCUS": {
      actions: ["restoreTabOrder", "focusFirstTabbableEl"]
    },
    "CONTENT.BLUR": {
      actions: ["removeFromTabOrder"]
    },
    "CONTENT.POINTERENTER": {
      actions: ["clearCloseTimeout"]
    },
    "CONTENT.POINTERLEAVE": {
      actions: ["setCloseTimeout"]
    },
    "ITEM.NAVIGATE": {
      actions: ["focusNextLink"]
    },
    "ITEM.CLOSE": {
      actions: ["focusTrigger", "deselectValue"]
    },
    CLOSE: {
      actions: ["clearAllOpenTimeouts", "deselectValue", "focusTriggerIfNeeded", "removeFromTabOrder"]
    }
  },
  states: {
    idle: {}
  },
  implementations: {
    guards: {
      isItemOpen: ({ context: e, event: t }) => e.get("value") === t.value
    },
    effects: {
      trackDocumentResize({ scope: e, send: t }) {
        const r = e.getDoc();
        return _([r.body, B(e)], () => {
          t({ type: "VIEWPORT.POSITION" });
        });
      }
    },
    actions: {
      setValue({ context: e, event: t }) {
        e.set("value", t.value);
      },
      clearCloseTimeout({ refs: e }) {
        ce(e);
      },
      clearAllOpenTimeouts({ refs: e }) {
        ze(e);
      },
      setCloseTimeout({ refs: e, context: t, prop: r }) {
        We(e, t, r);
      },
      resetValueWithDelay({ event: e, refs: t }) {
        _e(t, e.value);
      },
      setValueWithDelay({ event: e, prop: t, context: r, refs: n }) {
        const i = r.get("value") !== "", a = window.setTimeout(
          () => {
            setTimeout(() => {
              r.set("previousValue", r.get("value")), r.set("value", e.value);
            });
          },
          i ? 0 : t("openDelay")
        );
        Ge(n, e.value, a);
      },
      selectValue: ({ context: e, event: t }) => {
        e.set("previousValue", e.get("value")), e.set("value", t.value);
      },
      deselectValue: ({ context: e }) => {
        e.set("value", ""), e.set("previousValue", "");
      },
      syncContentNode({ context: e, scope: t, refs: r, send: n }) {
        r.get("contentResizeObserverCleanup")?.(), r.get("contentDismissableCleanup")?.(), r.get("contentExitCompleteCleanup")?.();
        const i = e.get("previousValue");
        if (i) {
          const g = V(t, i), u = k(t);
          if (g) {
            const c = () => e.set("previousValue", "");
            r.set(
              "contentExitCompleteCleanup",
              Ie(
                X(g, "exitcomplete", c),
                X(u, "exitcomplete", c)
              )
            );
          }
        }
        const a = V(t, e.get("value"));
        if (!a) return;
        if (e.set("contentNode", a), e.get("isViewportRendered")) {
          const g = _([a], () => {
            const u = V(t, e.get("value"));
            u && (e.set("viewportSize", { width: u.offsetWidth, height: u.offsetHeight }), n({ type: "VIEWPORT.POSITION" }));
          });
          r.set("contentResizeObserverCleanup", g);
        }
        const v = Ne(() => k(t) || V(t, e.get("value")), {
          defer: !0,
          onFocusOutside(g) {
            const u = g.detail.target;
            (u.matches("[data-scope=navigation-menu][data-part=trigger]") || u.matches("[data-trigger-proxy]")) && g.preventDefault(), g.defaultPrevented || (n({ type: "CONTENT.BLUR" }), x(B(t), u) && g.preventDefault());
          },
          onPointerDownOutside(g) {
            const u = g.detail.target;
            if (!g.defaultPrevented) {
              const c = le(t).some((T) => T.contains(u)), m = x(k(t), u);
              (c || m) && g.preventDefault();
            }
          },
          onDismiss() {
            n({ type: "CLOSE", value: e.get("value") });
          }
        });
        r.set("contentDismissableCleanup", v);
      },
      setTriggerNode({ context: e, scope: t, refs: r }) {
        r.get("triggerResizeObserverCleanup")?.();
        const n = $(t, e.get("value"));
        if (!n) return;
        e.set("triggerNode", n);
        const i = () => {
          const v = { x: n.offsetLeft, y: n.offsetTop, width: n.offsetWidth, height: n.offsetHeight };
          e.set("triggerRect", v);
        }, a = U(t), f = _([n, a], i);
        r.set("triggerResizeObserverCleanup", f);
      },
      syncMotionAttribute({ context: e, scope: t }) {
        e.get("isViewportRendered") && Be(t, e.get("value"), e.get("previousValue"));
      },
      focusFirstTabbableEl({ event: e, scope: t, context: r }) {
        Oe(() => {
          const n = e.value || r.get("value"), i = J(t, n), a = e.side === "start" ? i : i.reverse();
          a.length && de(t, a);
        });
      },
      focusNextLink({ event: e, scope: t }) {
        const r = t.getActiveElement(), n = ue(t, e.value);
        if (r == null || !n.includes(r)) return;
        F(n, r, { key: e.key, loop: !1 })?.focus();
      },
      focusTrigger({ scope: e, event: t, context: r }) {
        const n = t.value ?? r.get("value");
        $(e, n)?.focus();
      },
      focusTriggerIfNeeded({ event: e, scope: t }) {
        const r = e.value, n = V(t, r);
        x(n, t.getActiveElement()) && $(t, r)?.focus();
      },
      removeFromTabOrder({ event: e, scope: t, refs: r, context: n }) {
        const i = e.value ?? n.get("value"), a = J(t, i);
        a.length && r.set("restoreContentTabOrder", $e(a));
      },
      restoreTabOrder({ refs: e }) {
        e.get("restoreContentTabOrder")?.();
      },
      cleanupObservers({ refs: e }) {
        e.get("contentResizeObserverCleanup")?.(), e.get("contentDismissableCleanup")?.(), e.get("triggerResizeObserverCleanup")?.(), e.get("restoreContentTabOrder")?.(), e.get("contentExitCompleteCleanup")?.();
      },
      checkViewportNode({ context: e, scope: t }) {
        e.set("isViewportRendered", !!k(t));
      },
      setViewportPosition({ context: e, scope: t }) {
        const r = e.get("triggerNode"), n = e.get("contentNode"), i = B(t), a = t.getDoc(), v = k(t)?.dataset.align || "center";
        if (n && r && i) {
          const g = a.documentElement.offsetWidth, u = a.documentElement.offsetHeight, c = i.getBoundingClientRect(), m = r.getBoundingClientRect(), { offsetWidth: T, offsetHeight: C } = n, R = m.left - c.left, y = m.top - c.top;
          let o = null, l = null;
          switch (v) {
            case "start":
              o = R, l = y;
              break;
            case "end":
              o = R - T + m.width, l = y - C + m.height;
              break;
            default:
              o = R - T / 2 + m.width / 2, l = y - C / 2 + m.height / 2;
          }
          const s = 10;
          o + c.left < s && (o = s - c.left);
          const p = o + c.left + T;
          p > g - s && (o -= p - g + s, o < s - c.left && (o = s - c.left)), l + c.top < s && (l = s - c.top);
          const d = l + c.top + C;
          d > u - s && (l -= d - u + s, l < s - c.top && (l = s - c.top)), o = Math.round(o), l = Math.round(l), e.set("viewportPosition", { x: o, y: l });
        }
      }
    }
  }
});
const A = fe.navigation_menu, W = { value: { type: String, required: !0 } }, S = me("NavigationMenu"), qe = L("NavigationMenu", "nav", {
  recipe: A.root,
  props: { id: String, orientation: { type: String, default: "horizontal" } },
  emits: { change: (e) => !0 },
  setup(e, { emit: t }) {
    const { api: r } = Ce(Ue, Ke, () => ({
      id: e.id,
      orientation: e.orientation,
      onValueChange: ({ value: n }) => t("change", n)
    }));
    return S.provide({ api: r }), () => ({ attrs: r.value.getRootProps() });
  }
}), je = L("NavigationMenuList", "ul", {
  recipe: A.list,
  setup() {
    const { api: e } = S.use();
    return () => ({ attrs: e.value.getListProps() });
  }
}), Y = L("NavigationMenuItem", "li", {
  recipe: A.item,
  props: W,
  setup(e) {
    const { api: t } = S.use();
    return () => ({ attrs: t.value.getItemProps(e) });
  }
}), ee = L("NavigationMenuTrigger", "button", {
  recipe: A.trigger,
  props: W,
  defaults: { type: "button" },
  setup(e) {
    const { api: t } = S.use();
    return () => ({ attrs: t.value.getTriggerProps(e) });
  }
}), te = L("NavigationMenuContent", "div", {
  recipe: A.content,
  props: W,
  setup(e) {
    const { api: t } = S.use(), r = Te(() => !0), n = Z(), i = Z({ top: "0px", left: "0px" }), a = () => t.value.value === e.value, f = () => {
      const v = document.getElementById(t.value.getTriggerProps(e).id);
      if (!a() || !v || !n.value) return;
      const g = v.getBoundingClientRect(), u = window.innerWidth - n.value.offsetWidth - 8;
      i.value = { top: `${g.bottom + 6}px`, left: `${Math.max(8, Math.min(g.left, u))}px` };
    };
    return Pe(a, f, { flush: "post" }), Ve(() => {
      window.addEventListener("scroll", f, !0), window.addEventListener("resize", f);
    }), Re(() => {
      window.removeEventListener("scroll", f, !0), window.removeEventListener("resize", f);
    }), () => ({
      attrs: { ...t.value.getContentProps(e), ...Ee(a()), ref: n, style: { position: "fixed", ...i.value } },
      wrap: (v) => r(v)
    });
  }
}), z = L("NavigationMenuLink", "a", {
  recipe: A.link,
  props: W,
  defaults: { href: "#" },
  setup(e) {
    const { api: t } = S.use();
    return () => ({ attrs: t.value.getLinkProps(e) });
  }
}), lt = /* @__PURE__ */ ke({
  __name: "basic",
  setup(e) {
    return (t, r) => (Ae(), Le(b(qe), { "aria-label": "Main" }, {
      default: I(() => [
        N(b(je), null, {
          default: I(() => [
            N(b(Y), { value: "products" }, {
              default: I(() => [
                N(b(ee), { value: "products" }, {
                  default: I(() => [...r[0] || (r[0] = [
                    D("Products", -1)
                  ])]),
                  _: 1
                }),
                N(b(te), { value: "products" }, {
                  default: I(() => [
                    N(b(z), {
                      value: "products",
                      href: "#"
                    }, {
                      default: I(() => [...r[1] || (r[1] = [
                        D("Editor", -1)
                      ])]),
                      _: 1
                    }),
                    N(b(z), {
                      value: "products",
                      href: "#"
                    }, {
                      default: I(() => [...r[2] || (r[2] = [
                        D("Calendar", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            N(b(Y), { value: "company" }, {
              default: I(() => [
                N(b(ee), { value: "company" }, {
                  default: I(() => [...r[3] || (r[3] = [
                    D("Company", -1)
                  ])]),
                  _: 1
                }),
                N(b(te), { value: "company" }, {
                  default: I(() => [
                    N(b(z), {
                      value: "company",
                      href: "#"
                    }, {
                      default: I(() => [...r[4] || (r[4] = [
                        D("About us", -1)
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
    }));
  }
});
export {
  lt as default
};
