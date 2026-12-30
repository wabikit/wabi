import { p as k, r as V } from "./part-cHHYRMjU.js";
import { c as q } from "./context-Dl3U5bEZ.js";
import { p as Y } from "./overlay-CFxu53wq.js";
import { h as G, ad as N, c as j, U as J, d as R, f as Z, x as ve, a as ke, i as Oe, v as we, m as De, J as Re, E as Q, y as W, z as X, o as z } from "./zag-BZ5afQ41.js";
import { t as Se, p as Le, a as Fe } from "./index-DIh872hC.js";
import { g as ee, a as te, b as I } from "./get-styles-3nw5wG6h.js";
import { q as re } from "./query-Z7RvwDG0.js";
import { r as A } from "./raf-BdJpLtVt.js";
import { g as ge } from "./initial-focus-BllnP5Hw.js";
import { d as Ne, e as $e } from "./tabbable-Cb5pn3d0.js";
import { t as Ee } from "./dismissable-layer-DX016SLQ.js";
import { i as Ge, t as Ae } from "./index-BHJTcC4l.js";
import { c as _e } from "./index-BbxTdyDn.js";
import { l as ne } from "./mount-DUhP2Rd4.js";
function Be(e, t = {}) {
  const { triggerElement: r, onFocus: n, onFocusEnter: o, getShadowRoot: i } = t, a = e?.ownerDocument || document, l = a.body;
  function d(g) {
    if (g.key !== "Tab") return;
    let s = null;
    const [f, c] = Ne(e, { includeContainer: !0, getShadowRoot: i }), u = $e(l, { current: r, getShadowRoot: i }), y = !f && !c;
    g.shiftKey && N(u) ? (o?.(), s = c) : g.shiftKey && (N(f) || y) ? s = r : !g.shiftKey && N(r) ? (o?.(), s = f) : !g.shiftKey && (N(c) || y) && (s = u), s && (g.preventDefault(), typeof n == "function" ? n(s) : s.focus());
  }
  return G(a, "keydown", d, !0);
}
function Me(e, t) {
  const { defer: r, triggerElement: n, ...o } = t, i = r ? A : (l) => l(), a = [];
  return a.push(
    i(() => {
      const l = typeof e == "function" ? e() : e, d = typeof n == "function" ? n() : n;
      a.push(Be(l, { triggerElement: d, ...o }));
    })
  ), () => {
    a.forEach((l) => l?.());
  };
}
function Ue(e, t = Object.is) {
  let r = { ...e };
  const n = /* @__PURE__ */ new Set(), o = (s) => (n.add(s), () => n.delete(s)), i = () => {
    n.forEach((s) => s());
  };
  return {
    subscribe: o,
    get: (s) => r[s],
    set: (s, f) => {
      t(r[s], f) || (r[s] = f, i());
    },
    update: (s) => {
      let f = !1;
      for (const c in s) {
        const u = s[c];
        u !== void 0 && !t(r[c], u) && (r[c] = u, f = !0);
      }
      f && i();
    },
    snapshot: () => ({ ...r })
  };
}
var xe = j("hoverCard").parts("arrow", "arrowTip", "trigger", "positioner", "content"), S = xe.build(), oe = (e, t) => {
  const r = e.ids?.trigger;
  return r != null ? J(r) ? r(t) : r : t ? `hover-card:${e.id}:trigger:${t}` : `hover-card:${e.id}:trigger`;
}, Te = (e) => e.ids?.content ?? `hover-card:${e.id}:content`, me = (e) => e.ids?.positioner ?? `hover-card:${e.id}:popper`, Ke = (e) => e.ids?.arrow ?? `hover-card:${e.id}:arrow`, Pe = (e) => e.getById(oe(e)), He = (e) => e.getById(Te(e)), ce = (e) => e.getById(me(e)), ye = (e) => re(
  e.getRootNode(),
  `[data-scope="hover-card"][data-part="trigger"][data-ownedby="${e.id}"]`
), B = (e, t) => t == null ? Pe(e) ?? ye(e)[0] : e.getById(oe(e, t));
function qe(e, t) {
  const { state: r, send: n, prop: o, context: i, scope: a } = e, l = r.hasTag("open"), d = i.get("triggerValue"), g = i.get("currentPlacement"), s = g ? ee(g) : void 0, f = te({
    ...o("positioning"),
    placement: g
  });
  return {
    open: l,
    setOpen(c) {
      r.hasTag("open") !== c && (o("disabled") || n({ type: c ? "OPEN" : "CLOSE" }));
    },
    triggerValue: d,
    setTriggerValue(c) {
      n({ type: "TRIGGER_VALUE.SET", value: c });
    },
    reposition(c = {}) {
      n({ type: "POSITIONING.SET", options: c });
    },
    getArrowProps() {
      return t.element({
        id: Ke(a),
        ...S.arrow.attrs,
        dir: o("dir"),
        style: f.arrow
      });
    },
    getArrowTipProps() {
      return t.element({
        ...S.arrowTip.attrs,
        dir: o("dir"),
        style: f.arrowTip
      });
    },
    getTriggerProps(c = {}) {
      const { value: u } = c, y = u == null ? !1 : d === u;
      return t.element({
        ...S.trigger.attrs,
        dir: o("dir"),
        "data-placement": g,
        "data-side": s,
        id: oe(a, u),
        "data-ownedby": a.id,
        "data-value": u,
        "data-current": R(y),
        "data-state": l ? "open" : "closed",
        onPointerEnter(O) {
          if (O.pointerType === "touch" || o("disabled")) return;
          const E = l && u != null && !y;
          n({
            type: E ? "TRIGGER_VALUE.SET" : "POINTER_ENTER",
            src: "trigger",
            value: u
          });
        },
        onPointerLeave(O) {
          O.pointerType !== "touch" && (o("disabled") || n({ type: "POINTER_LEAVE", src: "trigger" }));
        },
        onFocus() {
          if (o("disabled")) return;
          const O = l && u != null && !y;
          n({
            type: O ? "TRIGGER_VALUE.SET" : "TRIGGER_FOCUS",
            value: u
          });
        },
        onBlur() {
          o("disabled") || n({ type: "TRIGGER_BLUR" });
        }
      });
    },
    getPositionerProps() {
      return t.element({
        id: me(a),
        ...S.positioner.attrs,
        dir: o("dir"),
        style: f.floating
      });
    },
    getContentProps() {
      return t.element({
        ...S.content.attrs,
        dir: o("dir"),
        id: Te(a),
        hidden: !l,
        tabIndex: -1,
        "data-state": l ? "open" : "closed",
        "data-placement": g,
        "data-side": s,
        onPointerEnter(c) {
          c.pointerType !== "touch" && (o("disabled") || n({ type: "POINTER_ENTER", src: "content" }));
        },
        onPointerLeave(c) {
          c.pointerType !== "touch" && (o("disabled") || n({ type: "POINTER_LEAVE", src: "content" }));
        }
      });
    }
  };
}
var { not: $, and: de } = ve(), Ye = Z({
  props({ props: e }) {
    return {
      disabled: !1,
      openDelay: 600,
      closeDelay: 300,
      ...e,
      positioning: {
        placement: "bottom",
        ...e.positioning
      }
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open" : "closed";
  },
  context({ prop: e, bindable: t, scope: r }) {
    return {
      open: t(() => ({
        defaultValue: e("defaultOpen"),
        value: e("open")
      })),
      currentPlacement: t(() => ({
        defaultValue: void 0
      })),
      isPointer: t(() => ({
        defaultValue: !1
      })),
      triggerValue: t(() => ({
        defaultValue: e("defaultTriggerValue") ?? null,
        value: e("triggerValue"),
        onChange(n) {
          const o = e("onTriggerValueChange");
          if (!o) return;
          const i = B(r, n);
          o({ value: n, triggerElement: i });
        }
      }))
    };
  },
  watch({ track: e, context: t, action: r, prop: n, send: o }) {
    e([() => n("disabled")], () => {
      n("disabled") && o({ type: "CLOSE", src: "disabled.change" });
    }), e([() => t.get("open")], () => {
      r(["toggleVisibility"]);
    });
  },
  on: {
    "TRIGGER_VALUE.SET": {
      actions: ["setTriggerValue", "reposition"]
    }
  },
  states: {
    closed: {
      tags: ["closed"],
      entry: ["clearIsPointer"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open"
        },
        POINTER_ENTER: {
          target: "opening",
          actions: ["setIsPointer", "setTriggerValue"]
        },
        TRIGGER_FOCUS: {
          target: "opening",
          actions: ["setTriggerValue"]
        },
        OPEN: {
          target: "opening",
          actions: ["setTriggerValue"]
        }
      }
    },
    opening: {
      tags: ["closed"],
      effects: ["waitForOpenDelay"],
      on: {
        OPEN_DELAY: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen"]
          }
        ],
        "CONTROLLED.OPEN": {
          target: "open"
        },
        "CONTROLLED.CLOSE": {
          target: "closed"
        },
        POINTER_LEAVE: [
          {
            guard: "isOpenControlled",
            // We trigger toggleVisibility manually since the `ctx.open` has not changed yet (at this point)
            actions: ["invokeOnClose", "toggleVisibility"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        TRIGGER_BLUR: [
          {
            guard: de("isOpenControlled", $("isPointer")),
            // We trigger toggleVisibility manually since the `ctx.open` has not changed yet (at this point)
            actions: ["invokeOnClose", "toggleVisibility"]
          },
          {
            guard: $("isPointer"),
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        CLOSE: [
          {
            guard: "isOpenControlled",
            // We trigger toggleVisibility manually since the `ctx.open` has not changed yet (at this point)
            actions: ["invokeOnClose", "toggleVisibility"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "TRIGGER_VALUE.SET": {
          // Stay in opening state but update trigger value (will reposition when opened)
          actions: ["setTriggerValue"]
        }
      }
    },
    open: {
      tags: ["open"],
      effects: ["trackDismissableElement", "trackPositioning"],
      on: {
        "CONTROLLED.CLOSE": {
          target: "closed"
        },
        POINTER_ENTER: {
          actions: ["setIsPointer"]
        },
        POINTER_LEAVE: {
          target: "closing"
        },
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        TRIGGER_BLUR: [
          {
            guard: de("isOpenControlled", $("isPointer")),
            actions: ["invokeOnClose"]
          },
          {
            guard: $("isPointer"),
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "POSITIONING.SET": {
          actions: ["reposition"]
        }
      }
    },
    closing: {
      tags: ["open"],
      effects: ["trackPositioning", "waitForCloseDelay"],
      on: {
        CLOSE_DELAY: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "CONTROLLED.CLOSE": {
          target: "closed"
        },
        "CONTROLLED.OPEN": {
          target: "open"
        },
        POINTER_ENTER: {
          target: "open",
          // no need to invokeOnOpen here because it's still open (but about to close)
          actions: ["setIsPointer"]
        },
        TRIGGER_FOCUS: {
          target: "open",
          actions: ["setTriggerValue"]
        },
        "TRIGGER_VALUE.SET": {
          target: "open",
          actions: ["setTriggerValue", "reposition"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isPointer: ({ context: e }) => !!e.get("isPointer"),
      isOpenControlled: ({ prop: e }) => e("open") != null
    },
    effects: {
      waitForOpenDelay({ send: e, prop: t }) {
        const r = setTimeout(() => {
          e({ type: "OPEN_DELAY" });
        }, t("openDelay"));
        return () => clearTimeout(r);
      },
      waitForCloseDelay({ send: e, prop: t }) {
        const r = setTimeout(() => {
          e({ type: "CLOSE_DELAY" });
        }, t("closeDelay"));
        return () => clearTimeout(r);
      },
      trackPositioning({ context: e, prop: t, scope: r }) {
        return e.get("currentPlacement") || e.set("currentPlacement", t("positioning").placement), I(() => B(r, e.get("triggerValue")), () => ce(r), {
          ...t("positioning"),
          defer: !0,
          onComplete(i) {
            e.set("currentPlacement", i.placement);
          }
        });
      },
      trackDismissableElement({ send: e, scope: t, prop: r }) {
        return Ee(() => He(t), {
          type: "popover",
          defer: !0,
          exclude: [Pe(t), ...ye(t)].filter(Boolean),
          onDismiss() {
            e({ type: "CLOSE", src: "interact-outside" });
          },
          onInteractOutside: r("onInteractOutside"),
          onPointerDownOutside: r("onPointerDownOutside"),
          onFocusOutside(o) {
            o.preventDefault(), r("onFocusOutside")?.(o);
          }
        });
      }
    },
    actions: {
      invokeOnClose({ prop: e }) {
        e("onOpenChange")?.({ open: !1 });
      },
      invokeOnOpen({ prop: e }) {
        e("onOpenChange")?.({ open: !0 });
      },
      setIsPointer({ context: e }) {
        e.set("isPointer", !0);
      },
      clearIsPointer({ context: e }) {
        e.set("isPointer", !1);
      },
      reposition({ context: e, prop: t, scope: r, event: n }) {
        I(() => B(r, e.get("triggerValue")), () => ce(r), {
          ...t("positioning"),
          ...n.options,
          defer: !0,
          listeners: !1,
          onComplete(a) {
            e.set("currentPlacement", a.placement);
          }
        });
      },
      setTriggerValue({ context: e, event: t }) {
        t.value !== void 0 && e.set("triggerValue", t.value);
      },
      toggleVisibility({ prop: e, event: t, send: r }) {
        queueMicrotask(() => {
          r({ type: e("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE", previousEvent: t });
        });
      }
    }
  }
}), je = j("popover").parts(
  "arrow",
  "arrowTip",
  "anchor",
  "trigger",
  "indicator",
  "positioner",
  "content",
  "title",
  "description",
  "closeTrigger"
), C = je.build(), Ce = (e) => e.ids?.anchor ?? `popover:${e.id}:anchor`, ie = (e, t) => {
  const r = e.ids?.trigger;
  return r != null ? J(r) ? r(t) : r : t ? `popover:${e.id}:trigger:${t}` : `popover:${e.id}:trigger`;
}, U = (e) => e.ids?.content ?? `popover:${e.id}:content`, be = (e) => e.ids?.positioner ?? `popover:${e.id}:popper`, Je = (e) => e.ids?.arrow ?? `popover:${e.id}:arrow`, x = (e) => e.ids?.title ?? `popover:${e.id}:title`, K = (e) => e.ids?.description ?? `popover:${e.id}:desc`, Ze = (e) => e.ids?.closeTrigger ?? `popover:${e.id}:close`, ue = (e) => e.getById(Ce(e)), Ve = (e) => e.getById(ie(e)), H = (e) => re(e.getRootNode(), `[data-scope="popover"][data-part="trigger"][data-ownedby="${e.id}"]`), h = (e, t) => t == null ? Ve(e) ?? H(e)[0] : e.getById(ie(e, t)), D = (e) => e.getById(U(e)), pe = (e) => e.getById(be(e)), Qe = (e) => e.getById(x(e)), We = (e) => e.getById(K(e));
function Xe(e, t) {
  const { state: r, context: n, send: o, computed: i, prop: a, scope: l } = e, d = a("translations"), g = r.matches("open"), s = n.get("currentPlacement"), f = s ? ee(s) : void 0, c = i("currentPortalled"), u = n.get("renderedElements"), y = n.get("triggerValue"), O = te({
    ...a("positioning"),
    placement: s
  });
  return {
    portalled: c,
    open: g,
    setOpen(E) {
      r.matches("open") !== E && o({ type: E ? "OPEN" : "CLOSE" });
    },
    triggerValue: y,
    setTriggerValue(E) {
      o({ type: "TRIGGER_VALUE.SET", value: E });
    },
    reposition(E = {}) {
      o({ type: "POSITIONING.SET", options: E });
    },
    getArrowProps() {
      return t.element({
        id: Je(l),
        ...C.arrow.attrs,
        dir: a("dir"),
        style: O.arrow
      });
    },
    getArrowTipProps() {
      return t.element({
        ...C.arrowTip.attrs,
        dir: a("dir"),
        style: O.arrowTip
      });
    },
    getAnchorProps() {
      return t.element({
        ...C.anchor.attrs,
        dir: a("dir"),
        id: Ce(l)
      });
    },
    getTriggerProps(E = {}) {
      const { value: v } = E, p = v == null ? !1 : y === v;
      return t.button({
        ...C.trigger.attrs,
        dir: a("dir"),
        type: "button",
        "data-placement": s,
        "data-side": f,
        id: ie(l, v),
        "data-ownedby": l.id,
        "data-value": v,
        "data-current": R(p),
        "aria-haspopup": "dialog",
        "aria-expanded": v == null ? g : g && p,
        "data-state": g ? "open" : "closed",
        "aria-controls": U(l),
        onPointerDown(m) {
          Oe(m) && we() && m.currentTarget.focus();
        },
        onClick(m) {
          if (m.defaultPrevented) return;
          const b = g && v != null && !p;
          o({ type: b ? "TRIGGER_VALUE.SET" : "TOGGLE", value: v });
        },
        onBlur(m) {
          o({ type: "TRIGGER_BLUR", target: m.relatedTarget });
        }
      });
    },
    getIndicatorProps() {
      return t.element({
        ...C.indicator.attrs,
        dir: a("dir"),
        "data-state": g ? "open" : "closed"
      });
    },
    getPositionerProps() {
      return t.element({
        id: be(l),
        ...C.positioner.attrs,
        dir: a("dir"),
        style: O.floating
      });
    },
    getContentProps() {
      return t.element({
        ...C.content.attrs,
        dir: a("dir"),
        id: U(l),
        tabIndex: -1,
        role: "dialog",
        "aria-modal": ke(a("modal")),
        hidden: !g,
        "data-state": g ? "open" : "closed",
        "data-expanded": R(g),
        "aria-labelledby": u.title ? x(l) : void 0,
        "aria-describedby": u.description ? K(l) : void 0,
        "data-placement": s,
        "data-side": f
      });
    },
    getTitleProps() {
      return t.element({
        ...C.title.attrs,
        id: x(l),
        dir: a("dir")
      });
    },
    getDescriptionProps() {
      return t.element({
        ...C.description.attrs,
        id: K(l),
        dir: a("dir")
      });
    },
    getCloseTriggerProps() {
      return t.button({
        ...C.closeTrigger.attrs,
        dir: a("dir"),
        id: Ze(l),
        type: "button",
        "aria-label": d.closeTriggerLabel,
        onClick(E) {
          E.defaultPrevented || (E.stopPropagation(), o({ type: "CLOSE" }));
        }
      });
    }
  };
}
var ze = Z({
  props({ props: e }) {
    return {
      closeOnInteractOutside: !0,
      closeOnEscape: !0,
      autoFocus: !0,
      modal: !1,
      portalled: !0,
      restoreFocus: !0,
      ...e,
      translations: {
        closeTriggerLabel: "close",
        ...e.translations
      },
      positioning: {
        placement: "bottom",
        ...e.positioning
      }
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open" : "closed";
  },
  context({ bindable: e, prop: t, scope: r }) {
    return {
      currentPlacement: e(() => ({
        defaultValue: void 0
      })),
      renderedElements: e(() => ({
        defaultValue: { title: !0, description: !0 }
      })),
      triggerValue: e(() => ({
        defaultValue: t("defaultTriggerValue") ?? null,
        value: t("triggerValue"),
        onChange(n) {
          const o = t("onTriggerValueChange");
          if (!o) return;
          const i = h(r, n);
          o({ value: n, triggerElement: i });
        }
      }))
    };
  },
  computed: {
    currentPortalled: ({ prop: e }) => !!e("modal") || !!e("portalled")
  },
  watch({ track: e, prop: t, action: r }) {
    e([() => t("open")], () => {
      r(["toggleVisibility"]);
    });
  },
  entry: ["checkRenderedElements"],
  on: {
    "TRIGGER_VALUE.SET": {
      actions: ["setTriggerValue", "reposition"]
    }
  },
  states: {
    closed: {
      on: {
        "CONTROLLED.OPEN": {
          target: "open",
          actions: ["setInitialFocus"]
        },
        TOGGLE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue", "setInitialFocus"]
          }
        ],
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue", "setInitialFocus"]
          }
        ]
      }
    },
    open: {
      effects: [
        "trapFocus",
        "preventScroll",
        "hideContentBelow",
        "trackDismissableElement",
        "trackPositioning",
        "proxyTabFocus"
      ],
      on: {
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["setFinalFocus"]
        },
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose", "setFinalFocus"]
          }
        ],
        TOGGLE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "POSITIONING.SET": {
          actions: ["reposition"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isOpenControlled: ({ prop: e }) => e("open") != null
    },
    effects: {
      trackPositioning({ context: e, prop: t, scope: r }) {
        e.set("currentPlacement", t("positioning").placement);
        const n = ue(r);
        return I(() => n ?? h(r, e.get("triggerValue")), () => pe(r), {
          ...t("positioning"),
          defer: !0,
          onComplete(a) {
            e.set("currentPlacement", a.placement);
          }
        });
      },
      trackDismissableElement({ send: e, prop: t, scope: r }) {
        const n = () => D(r);
        let o = !0;
        return Ee(n, {
          type: "popover",
          pointerBlocking: t("modal"),
          exclude: [Ve(r), ...H(r)].filter(Boolean),
          defer: !0,
          onEscapeKeyDown(i) {
            t("onEscapeKeyDown")?.(i), !t("closeOnEscape") && i.preventDefault();
          },
          onInteractOutside(i) {
            t("onInteractOutside")?.(i), !i.defaultPrevented && (o = !(i.detail.focusable || i.detail.contextmenu), t("closeOnInteractOutside") || i.preventDefault());
          },
          onPointerDownOutside: t("onPointerDownOutside"),
          onFocusOutside: t("onFocusOutside"),
          persistentElements: t("persistentElements"),
          onRequestDismiss: t("onRequestDismiss"),
          onDismiss() {
            e({ type: "CLOSE", src: "interact-outside", restoreFocus: o });
          }
        });
      },
      proxyTabFocus({ prop: e, scope: t, context: r }) {
        return e("modal") || !e("portalled") ? void 0 : Me(() => D(t), {
          triggerElement: h(t, r.get("triggerValue")),
          defer: !0,
          getShadowRoot: !0,
          onFocus(o) {
            o.focus({ preventScroll: !0 });
          }
        });
      },
      hideContentBelow({ prop: e, scope: t, context: r }) {
        return e("modal") ? Fe(() => [D(t), h(t, r.get("triggerValue"))], { defer: !0 }) : void 0;
      },
      preventScroll({ prop: e, scope: t }) {
        if (e("modal"))
          return Le(t.getDoc());
      },
      trapFocus({ prop: e, scope: t, context: r }) {
        return e("modal") ? Se(() => D(t), {
          preventScroll: !0,
          returnFocusOnDeactivate: !!e("restoreFocus"),
          initialFocus: () => ge({
            root: D(t),
            getInitialEl: e("initialFocusEl"),
            enabled: e("autoFocus")
          }),
          setReturnFocus: (o) => {
            const i = e("finalFocusEl")?.();
            if (i) return i;
            const a = r.get("triggerValue");
            if (a) {
              const d = h(t, a);
              if (d) return d;
            }
            const l = H(t)[0];
            return l || o;
          },
          getShadowRoot: !0
        }) : void 0;
      }
    },
    actions: {
      reposition({ event: e, prop: t, scope: r, context: n }) {
        const o = ue(r);
        I(() => o ?? h(r, n.get("triggerValue")), () => pe(r), {
          ...t("positioning"),
          ...e.options,
          defer: !0,
          listeners: !1,
          onComplete(l) {
            n.set("currentPlacement", l.placement);
          }
        });
      },
      setTriggerValue({ context: e, event: t }) {
        t.value !== void 0 && e.set("triggerValue", t.value);
      },
      checkRenderedElements({ context: e, scope: t }) {
        A(() => {
          Object.assign(e.get("renderedElements"), {
            title: !!Qe(t),
            description: !!We(t)
          });
        });
      },
      setInitialFocus({ prop: e, scope: t }) {
        e("modal") || A(() => {
          ge({
            root: D(t),
            getInitialEl: e("initialFocusEl"),
            enabled: e("autoFocus")
          })?.focus({ preventScroll: !0 });
        });
      },
      setFinalFocus({ event: e, prop: t, scope: r, context: n }) {
        const o = e.restoreFocus ?? e.previousEvent?.restoreFocus;
        o != null && !o || t("restoreFocus") && A(() => {
          const i = t("finalFocusEl")?.();
          if (i) {
            i.focus({ preventScroll: !0 });
            return;
          }
          h(r, n.get("triggerValue"))?.focus({ preventScroll: !0 });
        });
      },
      invokeOnOpen({ prop: e, flush: t }) {
        t(() => {
          e("onOpenChange")?.({ open: !0 });
        });
      },
      invokeOnClose({ prop: e, flush: t }) {
        t(() => {
          e("onOpenChange")?.({ open: !1 });
        });
      },
      toggleVisibility({ event: e, send: t, prop: r }) {
        t({ type: r("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE", previousEvent: e });
      }
    }
  }
}), et = j("tooltip").parts("trigger", "arrow", "arrowTip", "positioner", "content"), L = et.build(), ae = (e, t) => {
  const r = e.ids?.trigger;
  return r != null ? J(r) ? r(t) : r : t ? `tooltip:${e.id}:trigger:${t}` : `tooltip:${e.id}:trigger`;
}, tt = (e) => e.ids?.content ?? `tooltip:${e.id}:content`, rt = (e) => e.ids?.arrow ?? `tooltip:${e.id}:arrow`, he = (e) => e.ids?.positioner ?? `tooltip:${e.id}:popper`, nt = (e) => e.getById(ae(e)), M = (e) => e.getById(he(e)), ot = (e) => re(e.getRootNode(), `[data-scope="tooltip"][data-part="trigger"][data-ownedby="${e.id}"]`), F = (e, t) => t == null ? nt(e) ?? ot(e)[0] : e.getById(ae(e, t)), P = Ue({
  id: null,
  prevId: null,
  instant: !1
});
function it(e, t) {
  const { state: r, context: n, send: o, scope: i, prop: a, event: l } = e, d = a("id"), g = !!a("aria-label"), s = r.matches("open", "closing"), f = n.get("triggerValue"), c = n.get("currentPlacement"), u = c ? ee(c) : void 0, y = tt(i), O = a("disabled"), E = te({
    ...a("positioning"),
    placement: c
  });
  return {
    open: s,
    setOpen(v) {
      r.matches("open", "closing") !== v && o({ type: v ? "open" : "close" });
    },
    triggerValue: f,
    setTriggerValue(v) {
      o({ type: "triggerValue.set", value: v ?? void 0 });
    },
    reposition(v = {}) {
      o({ type: "positioning.set", options: v });
    },
    getTriggerProps(v = {}) {
      const { value: p } = v, m = p == null ? !1 : f === p, b = ae(i, p);
      return t.button({
        ...L.trigger.attrs,
        id: b,
        "data-ownedby": i.id,
        "data-value": p,
        "data-current": R(m),
        dir: a("dir"),
        "data-expanded": R(s),
        "data-state": s ? "open" : "closed",
        "aria-describedby": s ? y : void 0,
        onClick(T) {
          if (T.defaultPrevented || O || !a("closeOnClick")) return;
          const w = s && p != null && !m;
          o({ type: w ? "triggerValue.set" : "close", src: "trigger.click", value: p, triggerId: b });
        },
        onFocus(T) {
          if (T.defaultPrevented || O || !Ge()) return;
          const w = s && p != null && !m;
          o({ type: w ? "triggerValue.set" : "open", src: "trigger.focus", value: p, triggerId: b });
        },
        onBlur(T) {
          if (T.defaultPrevented || O || d !== P.get("id")) return;
          (T.relatedTarget ?? i.getDoc().activeElement)?.closest(`[data-ownedby="${i.id}"]`) != null || o({ type: "close", src: "trigger.blur", value: p, triggerId: b });
        },
        onPointerDown(T) {
          T.defaultPrevented || O || Oe(T) && a("closeOnPointerDown") && d === P.get("id") && o({ type: "close", src: "trigger.pointerdown", value: p, triggerId: b });
        },
        onPointerMove(T) {
          if (T.defaultPrevented || O || T.pointerType === "touch") return;
          const w = s && p != null && !m;
          o({ type: w ? "triggerValue.set" : "pointer.move", value: p, triggerId: b });
        },
        onPointerOver(T) {
          T.defaultPrevented || O || T.pointerType !== "touch" && o({ type: "pointer.move", value: p, triggerId: b });
        },
        onPointerLeave() {
          O || o({ type: "pointer.leave" });
        },
        onPointerCancel() {
          O || o({ type: "pointer.leave" });
        }
      });
    },
    getArrowProps() {
      return t.element({
        id: rt(i),
        ...L.arrow.attrs,
        dir: a("dir"),
        style: E.arrow
      });
    },
    getArrowTipProps() {
      return t.element({
        ...L.arrowTip.attrs,
        dir: a("dir"),
        style: E.arrowTip
      });
    },
    getPositionerProps() {
      return t.element({
        id: he(i),
        ...L.positioner.attrs,
        dir: a("dir"),
        style: E.floating
      });
    },
    getContentProps() {
      const v = P.get("id") === d, p = P.get("prevId") === d, m = P.get("instant") && (s && v || p);
      return t.element({
        ...L.content.attrs,
        dir: a("dir"),
        hidden: !s,
        "data-state": s ? "open" : "closed",
        "data-instant": R(m),
        role: g ? void 0 : "tooltip",
        id: g ? void 0 : y,
        "data-placement": c,
        "data-side": u,
        onPointerEnter() {
          o({ type: "content.pointer.move" });
        },
        onPointerLeave() {
          o({ type: "content.pointer.leave" });
        },
        style: {
          pointerEvents: a("interactive") ? "auto" : "none"
        }
      });
    }
  };
}
var { and: at, not: fe } = ve(), st = Z({
  initialState: ({ prop: e }) => e("open") || e("defaultOpen") ? "open" : "closed",
  props({ props: e }) {
    De(e, ["id"]);
    const t = e.closeOnClick ?? !0, r = e.closeOnPointerDown ?? t;
    return {
      openDelay: 400,
      closeDelay: 150,
      closeOnEscape: !0,
      interactive: !1,
      closeOnScroll: !0,
      disabled: !1,
      ...e,
      closeOnPointerDown: r,
      closeOnClick: t,
      positioning: {
        placement: "bottom",
        ...e.positioning
      }
    };
  },
  effects: ["trackFocusVisible", "trackStore"],
  context: ({ bindable: e, prop: t, scope: r }) => ({
    currentPlacement: e(() => ({ defaultValue: void 0 })),
    hasPointerMoveOpened: e(() => ({ defaultValue: null })),
    triggerValue: e(() => ({
      defaultValue: t("defaultTriggerValue") ?? null,
      value: t("triggerValue"),
      onChange(n) {
        const o = t("onTriggerValueChange");
        if (!o) return;
        const i = F(r, n);
        o({ value: n, triggerElement: i });
      }
    }))
  }),
  watch({ track: e, action: t, prop: r }) {
    e([() => r("disabled")], () => {
      t(["closeIfDisabled"]);
    }), e([() => r("open")], () => {
      t(["toggleVisibility"]);
    }), e([() => r("triggerValue")], () => {
      t(["repositionImmediate"]);
    });
  },
  on: {
    "triggerValue.set": {
      actions: ["setTriggerValue", "repositionImmediate"]
    }
  },
  states: {
    closed: {
      entry: ["clearGlobalId"],
      on: {
        "controlled.open": {
          target: "open"
        },
        open: [
          {
            guard: "isOpenControlled",
            actions: ["setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setTriggerValue", "invokeOnOpen"]
          }
        ],
        "pointer.leave": {
          actions: ["clearPointerMoveOpened"]
        },
        "pointer.move": [
          {
            guard: at("noVisibleTooltip", fe("hasPointerMoveOpened")),
            target: "opening",
            actions: ["setTriggerValue"]
          },
          {
            guard: fe("hasPointerMoveOpened"),
            target: "open",
            actions: ["setPointerMoveOpened", "invokeOnOpen", "setTriggerValue"]
          }
        ]
      }
    },
    opening: {
      effects: ["trackScroll", "trackPointerlockChange", "waitForOpenDelay"],
      on: {
        "after.openDelay": [
          {
            guard: "isOpenControlled",
            actions: ["setPointerMoveOpened", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setPointerMoveOpened", "invokeOnOpen"]
          }
        ],
        "controlled.open": {
          target: "open"
        },
        "controlled.close": {
          target: "closed"
        },
        open: [
          {
            guard: "isOpenControlled",
            actions: ["setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setTriggerValue", "invokeOnOpen"]
          }
        ],
        "pointer.leave": [
          {
            guard: "isOpenControlled",
            // We trigger toggleVisibility manually since the `ctx.open` has not changed yet (at this point)
            actions: ["clearPointerMoveOpened", "invokeOnClose", "toggleVisibility"]
          },
          {
            target: "closed",
            actions: ["clearPointerMoveOpened", "invokeOnClose"]
          }
        ],
        close: [
          {
            guard: "isOpenControlled",
            // We trigger toggleVisibility manually since the `ctx.open` has not changed yet (at this point)
            actions: ["invokeOnClose", "toggleVisibility"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ]
      }
    },
    open: {
      effects: ["trackEscapeKey", "trackScroll", "trackPointerlockChange", "trackPositioning"],
      entry: ["setGlobalId"],
      on: {
        "controlled.close": {
          target: "closed"
        },
        close: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "pointer.leave": [
          {
            guard: "isVisible",
            target: "closing",
            actions: ["clearPointerMoveOpened"]
          },
          // == group ==
          {
            guard: "isOpenControlled",
            actions: ["clearPointerMoveOpened", "invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["clearPointerMoveOpened", "invokeOnClose"]
          }
        ],
        "content.pointer.leave": {
          guard: "isInteractive",
          target: "closing"
        },
        "positioning.set": {
          actions: ["reposition"]
        },
        "triggerValue.set": {
          // Transition to closing (which cleans up trackPositioning) then immediately back to open
          // This re-creates the positioning effect with the new trigger
          target: "closing",
          actions: ["setTriggerValue", "immediateReopen"]
        }
      }
    },
    closing: {
      effects: ["trackPositioning", "waitForCloseDelay"],
      on: {
        "after.closeDelay": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "controlled.close": {
          target: "closed"
        },
        "controlled.open": {
          target: "open"
        },
        close: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "pointer.move": [
          {
            guard: "isOpenControlled",
            // We trigger toggleVisibility manually since the `ctx.open` has not changed yet (at this point)
            actions: ["setPointerMoveOpened", "setTriggerValue", "invokeOnOpen", "toggleVisibility"]
          },
          {
            target: "open",
            actions: ["setPointerMoveOpened", "setTriggerValue", "invokeOnOpen"]
          }
        ],
        "triggerValue.set": {
          target: "open",
          actions: ["setTriggerValue", "repositionImmediate"]
        },
        reopen: {
          target: "open"
        },
        "content.pointer.move": {
          guard: "isInteractive",
          target: "open"
        },
        "positioning.set": {
          actions: ["reposition"]
        }
      }
    }
  },
  implementations: {
    guards: {
      noVisibleTooltip: () => P.get("id") === null,
      isVisible: ({ prop: e }) => e("id") === P.get("id"),
      isInteractive: ({ prop: e }) => !!e("interactive"),
      hasPointerMoveOpened: ({ context: e }) => !!e.get("hasPointerMoveOpened"),
      isOpenControlled: ({ prop: e }) => e("open") !== void 0
    },
    actions: {
      setGlobalId: ({ prop: e }) => {
        const t = P.get("id"), r = t !== null && t !== e("id");
        P.update({ id: e("id"), prevId: r ? t : null, instant: r });
      },
      clearGlobalId: ({ prop: e }) => {
        e("id") === P.get("id") && P.update({ id: null, prevId: null, instant: !1 });
      },
      invokeOnOpen: ({ prop: e }) => {
        e("onOpenChange")?.({ open: !0 });
      },
      invokeOnClose: ({ prop: e }) => {
        e("onOpenChange")?.({ open: !1 });
      },
      closeIfDisabled: ({ prop: e, send: t }) => {
        e("disabled") && t({ type: "close", src: "disabled.change" });
      },
      reposition: ({ context: e, event: t, prop: r, scope: n }) => {
        if (t.type !== "positioning.set") return;
        I(() => F(n, e.get("triggerValue")), () => M(n), {
          ...r("positioning"),
          ...t.options,
          listeners: !1,
          onComplete(a) {
            e.set("currentPlacement", a.placement);
          }
        });
      },
      repositionImmediate: ({ context: e, event: t, prop: r, scope: n }) => {
        const o = t.value ?? e.get("triggerValue");
        return I(() => F(n, o), () => M(n), {
          ...r("positioning"),
          onComplete(l) {
            e.set("currentPlacement", l.placement);
          }
        });
      },
      toggleVisibility: ({ prop: e, event: t, send: r }) => {
        queueMicrotask(() => {
          r({
            type: e("open") ? "controlled.open" : "controlled.close",
            previousEvent: t
          });
        });
      },
      setPointerMoveOpened: ({ context: e, event: t }) => {
        const r = t.triggerId ?? t.previousEvent?.triggerId;
        e.set("hasPointerMoveOpened", r ?? null);
      },
      clearPointerMoveOpened: ({ context: e }) => {
        e.set("hasPointerMoveOpened", null);
      },
      setTriggerValue: ({ context: e, event: t }) => {
        t.value !== void 0 && e.set("triggerValue", t.value);
      },
      immediateReopen: ({ send: e }) => {
        queueMicrotask(() => {
          e({ type: "reopen" });
        });
      }
    },
    effects: {
      trackFocusVisible: ({ scope: e }) => Ae({ root: e.getRootNode?.() }),
      trackPositioning: ({ context: e, prop: t, scope: r }) => (e.get("currentPlacement") || e.set("currentPlacement", t("positioning").placement), I(() => F(r, e.get("triggerValue")), () => M(r), {
        ...t("positioning"),
        defer: !0,
        onComplete(i) {
          e.set("currentPlacement", i.placement);
        }
      })),
      trackPointerlockChange: ({ send: e, scope: t }) => {
        const r = t.getDoc();
        return G(r, "pointerlockchange", () => e({ type: "close", src: "pointerlock:change" }), !1);
      },
      trackScroll: ({ send: e, prop: t, scope: r, context: n }) => {
        if (!t("closeOnScroll")) return;
        const o = n.get("triggerValue"), i = F(r, o);
        if (!i) return;
        const l = _e(i).map((d) => G(d, "scroll", () => {
          e({ type: "close", src: "scroll" });
        }, {
          passive: !0,
          capture: !0
        }));
        return () => {
          l.forEach((d) => d?.());
        };
      },
      trackStore: ({ prop: e, send: t }) => {
        let r;
        return queueMicrotask(() => {
          r = P.subscribe(() => {
            P.get("id") !== e("id") && t({ type: "close", src: "id.change" });
          });
        }), () => r?.();
      },
      trackEscapeKey: ({ send: e, prop: t }) => t("closeOnEscape") ? G(document, "keydown", (n) => {
        Re(n) || n.key === "Escape" && (n.stopPropagation(), e({ type: "close", src: "keydown.escape" }));
      }, !0) : void 0,
      waitForOpenDelay: ({ send: e, prop: t, event: r }) => {
        const n = setTimeout(() => {
          e({ type: "after.openDelay", previousEvent: r });
        }, t("openDelay"));
        return () => clearTimeout(n);
      },
      waitForCloseDelay: ({ send: e, prop: t, event: r }) => {
        const n = setTimeout(() => {
          e({ type: "after.closeDelay", previousEvent: r });
        }, t("closeDelay"));
        return () => clearTimeout(n);
      }
    }
  }
});
const Ie = { openDelay: { type: Number, default: 700 }, closeDelay: { type: Number, default: 300 } }, _ = q("Popover"), bt = k("Popover", "div", {
  props: { ...W, ...Q, modal: Boolean },
  emits: X,
  setup(e, { emit: t }) {
    const { api: r } = z(ze, Xe, () => ({
      id: e.id,
      open: e.open,
      defaultOpen: e.defaultOpen,
      modal: e.modal,
      portalled: e.portal,
      onOpenChange: ({ open: n }) => t("update:open", n)
    }));
    return _.provide({ api: r, portal: ne(() => e.portal) }), (n) => ({ class: "inline-block", attrs: { id: e.id }, children: n({ isOpen: r.value.open, close: () => r.value.setOpen(!1) }) });
  }
}), Vt = k("PopoverTrigger", "button", {
  setup() {
    const { api: e } = _.use();
    return () => ({ attrs: e.value.getTriggerProps() });
  }
}), ht = Y("PopoverContent", V.popover.content, V.popover.positioner, _.use), It = k("PopoverClose", "button", {
  recipe: { ...V.button.root, defaults: { appearance: "outline", size: "md" } },
  setup(e, { attrs: t }) {
    const { api: r } = _.use();
    return () => ({ attrs: { ...r.value.getCloseTriggerProps(), "aria-label": t["aria-label"] ?? null } });
  }
}), se = q("Tooltip"), kt = k("Tooltip", "div", {
  props: { ...W, ...Q, ...Ie, disabled: Boolean },
  emits: X,
  setup(e, { emit: t }) {
    const { api: r } = z(st, it, () => ({
      id: e.id,
      open: e.open,
      defaultOpen: e.defaultOpen,
      openDelay: e.openDelay,
      closeDelay: e.closeDelay,
      disabled: e.disabled,
      onOpenChange: ({ open: n }) => t("update:open", n)
    }));
    return se.provide({ api: r, portal: ne(() => e.portal) }), () => ({ class: "inline-block", attrs: { id: e.id } });
  }
}), wt = k("TooltipTrigger", "button", {
  defaults: { type: "button" },
  setup() {
    const { api: e } = se.use();
    return () => ({ attrs: e.value.getTriggerProps() });
  }
}), Dt = Y("TooltipContent", V.tooltip.content, V.tooltip.positioner, se.use), le = q("HoverCard"), Rt = k("HoverCard", "div", {
  props: { ...W, ...Q, ...Ie },
  emits: X,
  setup(e, { emit: t }) {
    const { api: r } = z(Ye, qe, () => ({
      id: e.id,
      open: e.open,
      defaultOpen: e.defaultOpen,
      openDelay: e.openDelay,
      closeDelay: e.closeDelay,
      onOpenChange: ({ open: n }) => t("update:open", n)
    }));
    return le.provide({ api: r, portal: ne(() => e.portal) }), () => ({ class: "inline-block", attrs: { id: e.id } });
  }
}), St = k("HoverCardTrigger", "button", {
  recipe: V.hover_card.trigger,
  defaults: { type: "button", "aria-haspopup": "true" },
  setup() {
    const { api: e } = le.use();
    return () => ({ attrs: { ...e.value.getTriggerProps(), "aria-expanded": e.value.open } });
  }
}), Lt = Y("HoverCardContent", V.hover_card.content, V.hover_card.positioner, le.use);
export {
  St as H,
  Vt as P,
  wt as T,
  Lt as a,
  Rt as b,
  ht as c,
  It as d,
  bt as e,
  Dt as f,
  kt as g
};
