import { p as S, r as ve } from "./part-aaveuBUz.js";
import { c as oe } from "./context-CFymdAvn.js";
import { e as _e, h as we, c as Ge } from "./icons-avLY0XWm.js";
import { p as ie } from "./overlay-Ckvb9CQR.js";
import { k as He, W as Z, c as Ue, X as Fe, Y as $e, Z as We, q as xe, s as Be, U as Ce, _ as Re, e as Y, $ as J, d as L, G as ae, H as se, b as K, g as le, a0 as Xe, B as Ye, a1 as ye, I as Ke, C as H, a as qe, a2 as ue, f as je, L as Ze, R as Je, h as Qe, x as ze, E as et, y as tt, z as nt, o as ge, a3 as rt } from "./zag-CGtGYbAA.js";
import { s as ot, t as it, g as at } from "./index-Cy_weEe1.js";
import { g as Se, a as st, b as ce } from "./get-styles-DDOdt90a.js";
import { g as ke } from "./typeahead-DBBJygC6.js";
import { q as ne } from "./query-Z7RvwDG0.js";
import { r as x } from "./raf-BdJpLtVt.js";
import { i as lt, g as ut } from "./initial-focus-DqQ36Kug.js";
import { a as gt } from "./mutation-observer-CTEZUOeE.js";
import { t as ct } from "./dismissable-layer-DSz2ahoL.js";
import { c as dt } from "./navigate-CpzvPo1j.js";
import { s as ht } from "./scroll-DtRHGkpG.js";
import { r as de, l as Q, f as he, g as pt, h as mt } from "./mount-C9wA9Bgj.js";
var Et = (...e) => e.map((t) => t?.trim?.()).filter(Boolean).join(" "), ft = /((?:--)?(?:\w+-?)+)\s*:\s*([^;]*)/g, pe = (e) => {
  const t = {};
  let n;
  for (; n = ft.exec(e); )
    t[n[1]] = n[2];
  return t;
}, Ot = (e, t) => {
  if (Z(e)) {
    if (Z(t)) return `${e};${t}`;
    e = pe(e);
  } else Z(t) && (t = pe(t));
  return Object.assign({}, e ?? {}, t ?? {});
};
function Tt(...e) {
  let t = {};
  for (let n of e) {
    if (!n) continue;
    for (let o in t) {
      if (o.startsWith("on") && typeof t[o] == "function" && typeof n[o] == "function") {
        t[o] = He(n[o], t[o]);
        continue;
      }
      if (o === "className" || o === "class") {
        t[o] = Et(t[o], n[o]);
        continue;
      }
      if (o === "style") {
        t[o] = Ot(t[o], n[o]);
        continue;
      }
      t[o] = n[o] !== void 0 ? n[o] : t[o];
    }
    for (let o in n)
      t[o] === void 0 && (t[o] = n[o]);
    const r = Object.getOwnPropertySymbols(n);
    for (let o of r)
      t[o] = n[o];
  }
  return t;
}
var It = Ue("menu").parts(
  "arrow",
  "arrowTip",
  "content",
  "contextTrigger",
  "indicator",
  "item",
  "itemGroup",
  "itemGroupLabel",
  "itemIndicator",
  "itemText",
  "positioner",
  "separator",
  "trigger",
  "triggerItem"
), I = It.build(), D = (e, t) => {
  const n = e.ids?.trigger;
  return n != null ? Ce(n) ? n(t) : n : t ? `menu:${e.id}:trigger:${t}` : `menu:${e.id}:trigger`;
}, ee = (e, t) => {
  const n = e.ids?.contextTrigger;
  return n != null ? Ce(n) ? n(t) : n : t ? `menu:${e.id}:ctx-trigger:${t}` : `menu:${e.id}:ctx-trigger`;
}, A = (e) => e.ids?.content ?? `menu:${e.id}:content`, Pt = (e) => e.ids?.arrow ?? `menu:${e.id}:arrow`, be = (e) => e.ids?.positioner ?? `menu:${e.id}:popper`, vt = (e, t) => e.ids?.group?.(t) ?? `menu:${e.id}:group:${t}`, F = (e, t) => `${e.id}/${t}`, V = (e) => e?.dataset.value ?? null, me = (e, t) => e.ids?.groupLabel?.(t) ?? `menu:${e.id}:group-label:${t}`, k = (e) => e.getById(A(e)), Ee = (e) => e.getById(be(e)), Le = (e) => e.getById(D(e)), Ct = (e, t) => t ? e.getById(F(e, t)) : null, Rt = (e) => e.getById(ee(e)), Me = (e) => ne(e.getRootNode(), `[data-scope="menu"][data-part="trigger"][data-ownedby="${e.id}"]`), fe = (e) => ne(e.getRootNode(), `[data-scope="menu"][data-part="context-trigger"][data-ownedby="${e.id}"]`), B = (e, t) => t == null ? Le(e) ?? Me(e)[0] : e.getById(D(e, t)), $ = (e) => {
  const n = `[role^="menuitem"][data-ownedby=${CSS.escape(A(e))}]:not([data-disabled])`;
  return ne(k(e), n);
}, yt = (e) => Be($(e)), St = (e) => xe($(e)), re = (e, t) => t ? e.id === t || e.dataset.value === t : !1, kt = (e, t) => {
  const n = $(e), r = n.findIndex((o) => re(o, t.value));
  return We(n, r, { loop: t.loop ?? t.loopFocus });
}, bt = (e, t) => {
  const n = $(e), r = n.findIndex((o) => re(o, t.value));
  return $e(n, r, { loop: t.loop ?? t.loopFocus });
}, Lt = (e, t) => {
  const n = $(e), r = n.find((o) => re(o, t.value));
  return ke(n, { state: t.typeaheadState, key: t.key, activeId: r?.id ?? null });
}, X = (e) => Re(e) && (e.dataset.disabled === "" || e.hasAttribute("disabled")), Oe = (e) => !!e?.getAttribute("role")?.startsWith("menuitem") && !!e?.hasAttribute("data-controls"), te = "menu:select";
function Mt(e, t) {
  if (!e) return;
  const n = Fe(e), r = new n.CustomEvent(te, { detail: { value: t } });
  e.dispatchEvent(r);
}
function Nt(e) {
  const t = A(e);
  return k(e) ?? e.getDoc().getElementById(t);
}
function Ne(e, t) {
  if (!Re(e)) return !1;
  for (const n in t) {
    const r = t[n], o = Nt(r.scope);
    if (o && Y(o, e)) return !0;
    const u = r.refs.get("children");
    if (Object.keys(u).length > 0 && Ne(e, u)) return !0;
  }
  return !1;
}
var U = (e, t) => ({ x: e, y: t });
function Vt(e) {
  const { x: t, y: n, width: r, height: o } = e, u = t + r / 2, a = n + o / 2;
  return {
    x: t,
    y: n,
    width: r,
    height: o,
    minX: t,
    minY: n,
    maxX: t + r,
    maxY: n + o,
    midX: u,
    midY: a,
    center: U(u, a)
  };
}
function At(e) {
  const t = U(e.minX, e.minY), n = U(e.maxX, e.minY), r = U(e.maxX, e.maxY), o = U(e.minX, e.maxY);
  return { top: t, right: n, bottom: r, left: o };
}
function Dt(e, t) {
  const n = Vt(e), { top: r, right: o, left: u, bottom: a } = At(n), [d] = t.split("-");
  return {
    top: [u, r, o, a],
    right: [r, o, a, u],
    bottom: [r, u, a, o],
    left: [o, r, u, a]
  }[d];
}
function Ve(e, t) {
  const { x: n, y: r } = t;
  let o = !1;
  for (let u = 0, a = e.length - 1; u < e.length; a = u++) {
    const d = e[u].x, c = e[u].y, O = e[a].x, M = e[a].y;
    c > r != M > r && n < (O - d) * (r - c) / (M - c) + d && (o = !o);
  }
  return o;
}
function Te(e) {
  let t = e.parent;
  for (; t && t.context.get("isSubmenu"); )
    t = t.refs.get("parent");
  t?.send({ type: "CLOSE" });
}
function _t(e, t) {
  return e ? Ve(e, t) : !1;
}
function wt(e, t, n) {
  const r = Object.keys(e).length > 0;
  if (!t) return null;
  if (!r)
    return F(n, t);
  for (const o in e) {
    const u = e[o], a = D(u.scope);
    if (a === t)
      return a;
  }
  return F(n, t);
}
function G(e, t) {
  e && (e.refs.set("pointerRoutingLocked", t), e.context.set("pointerRoutingMode", t ? "locked" : "interactive"));
}
function Ae(e) {
  const t = e.context.get("highlightedValue");
  if (!t) return !1;
  const n = e.refs.get("children");
  for (const r in n) {
    const o = n[r];
    if (o.state.hasTag("open") && D(o.scope) === t)
      return !0;
  }
  return !1;
}
function Gt(e, t) {
  e && (e.refs.get("pointerRoutingLocked") || t && Ae(e) || G(e, !1));
}
function Ht(e) {
  e && (Ae(e) || G(e, !1));
}
function Ie(e, t) {
  const { context: n, send: r, state: o, computed: u, prop: a, scope: d } = e, c = o.hasTag("open"), O = n.get("isSubmenu"), M = u("isTypingAhead"), _ = a("composite"), N = n.get("currentPlacement"), W = N ? Se(N) : void 0, g = n.get("anchorPoint"), m = n.get("highlightedValue"), p = n.get("triggerValue"), T = st({
    ...a("positioning"),
    placement: g ? "bottom" : N
  });
  function P(i) {
    return {
      id: F(d, i.value),
      disabled: !!i.disabled,
      highlighted: m === i.value
    };
  }
  function b(i) {
    const s = i.valueText ?? i.value;
    return { ...i, id: i.value, valueText: s };
  }
  function R(i) {
    return {
      ...P(b(i)),
      checked: !!i.checked
    };
  }
  function q(i) {
    const { closeOnSelect: s, valueText: f, value: y } = i, l = P(i), E = F(d, y);
    return t.element({
      ...I.item.attrs,
      id: E,
      role: "menuitem",
      "aria-disabled": qe(l.disabled),
      "data-disabled": L(l.disabled),
      "data-ownedby": A(d),
      "data-highlighted": L(l.highlighted),
      "data-value": y,
      "data-valuetext": f,
      onDragStart(h) {
        h.currentTarget.matches("a[href]") && h.preventDefault();
      },
      onPointerMove(h) {
        if (l.disabled || h.pointerType !== "mouse") return;
        const v = h.currentTarget;
        if (l.highlighted) return;
        const j = H(h);
        r({ type: "ITEM_POINTERMOVE", id: E, target: v, closeOnSelect: s, point: j });
      },
      onPointerLeave(h) {
        if (l.disabled || h.pointerType !== "mouse" || !e.event.previous()?.type.includes("POINTER")) return;
        const j = h.currentTarget;
        r({ type: "ITEM_POINTERLEAVE", id: E, target: j, closeOnSelect: s });
      },
      onPointerDown(h) {
        if (l.disabled) return;
        const v = h.currentTarget;
        r({ type: "ITEM_POINTERDOWN", target: v, id: E, closeOnSelect: s });
      },
      onClick(h) {
        if (ae(h) || se(h) || l.disabled) return;
        const v = h.currentTarget;
        r({ type: "ITEM_CLICK", target: v, id: E, closeOnSelect: s });
      }
    });
  }
  return {
    highlightedValue: m,
    open: c,
    setOpen(i) {
      o.hasTag("open") !== i && r({ type: i ? "OPEN" : "CLOSE" });
    },
    triggerValue: p,
    setTriggerValue(i) {
      r({ type: "TRIGGER_VALUE.SET", value: i });
    },
    setHighlightedValue(i) {
      r({ type: "HIGHLIGHTED.SET", value: i });
    },
    setParent(i) {
      r({ type: "PARENT.SET", value: i, id: i.prop("id") });
    },
    setChild(i) {
      r({ type: "CHILD.SET", value: i, id: i.prop("id") });
    },
    reposition(i = {}) {
      r({ type: "POSITIONING.SET", options: i });
    },
    addItemListener(i) {
      const s = d.getById(i.id);
      if (!s) return;
      const f = () => i.onSelect?.();
      return s.addEventListener(te, f), () => s.removeEventListener(te, f);
    },
    getContextTriggerProps(i = {}) {
      const { value: s } = i, f = s == null ? !1 : p === s, y = ee(d, s);
      return t.element({
        ...I.contextTrigger.attrs,
        dir: a("dir"),
        id: y,
        "data-ownedby": d.id,
        "data-value": s,
        "data-current": L(f),
        "data-state": c ? "open" : "closed",
        onPointerDown(l) {
          if (l.pointerType === "mouse") return;
          const E = H(l);
          r({ type: "CONTEXT_MENU_START", point: E, value: s });
        },
        onPointerCancel(l) {
          l.pointerType !== "mouse" && r({ type: "CONTEXT_MENU_CANCEL" });
        },
        onPointerMove(l) {
          l.pointerType !== "mouse" && r({ type: "CONTEXT_MENU_CANCEL" });
        },
        onPointerUp(l) {
          l.pointerType !== "mouse" && r({ type: "CONTEXT_MENU_CANCEL" });
        },
        onContextMenu(l) {
          const E = H(l), h = c && s != null && !f;
          r({
            type: h ? "TRIGGER_VALUE.SET" : "CONTEXT_MENU",
            point: E,
            value: s
          }), l.preventDefault();
        },
        style: {
          WebkitTouchCallout: "none",
          WebkitUserSelect: "none",
          userSelect: "none"
        }
      });
    },
    getTriggerItemProps(i) {
      const s = i.getTriggerProps();
      return Tt(q({ value: s.id }), s);
    },
    getTriggerProps(i = {}) {
      const { value: s } = i, f = s == null ? !1 : p === s, y = D(d, s);
      return t.button({
        ...O ? I.triggerItem.attrs : I.trigger.attrs,
        "data-placement": N,
        "data-side": W,
        type: "button",
        dir: a("dir"),
        id: y,
        // Multi-trigger attributes - only included when value is provided
        ...s != null && {
          "data-ownedby": d.id,
          "data-value": s,
          "data-current": L(f)
        },
        "data-uid": a("id"),
        "aria-haspopup": _ ? "menu" : "dialog",
        "aria-controls": A(d),
        "data-controls": A(d),
        "aria-expanded": s == null ? c : c && f,
        "data-state": c ? "open" : "closed",
        onPointerMove(l) {
          if (l.pointerType !== "mouse" || X(l.currentTarget) || !O) return;
          const h = H(l);
          r({ type: "TRIGGER_POINTERMOVE", target: l.currentTarget, point: h });
        },
        onPointerLeave(l) {
          if (X(l.currentTarget) || l.pointerType !== "mouse" || !O) return;
          G(e.refs.get("parent"), !0);
          const E = H(l);
          r({
            type: "TRIGGER_POINTERLEAVE",
            target: l.currentTarget,
            point: E
          });
        },
        onPointerDown(l) {
          X(l.currentTarget) || Ke(l) || l.preventDefault();
        },
        onClick(l) {
          if (l.defaultPrevented || X(l.currentTarget)) return;
          const E = c && s != null && !f;
          r({
            type: E ? "TRIGGER_VALUE.SET" : "TRIGGER_CLICK",
            target: l.currentTarget,
            value: s
          });
        },
        onBlur() {
          r({ type: "TRIGGER_BLUR" });
        },
        onFocus() {
          r({ type: "TRIGGER_FOCUS" });
        },
        onKeyDown(l) {
          if (l.defaultPrevented) return;
          const E = {
            ArrowDown() {
              r({ type: "ARROW_DOWN", value: s });
            },
            ArrowUp() {
              r({ type: "ARROW_UP", value: s });
            },
            Enter() {
              r({ type: "ARROW_DOWN", src: "enter", value: s });
            },
            Space() {
              r({ type: "ARROW_DOWN", src: "space", value: s });
            }
          }, h = le(l, {
            orientation: "vertical",
            dir: a("dir")
          }), v = E[h];
          v && (l.preventDefault(), v(l));
        }
      });
    },
    getIndicatorProps() {
      return t.element({
        ...I.indicator.attrs,
        dir: a("dir"),
        "data-state": c ? "open" : "closed"
      });
    },
    getPositionerProps() {
      return t.element({
        ...I.positioner.attrs,
        dir: a("dir"),
        id: be(d),
        style: T.floating
      });
    },
    getArrowProps() {
      return t.element({
        id: Pt(d),
        ...I.arrow.attrs,
        dir: a("dir"),
        style: T.arrow
      });
    },
    getArrowTipProps() {
      return t.element({
        ...I.arrowTip.attrs,
        dir: a("dir"),
        style: T.arrowTip
      });
    },
    getContentProps() {
      return t.element({
        ...I.content.attrs,
        id: A(d),
        "aria-label": a("aria-label"),
        hidden: !c,
        "data-state": c ? "open" : "closed",
        role: _ ? "menu" : "dialog",
        tabIndex: 0,
        dir: a("dir"),
        "aria-activedescendant": u("highlightedId") || void 0,
        "aria-labelledby": g ? ee(d, p ?? void 0) : D(d, p ?? void 0),
        "data-placement": N,
        "data-side": W,
        onPointerEnter(i) {
          i.pointerType === "mouse" && r({ type: "MENU_POINTERENTER" });
        },
        onKeyDown(i) {
          if (i.defaultPrevented || !Y(i.currentTarget, K(i))) return;
          const s = K(i);
          if (!(s?.closest("[role=menu]") === i.currentTarget || s === i.currentTarget)) return;
          if (i.key === "Tab" && !lt(i)) {
            i.preventDefault();
            return;
          }
          const y = {
            ArrowDown() {
              r({ type: "ARROW_DOWN" });
            },
            ArrowUp() {
              r({ type: "ARROW_UP" });
            },
            ArrowLeft() {
              r({ type: "ARROW_LEFT" });
            },
            ArrowRight() {
              r({ type: "ARROW_RIGHT" });
            },
            Enter() {
              r({ type: "ENTER" });
            },
            Space(h) {
              M ? r({ type: "TYPEAHEAD", key: h.key }) : y.Enter?.();
            },
            Home() {
              r({ type: "HOME" });
            },
            End() {
              r({ type: "END" });
            }
          }, l = le(i, { dir: a("dir") }), E = y[l];
          if (E) {
            E(i), i.stopPropagation(), i.preventDefault();
            return;
          }
          a("typeahead") && Xe(i) && (Ye(i) || ye(s) || (r({ type: "TYPEAHEAD", key: i.key }), i.preventDefault()));
        }
      });
    },
    getSeparatorProps() {
      return t.element({
        ...I.separator.attrs,
        role: "separator",
        dir: a("dir"),
        "aria-orientation": "horizontal"
      });
    },
    getItemState: P,
    getItemProps: q,
    getOptionItemState: R,
    getOptionItemProps(i) {
      const { type: s, disabled: f, closeOnSelect: y } = i, l = b(i), E = R(i);
      return {
        ...q(l),
        ...t.element({
          "data-type": s,
          ...I.item.attrs,
          dir: a("dir"),
          "data-value": l.value,
          role: `menuitem${s}`,
          "aria-checked": !!E.checked,
          "data-state": E.checked ? "checked" : "unchecked",
          onClick(h) {
            if (f || ae(h) || se(h)) return;
            const v = h.currentTarget;
            r({ type: "ITEM_CLICK", target: v, option: l, closeOnSelect: y });
          }
        })
      };
    },
    getItemIndicatorProps(i) {
      const s = R(ue(i)), f = s.checked ? "checked" : "unchecked";
      return t.element({
        ...I.itemIndicator.attrs,
        dir: a("dir"),
        "data-disabled": L(s.disabled),
        "data-highlighted": L(s.highlighted),
        "data-state": J(i, "checked") ? f : void 0,
        hidden: J(i, "checked") ? !s.checked : void 0
      });
    },
    getItemTextProps(i) {
      const s = R(ue(i)), f = s.checked ? "checked" : "unchecked";
      return t.element({
        ...I.itemText.attrs,
        dir: a("dir"),
        "data-disabled": L(s.disabled),
        "data-highlighted": L(s.highlighted),
        "data-state": J(i, "checked") ? f : void 0
      });
    },
    getItemGroupLabelProps(i) {
      return t.element({
        ...I.itemGroupLabel.attrs,
        id: me(d, i.htmlFor),
        dir: a("dir")
      });
    },
    getItemGroupProps(i) {
      return t.element({
        id: vt(d, i.id),
        ...I.itemGroup.attrs,
        dir: a("dir"),
        "aria-labelledby": me(d, i.id),
        role: "group"
      });
    }
  };
}
var { not: C, and: w, or: Ut } = ze(), Pe = je({
  props({ props: e }) {
    return {
      closeOnSelect: !0,
      typeahead: !0,
      composite: !0,
      loopFocus: !1,
      navigate(t) {
        dt(t.node);
      },
      ...e,
      positioning: {
        placement: "bottom-start",
        gutter: 8,
        ...e.positioning
      }
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open" : "idle";
  },
  context({ bindable: e, prop: t, scope: n }) {
    return {
      highlightedValue: e(() => ({
        defaultValue: t("defaultHighlightedValue") || null,
        value: t("highlightedValue"),
        onChange(r) {
          t("onHighlightChange")?.({ highlightedValue: r });
        }
      })),
      lastHighlightedValue: e(() => ({
        defaultValue: null
      })),
      currentPlacement: e(() => ({
        defaultValue: void 0
      })),
      intentPolygon: e(() => ({
        defaultValue: null
      })),
      anchorPoint: e(() => ({
        defaultValue: null,
        hash(r) {
          return `x: ${r?.x}, y: ${r?.y}`;
        }
      })),
      isSubmenu: e(() => ({
        defaultValue: !1
      })),
      triggerValue: e(() => ({
        defaultValue: t("defaultTriggerValue") ?? null,
        value: t("triggerValue"),
        onChange(r) {
          const o = t("onTriggerValueChange");
          if (!o) return;
          const u = B(n, r);
          o({ value: r, triggerElement: u });
        }
      })),
      pointerRoutingMode: e(() => ({
        defaultValue: "interactive"
      }))
    };
  },
  refs() {
    return {
      parent: null,
      children: {},
      pointerRoutingLocked: !1,
      typeaheadState: { ...ke.defaultOptions },
      positioningOverride: {}
    };
  },
  computed: {
    isRtl: ({ prop: e }) => e("dir") === "rtl",
    isTypingAhead: ({ refs: e }) => e.get("typeaheadState").keysSoFar !== "",
    highlightedId: ({ context: e, scope: t, refs: n }) => wt(n.get("children"), e.get("highlightedValue"), t)
  },
  watch({ track: e, action: t, context: n, prop: r }) {
    e([() => n.get("isSubmenu")], () => {
      t(["setSubmenuPlacement"]);
    }), e([() => n.hash("anchorPoint")], () => {
      n.get("anchorPoint") && t(["reposition"]);
    }), e([() => r("open")], () => {
      t(["toggleVisibility"]);
    });
  },
  on: {
    "TRIGGER_VALUE.SET": {
      actions: ["setTriggerValue", "setAnchorPoint", "reposition", "focusMenu"]
    },
    "PARENT.SET": {
      actions: ["setParentMenu"]
    },
    "CHILD.SET": {
      actions: ["setChildMenu"]
    },
    OPEN: [
      {
        guard: "isOpenControlled",
        actions: ["setTriggerValue", "invokeOnOpen"]
      },
      {
        target: "open",
        actions: ["setTriggerValue", "invokeOnOpen"]
      }
    ],
    OPEN_AUTOFOCUS: [
      {
        guard: "isOpenControlled",
        actions: ["setTriggerValue", "invokeOnOpen"]
      },
      {
        // internal: true,
        target: "open",
        actions: ["setTriggerValue", "highlightFirstItem", "invokeOnOpen"]
      }
    ],
    CLOSE: [
      {
        guard: "isOpenControlled",
        actions: ["invokeOnClose", "releaseParentRoutingLock"]
      },
      {
        target: "closed",
        actions: ["invokeOnClose", "releaseParentRoutingLock", "focusTrigger"]
      }
    ],
    "HIGHLIGHTED.RESTORE": {
      actions: ["restoreHighlightedItem"]
    },
    "HIGHLIGHTED.SET": {
      actions: ["setHighlightedItem"]
    },
    "HIGHLIGHTED.SUGGEST": {
      actions: ["suggestHighlightedItem"]
    }
  },
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open"
        },
        "CONTROLLED.CLOSE": {
          target: "closed"
        },
        CONTEXT_MENU_START: {
          target: "opening:contextmenu",
          actions: ["setAnchorPoint", "setTriggerValue"]
        },
        CONTEXT_MENU: [
          {
            guard: "isOpenControlled",
            actions: ["setAnchorPoint", "setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setAnchorPoint", "setTriggerValue", "invokeOnOpen"]
          }
        ],
        TRIGGER_CLICK: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue"]
          }
        ],
        TRIGGER_FOCUS: {
          guard: C("isSubmenu"),
          target: "closed"
        },
        TRIGGER_POINTERMOVE: {
          guard: "isSubmenu",
          target: "opening"
        }
      }
    },
    "opening:contextmenu": {
      tags: ["closed"],
      effects: ["waitForLongPress"],
      on: {
        "CONTROLLED.OPEN": { target: "open" },
        "CONTROLLED.CLOSE": { target: "closed", actions: ["focusTrigger"] },
        CONTEXT_MENU_CANCEL: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose", "releaseParentRoutingLock", "focusTrigger"]
          }
        ],
        "LONG_PRESS.OPEN": [
          {
            guard: "isOpenControlled",
            actions: ["setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setTriggerValue", "invokeOnOpen"]
          }
        ]
      }
    },
    opening: {
      tags: ["closed"],
      effects: ["waitForOpenDelay"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open"
        },
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["focusTrigger"]
        },
        BLUR: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose", "releaseParentRoutingLock", "focusTrigger"]
          }
        ],
        TRIGGER_POINTERLEAVE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose", "releaseParentRoutingLock", "focusTrigger"]
          }
        ],
        "DELAY.OPEN": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen"]
          }
        ]
      }
    },
    closing: {
      tags: ["open"],
      effects: ["trackPointerMove", "trackInteractOutside", "waitForCloseDelay"],
      on: {
        "CONTROLLED.OPEN": {
          target: "open"
        },
        "CONTROLLED.CLOSE": {
          target: "closed",
          actions: ["focusParentMenu", "restoreParentHighlightedItem"]
        },
        // don't invoke on open here since the menu is still open (we're only keeping it open)
        MENU_POINTERENTER: {
          target: "open",
          actions: ["clearIntentPolygon"]
        },
        POINTER_MOVED_AWAY_FROM_SUBMENU: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            target: "closed",
            actions: ["focusParentMenu", "restoreParentHighlightedItem"]
          }
        ],
        "DELAY.CLOSE": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            target: "closed",
            actions: ["focusParentMenu", "restoreParentHighlightedItem", "invokeOnClose", "releaseParentRoutingLock"]
          }
        ]
      }
    },
    closed: {
      tags: ["closed"],
      entry: ["clearHighlightedItem", "unlockParentOnClose", "clearAnchorPoint"],
      on: {
        "CONTROLLED.OPEN": [
          {
            guard: Ut("isOpenAutoFocusEvent", "isArrowDownEvent"),
            target: "open",
            actions: ["highlightFirstItem"]
          },
          {
            guard: "isArrowUpEvent",
            target: "open",
            actions: ["highlightLastItem"]
          },
          {
            target: "open"
          }
        ],
        CONTEXT_MENU_START: {
          target: "opening:contextmenu",
          actions: ["setAnchorPoint", "setTriggerValue"]
        },
        CONTEXT_MENU: [
          {
            guard: "isOpenControlled",
            actions: ["setAnchorPoint", "setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setAnchorPoint", "setTriggerValue", "invokeOnOpen"]
          }
        ],
        TRIGGER_CLICK: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue"]
          }
        ],
        TRIGGER_POINTERMOVE: {
          guard: "isTriggerItem",
          target: "opening"
        },
        TRIGGER_BLUR: { target: "idle" },
        ARROW_DOWN: [
          {
            guard: "isOpenControlled",
            actions: ["setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setTriggerValue", "highlightFirstItem", "invokeOnOpen"]
          }
        ],
        ARROW_UP: [
          {
            guard: "isOpenControlled",
            actions: ["setTriggerValue", "invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setTriggerValue", "highlightLastItem", "invokeOnOpen"]
          }
        ]
      }
    },
    open: {
      tags: ["open"],
      effects: ["trackInteractOutside", "trackFocusVisible", "trackPositioning", "scrollToHighlightedItem"],
      entry: ["focusMenu", "unlockParentOnOpen"],
      on: {
        "CONTROLLED.CLOSE": [
          {
            target: "closed",
            guard: "isArrowLeftEvent",
            actions: ["focusParentMenu"]
          },
          {
            target: "closed",
            actions: ["focusTrigger"]
          }
        ],
        TRIGGER_CLICK: [
          {
            guard: w(C("isTriggerItem"), "isOpenControlled"),
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            guard: C("isTriggerItem"),
            target: "closed",
            actions: ["invokeOnClose", "releaseParentRoutingLock", "focusTrigger"]
          }
        ],
        CONTEXT_MENU: {
          actions: ["setAnchorPoint", "setTriggerValue", "focusMenu"]
        },
        ARROW_UP: {
          actions: ["highlightPrevItem", "focusMenu"]
        },
        ARROW_DOWN: {
          actions: ["highlightNextItem", "focusMenu"]
        },
        ARROW_LEFT: [
          {
            guard: w("isSubmenu", "isOpenControlled"),
            actions: ["invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            guard: "isSubmenu",
            target: "closed",
            actions: ["focusParentMenu", "invokeOnClose", "releaseParentRoutingLock"]
          }
        ],
        HOME: {
          actions: ["highlightFirstItem", "focusMenu"]
        },
        END: {
          actions: ["highlightLastItem", "focusMenu"]
        },
        ARROW_RIGHT: {
          guard: "isTriggerItemHighlighted",
          actions: ["openSubmenu"]
        },
        ENTER: [
          {
            guard: "isTriggerItemHighlighted",
            actions: ["openSubmenu"]
          },
          {
            actions: ["clickHighlightedItem"]
          }
        ],
        ITEM_POINTERMOVE: [
          {
            guard: C("isPointerRoutingLocked"),
            actions: ["setHighlightedItem", "focusMenu", "closeSiblingMenus"]
          },
          {
            actions: ["setLastHighlightedItem", "closeSiblingMenus"]
          }
        ],
        ITEM_POINTERLEAVE: {
          guard: w(C("isPointerRoutingLocked"), C("isTriggerItem")),
          actions: ["clearHighlightedItem"]
        },
        ITEM_CLICK: [
          // == grouped ==
          {
            guard: w(
              C("isTriggerItemHighlighted"),
              C("isHighlightedItemEditable"),
              "closeOnSelect",
              "isOpenControlled"
            ),
            actions: ["invokeOnSelect", "setOptionState", "closeRootMenu", "invokeOnClose", "releaseParentRoutingLock"]
          },
          {
            guard: w(C("isTriggerItemHighlighted"), C("isHighlightedItemEditable"), "closeOnSelect"),
            target: "closed",
            actions: [
              "invokeOnSelect",
              "setOptionState",
              "closeRootMenu",
              "invokeOnClose",
              "releaseParentRoutingLock",
              "focusTrigger"
            ]
          },
          //
          {
            guard: w(C("isTriggerItemHighlighted"), C("isHighlightedItemEditable")),
            actions: ["invokeOnSelect", "setOptionState"]
          },
          { actions: ["setHighlightedItem"] }
        ],
        TRIGGER_POINTERMOVE: {
          guard: "isTriggerItem",
          actions: ["setIntentPolygon"]
        },
        TRIGGER_POINTERLEAVE: {
          target: "closing",
          actions: ["setIntentPolygon"]
        },
        ITEM_POINTERDOWN: {
          actions: ["setHighlightedItem"]
        },
        TYPEAHEAD: {
          actions: ["highlightMatchedItem"]
        },
        FOCUS_MENU: {
          actions: ["focusMenu"]
        },
        "POSITIONING.SET": {
          actions: ["reposition"]
        }
      }
    }
  },
  implementations: {
    guards: {
      closeOnSelect: ({ prop: e, event: t }) => !!(t?.closeOnSelect ?? e("closeOnSelect")),
      // whether the trigger is also a menu item
      isTriggerItem: ({ event: e }) => Oe(e.target),
      // whether the trigger item is the active item
      isTriggerItemHighlighted: ({ event: e, scope: t, computed: n }) => !!(e.target ?? t.getById(n("highlightedId")))?.hasAttribute("data-controls"),
      isSubmenu: ({ context: e }) => e.get("isSubmenu"),
      isPointerRoutingLocked: ({ refs: e }) => e.get("pointerRoutingLocked"),
      isHighlightedItemEditable: ({ scope: e, computed: t }) => ye(e.getById(t("highlightedId"))),
      // guard assertions (for controlled mode)
      isOpenControlled: ({ prop: e }) => e("open") !== void 0,
      isArrowLeftEvent: ({ event: e }) => e.previousEvent?.type === "ARROW_LEFT",
      isArrowUpEvent: ({ event: e }) => e.previousEvent?.type === "ARROW_UP",
      isArrowDownEvent: ({ event: e }) => e.previousEvent?.type === "ARROW_DOWN",
      isOpenAutoFocusEvent: ({ event: e }) => e.previousEvent?.type === "OPEN_AUTOFOCUS"
    },
    effects: {
      waitForOpenDelay({ send: e }) {
        const t = setTimeout(() => {
          e({ type: "DELAY.OPEN" });
        }, 200);
        return () => clearTimeout(t);
      },
      waitForCloseDelay({ send: e }) {
        const t = setTimeout(() => {
          e({ type: "DELAY.CLOSE" });
        }, 100);
        return () => clearTimeout(t);
      },
      waitForLongPress({ send: e }) {
        const t = setTimeout(() => {
          e({ type: "LONG_PRESS.OPEN" });
        }, 700);
        return () => clearTimeout(t);
      },
      trackFocusVisible({ scope: e }) {
        return it({ root: e.getRootNode?.() });
      },
      trackPositioning({ context: e, prop: t, scope: n, refs: r }) {
        if (Rt(n) || fe(n).length > 0) return;
        const u = {
          ...t("positioning"),
          ...r.get("positioningOverride")
        };
        return e.set("currentPlacement", u.placement), ce(() => B(n, e.get("triggerValue")), () => Ee(n), {
          ...u,
          defer: !0,
          onComplete(c) {
            e.set("currentPlacement", c.placement);
          }
        });
      },
      trackInteractOutside({ refs: e, scope: t, prop: n, context: r, send: o }) {
        const u = () => k(t);
        let a = !0;
        const d = (c) => fe(t).some((O) => Y(O, c));
        return ct(u, {
          type: "menu",
          defer: !0,
          exclude: [Le(t), ...Me(t)].filter(Boolean),
          onInteractOutside: n("onInteractOutside"),
          onRequestDismiss: n("onRequestDismiss"),
          onFocusOutside(c) {
            n("onFocusOutside")?.(c);
            const O = K(c.detail.originalEvent);
            if (d(O)) {
              c.preventDefault();
              return;
            }
            if (Ne(O, e.get("children"))) {
              c.preventDefault();
              return;
            }
          },
          onEscapeKeyDown(c) {
            n("onEscapeKeyDown")?.(c), r.get("isSubmenu") && c.preventDefault(), Te({ parent: e.get("parent") });
          },
          onPointerDownOutside(c) {
            n("onPointerDownOutside")?.(c);
            const O = K(c.detail.originalEvent);
            if (d(O) && c.detail.contextmenu) {
              c.preventDefault();
              return;
            }
            a = !c.detail.focusable;
          },
          onDismiss() {
            o({ type: "CLOSE", src: "interact-outside", restoreFocus: a });
          }
        });
      },
      trackPointerMove({ context: e, scope: t, send: n, refs: r }) {
        const o = r.get("parent");
        if (!o) return;
        G(o, !0);
        const u = t.getDoc();
        return Qe(u, "pointermove", (a) => {
          _t(e.get("intentPolygon"), {
            x: a.clientX,
            y: a.clientY
          }) || (n({ type: "POINTER_MOVED_AWAY_FROM_SUBMENU" }), G(o, !1));
        });
      },
      scrollToHighlightedItem({ scope: e, computed: t }) {
        const n = () => {
          if (at() === "pointer") return;
          const u = e.getById(t("highlightedId")), a = k(e);
          ht(u, { rootEl: a, block: "nearest" });
        };
        return x(() => {
          ot("virtual"), n();
        }), gt(() => k(e), {
          defer: !0,
          attributes: ["aria-activedescendant"],
          callback: n
        });
      }
    },
    actions: {
      setAnchorPoint({ context: e, event: t }) {
        e.set("anchorPoint", (n) => Je(n, t.point) ? n : t.point);
      },
      setSubmenuPlacement({ context: e, computed: t, refs: n }) {
        if (!e.get("isSubmenu")) return;
        const r = t("isRtl") ? "left-start" : "right-start";
        n.set("positioningOverride", { placement: r, gutter: 0 });
      },
      reposition({ context: e, scope: t, prop: n, event: r, refs: o }) {
        const u = () => Ee(t), a = r.point ?? e.get("anchorPoint"), d = a ? () => ({ width: 0, height: 0, ...a }) : void 0, c = {
          ...n("positioning"),
          ...o.get("positioningOverride")
        }, O = r.value ?? e.get("triggerValue");
        ce(() => B(t, O), u, {
          ...c,
          defer: !0,
          getAnchorRect: d,
          ...r.options ?? {},
          listeners: !1,
          onComplete(_) {
            e.set("currentPlacement", _.placement);
          }
        });
      },
      setOptionState({ event: e }) {
        if (!e.option) return;
        const { checked: t, onCheckedChange: n, type: r } = e.option;
        r === "radio" ? n?.(!0) : r === "checkbox" && n?.(!t);
      },
      clickHighlightedItem({ scope: e, computed: t, prop: n, context: r }) {
        const o = e.getById(t("highlightedId"));
        if (!o || o.dataset.disabled) return;
        const u = r.get("highlightedValue");
        Ze(o) ? n("navigate")?.({ value: u, node: o, href: o.href }) : queueMicrotask(() => o.click());
      },
      setIntentPolygon({ context: e, scope: t, event: n }) {
        const r = k(t), o = e.get("currentPlacement");
        if (!r || !o) return;
        const u = r.getBoundingClientRect(), a = Dt(u, o);
        if (!a) return;
        const c = Se(o) === "right" ? -5 : 5;
        e.set("intentPolygon", [{ ...n.point, x: n.point.x + c }, ...a]);
      },
      clearIntentPolygon({ context: e }) {
        e.set("intentPolygon", null);
      },
      clearAnchorPoint({ context: e }) {
        e.set("anchorPoint", null);
      },
      unlockParentOnOpen({ refs: e, context: t, scope: n }) {
        const r = e.get("parent");
        if (t.get("isSubmenu")) {
          const o = D(n);
          r?.send({ type: "HIGHLIGHTED.SUGGEST", value: o });
        }
        G(r, !1);
      },
      unlockParentOnClose({ refs: e, context: t }) {
        Gt(e.get("parent"), t.get("isSubmenu"));
      },
      setHighlightedItem({ context: e, event: t }) {
        const n = t.value || V(t.target);
        e.set("highlightedValue", n);
      },
      clearHighlightedItem({ context: e }) {
        e.set("highlightedValue", null);
      },
      focusMenu({ scope: e }) {
        x(() => {
          const t = k(e);
          ut({
            root: t,
            enabled: !Y(t, e.getActiveElement()),
            filter(r) {
              return !r.role?.startsWith("menuitem");
            }
          })?.focus({ preventScroll: !0 });
        });
      },
      highlightFirstItem({ context: e, scope: t }) {
        (k(t) ? queueMicrotask : x)(() => {
          const r = yt(t);
          r && e.set("highlightedValue", V(r));
        });
      },
      highlightLastItem({ context: e, scope: t }) {
        (k(t) ? queueMicrotask : x)(() => {
          const r = St(t);
          r && e.set("highlightedValue", V(r));
        });
      },
      highlightNextItem({ context: e, scope: t, event: n, prop: r }) {
        const o = kt(t, {
          loop: n.loop,
          value: e.get("highlightedValue"),
          loopFocus: r("loopFocus")
        });
        e.set("highlightedValue", V(o));
      },
      highlightPrevItem({ context: e, scope: t, event: n, prop: r }) {
        const o = bt(t, {
          loop: n.loop,
          value: e.get("highlightedValue"),
          loopFocus: r("loopFocus")
        });
        e.set("highlightedValue", V(o));
      },
      invokeOnSelect({ context: e, prop: t, scope: n }) {
        const r = e.get("highlightedValue");
        if (r == null) return;
        const o = Ct(n, r);
        Mt(o, r), t("onSelect")?.({ value: r });
      },
      focusTrigger({ scope: e, context: t, event: n }) {
        t.get("isSubmenu") || t.get("anchorPoint") || n.restoreFocus === !1 || queueMicrotask(() => {
          B(e, t.get("triggerValue"))?.focus({ preventScroll: !0 });
        });
      },
      highlightMatchedItem({ scope: e, context: t, event: n, refs: r }) {
        const o = Lt(e, {
          key: n.key,
          value: t.get("highlightedValue"),
          typeaheadState: r.get("typeaheadState")
        });
        o && t.set("highlightedValue", V(o));
      },
      setParentMenu({ refs: e, event: t, context: n }) {
        e.set("parent", t.value), n.set("isSubmenu", !0);
      },
      setChildMenu({ refs: e, event: t }) {
        const n = e.get("children");
        n[t.id] = t.value, e.set("children", n);
      },
      closeSiblingMenus({ refs: e, event: t, scope: n }) {
        const r = t.target;
        if (!Oe(r)) return;
        const o = r?.getAttribute("data-uid"), u = e.get("children");
        for (const a in u) {
          if (a === o) continue;
          const d = u[a], c = d.context.get("intentPolygon");
          c && t.point && Ve(c, t.point) || (k(n)?.focus({ preventScroll: !0 }), d.send({ type: "CLOSE" }));
        }
      },
      closeRootMenu({ refs: e }) {
        Te({ parent: e.get("parent") });
      },
      openSubmenu({ refs: e, scope: t, computed: n }) {
        const o = t.getById(n("highlightedId"))?.getAttribute("data-uid"), u = e.get("children");
        (o ? u[o] : null)?.send({ type: "OPEN_AUTOFOCUS" });
      },
      focusParentMenu({ refs: e }) {
        e.get("parent")?.send({ type: "FOCUS_MENU" });
      },
      setLastHighlightedItem({ context: e, event: t }) {
        e.set("lastHighlightedValue", V(t.target));
      },
      suggestHighlightedItem({ context: e, event: t }) {
        const n = t.value;
        if (n) {
          if (e.get("highlightedValue") != null) {
            e.set("lastHighlightedValue", n);
            return;
          }
          e.set("highlightedValue", n);
        }
      },
      restoreHighlightedItem({ context: e }) {
        const t = e.get("lastHighlightedValue");
        e.set("lastHighlightedValue", null), t && e.set("highlightedValue", t);
      },
      restoreParentHighlightedItem({ refs: e }) {
        e.get("parent")?.send({ type: "HIGHLIGHTED.RESTORE" });
      },
      invokeOnOpen({ prop: e }) {
        e("onOpenChange")?.({ open: !0 });
      },
      invokeOnClose({ prop: e }) {
        e("onOpenChange")?.({ open: !1 });
      },
      releaseParentRoutingLock({ refs: e, context: t }) {
        t.get("isSubmenu") && Ht(e.get("parent"));
      },
      toggleVisibility({ prop: e, event: t, send: n }) {
        n({
          type: e("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: t
        });
      },
      setTriggerValue({ context: e, event: t }) {
        t.value !== void 0 && e.set("triggerValue", t.value);
      }
    }
  }
});
const z = { value: { type: String, required: !0 }, disabled: Boolean };
function De(e, t) {
  const n = oe(e), r = oe(`${e}RadioGroup`), o = (g, m) => {
    const { handlers: p } = n.use();
    he(() => p.set(g(), m)), pt(() => p.delete(g()));
  }, u = (g, m) => mt("span", { hidden: !g, class: t.item_indicator.base }, [m]), a = S(e, "div", {
    props: { ...tt, ...et },
    emits: { ...nt, select: (g) => !0 },
    setup(g, { emit: m }) {
      const p = /* @__PURE__ */ new Map(), T = (R) => {
        p.get(R)?.(), m("select", R);
      }, { api: P, service: b } = ge(Pe, Ie, () => ({
        id: g.id,
        open: g.open,
        defaultOpen: g.defaultOpen,
        onSelect: ({ value: R }) => T(R),
        onOpenChange: ({ open: R }) => m("update:open", R)
      }));
      return n.provide({ api: P, service: b, handlers: p, onSelect: T, portal: Q(() => g.portal) }), () => ({ class: "inline-block", attrs: { id: g.id } });
    }
  }), d = S(`${e}Trigger`, "button", {
    defaults: { type: "button" },
    setup() {
      const { api: g } = n.use();
      return () => ({ attrs: e === "ContextMenu" ? g.value.getContextTriggerProps() : g.value.getTriggerProps() });
    }
  }), c = S(`${e}Item`, "div", {
    recipe: t.item,
    props: z,
    emits: { select: () => !0 },
    setup(g, { emit: m }) {
      const { api: p } = n.use();
      return o(() => g.value, () => m("select")), () => ({ attrs: p.value.getItemProps(g) });
    }
  }), O = S(`${e}CheckboxItem`, "div", {
    recipe: t.checkbox_item,
    props: { ...z, checked: rt, defaultChecked: Boolean },
    emits: { "update:checked": (g) => !0 },
    setup(g, { emit: m }) {
      const { api: p } = n.use(), T = de(g.defaultChecked), P = Q(() => g.checked ?? T.value);
      return o(() => g.value, () => {
        const b = !P.value;
        T.value = b, m("update:checked", b);
      }), (b) => ({
        attrs: p.value.getOptionItemProps({ type: "checkbox", value: g.value, disabled: g.disabled, checked: P.value }),
        children: [u(P.value, _e()), b()]
      });
    }
  }), M = S(`${e}RadioGroup`, "div", {
    props: { modelValue: String, defaultValue: String },
    emits: { "update:modelValue": (g) => !0 },
    defaults: { role: "group" },
    setup(g, { emit: m }) {
      const p = de(g.defaultValue);
      return r.provide({
        value: Q(() => g.modelValue ?? p.value),
        select(T) {
          p.value = T, m("update:modelValue", T);
        }
      }), () => ({});
    }
  }), _ = S(`${e}RadioItem`, "div", {
    recipe: t.radio_item,
    props: z,
    setup(g) {
      const { api: m } = n.use(), p = r.use();
      return o(() => g.value, () => p.select(g.value)), (T) => {
        const P = p.value.value === g.value;
        return {
          attrs: m.value.getOptionItemProps({ type: "radio", value: g.value, disabled: g.disabled, checked: P }),
          children: [u(P, we("h-4 w-4")), T()]
        };
      };
    }
  }), N = S(`${e}Sub`, "div", {
    setup() {
      const g = n.use(), { api: m, service: p } = ge(Pe, Ie, () => ({ onSelect: ({ value: T }) => g.onSelect(T) }));
      return he(() => {
        g.api.value.setChild(p), m.value.setParent(g.service);
      }), n.provide({ ...g, api: m, service: p, parent: g }), () => ({ class: "contents" });
    }
  }), W = S(`${e}SubTrigger`, "div", {
    recipe: t.sub_trigger,
    setup() {
      const { api: g, parent: m } = n.use();
      if (!m) throw new Error(`[wabi] ${e}SubTrigger must be used inside <${e}Sub>`);
      return (p) => ({
        attrs: m.api.value.getTriggerItemProps(g.value),
        children: [p(), Ge("ml-auto h-4 w-4 shrink-0")]
      });
    }
  });
  return {
    Root: a,
    Trigger: d,
    Item: c,
    CheckboxItem: O,
    RadioGroup: M,
    RadioItem: _,
    Sub: N,
    SubTrigger: W,
    Content: ie(`${e}Content`, t.content, t.positioner, n.use),
    SubContent: ie(`${e}SubContent`, t.sub_content, t.positioner, n.use),
    Label: S(`${e}Label`, "div", { recipe: t.label, defaults: { role: "none" } }),
    Separator: S(`${e}Separator`, "div", { recipe: t.separator, defaults: { role: "separator" } }),
    Shortcut: S(`${e}Shortcut`, "span", { recipe: t.shortcut })
  };
}
const {
  Root: nn,
  Trigger: rn,
  Content: on,
  Item: an,
  CheckboxItem: sn,
  RadioGroup: ln,
  RadioItem: un,
  Sub: gn,
  SubTrigger: cn,
  SubContent: dn,
  Label: hn,
  Separator: pn,
  Shortcut: mn
} = De("DropdownMenu", ve.dropdown_menu), {
  Root: En,
  Trigger: fn,
  Content: On,
  Item: Tn,
  Separator: In,
  Shortcut: Pn
} = De("ContextMenu", ve.context_menu);
export {
  fn as C,
  rn as D,
  On as a,
  Tn as b,
  Pn as c,
  In as d,
  En as e,
  on as f,
  hn as g,
  an as h,
  mn as i,
  gn as j,
  cn as k,
  dn as l,
  pn as m,
  nn as n,
  sn as o,
  ln as p,
  un as q
};
