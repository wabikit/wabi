import { p as C, r as U } from "./part-cHHYRMjU.js";
import { c as M } from "./context-Dl3U5bEZ.js";
import { c as k, q as x, s as W, b as N, d as f, H as $, v as H, J as X, e as q, g as K, L as Y, k as J, R as Z, M as j, o as z } from "./zag-BZ5afQ41.js";
import { q as G, b as Q, p as ee, n as te } from "./query-Z7RvwDG0.js";
import { r as L } from "./resize-observer-CYcQZ75C.js";
import { r as p } from "./raf-BdJpLtVt.js";
import { a as ae } from "./tabbable-Cb5pn3d0.js";
import { c as re } from "./navigate-wrTrTgJD.js";
import { t as A } from "./number-Dc8z7wwU.js";
var se = k("tabs").parts("root", "list", "trigger", "content", "indicator"), V = se.build(), oe = (e) => e.ids?.root ?? `tabs:${e.id}`, I = (e) => e.ids?.list ?? `tabs:${e.id}:list`, _ = (e, t) => e.ids?.content?.(t) ?? `tabs:${e.id}:content-${t}`, v = (e, t) => e.ids?.trigger?.(t) ?? `tabs:${e.id}:trigger-${t}`, B = (e) => e.ids?.indicator ?? `tabs:${e.id}:indicator`, P = (e) => e.getById(I(e)), ne = (e, t) => e.getById(_(e, t)), R = (e, t) => t != null ? e.getById(v(e, t)) : null, S = (e) => e.getById(B(e)), T = (e) => {
  const r = `[role=tab][data-ownedby='${CSS.escape(I(e))}']:not([disabled])`;
  return G(P(e), r);
}, ie = (e) => W(T(e)), ue = (e) => x(T(e)), le = (e, t) => te(T(e), v(e, t.value), t.loopFocus), ce = (e, t) => ee(T(e), v(e, t.value), t.loopFocus), w = (e) => ({
  x: e?.offsetLeft ?? 0,
  y: e?.offsetTop ?? 0,
  width: e?.offsetWidth ?? 0,
  height: e?.offsetHeight ?? 0
}), de = (e, t) => {
  const r = Q(T(e), v(e, t));
  return w(r);
};
function ge(e, t) {
  const { state: r, send: a, context: n, prop: o, scope: u } = e, m = o("translations"), E = r.matches("focused"), d = o("orientation") === "vertical", g = o("orientation") === "horizontal", b = o("composite");
  function O(s) {
    return {
      selected: n.get("value") === s.value,
      focused: n.get("focusedValue") === s.value,
      disabled: !!s.disabled
    };
  }
  return {
    value: n.get("value"),
    focusedValue: n.get("focusedValue"),
    setValue(s) {
      a({ type: "SET_VALUE", value: s });
    },
    clearValue() {
      a({ type: "CLEAR_VALUE" });
    },
    setIndicatorRect(s) {
      const i = v(u, s);
      a({ type: "SET_INDICATOR_RECT", id: i });
    },
    syncTabIndex() {
      a({ type: "SYNC_TAB_INDEX" });
    },
    selectNext(s) {
      a({ type: "TAB_FOCUS", value: s, src: "selectNext" }), a({ type: "ARROW_NEXT", src: "selectNext" });
    },
    selectPrev(s) {
      a({ type: "TAB_FOCUS", value: s, src: "selectPrev" }), a({ type: "ARROW_PREV", src: "selectPrev" });
    },
    focus() {
      const s = n.get("value");
      s && R(u, s)?.focus();
    },
    getRootProps() {
      return t.element({
        ...V.root.attrs,
        id: oe(u),
        "data-orientation": o("orientation"),
        "data-focus": f(E),
        dir: o("dir")
      });
    },
    getListProps() {
      return t.element({
        ...V.list.attrs,
        id: I(u),
        role: "tablist",
        dir: o("dir"),
        "data-focus": f(E),
        "aria-orientation": o("orientation"),
        "data-orientation": o("orientation"),
        "aria-label": m?.listLabel,
        onKeyDown(s) {
          if (s.defaultPrevented || X(s) || !q(s.currentTarget, N(s))) return;
          const i = {
            ArrowDown() {
              g || a({ type: "ARROW_NEXT", key: "ArrowDown" });
            },
            ArrowUp() {
              g || a({ type: "ARROW_PREV", key: "ArrowUp" });
            },
            ArrowLeft() {
              d || a({ type: "ARROW_PREV", key: "ArrowLeft" });
            },
            ArrowRight() {
              d || a({ type: "ARROW_NEXT", key: "ArrowRight" });
            },
            Home() {
              a({ type: "HOME" });
            },
            End() {
              a({ type: "END" });
            }
          };
          let l = K(s, {
            dir: o("dir"),
            orientation: o("orientation")
          });
          const c = i[l];
          if (c) {
            s.preventDefault(), c(s);
            return;
          }
        }
      });
    },
    getTriggerState: O,
    getTriggerProps(s) {
      const { value: i, disabled: l } = s, c = O(s);
      return t.button({
        ...V.trigger.attrs,
        role: "tab",
        type: "button",
        disabled: l,
        dir: o("dir"),
        "data-orientation": o("orientation"),
        "data-disabled": f(l),
        "aria-disabled": l,
        "data-value": i,
        "aria-selected": c.selected,
        "data-selected": f(c.selected),
        "data-focus": f(c.focused),
        "aria-controls": c.selected ? _(u, i) : void 0,
        "data-ownedby": I(u),
        "data-ssr": f(n.get("ssr")),
        id: v(u, i),
        tabIndex: c.selected && b ? 0 : -1,
        onFocus() {
          a({ type: "TAB_FOCUS", value: i });
        },
        onBlur(y) {
          y.relatedTarget?.getAttribute("role") !== "tab" && a({ type: "TAB_BLUR" });
        },
        onClick(y) {
          y.defaultPrevented || $(y) || l || (H() && y.currentTarget.focus(), a({ type: "TAB_CLICK", value: i }));
        }
      });
    },
    getContentProps(s) {
      const { value: i } = s, l = n.get("value") === i;
      return t.element({
        ...V.content.attrs,
        dir: o("dir"),
        id: _(u, i),
        tabIndex: b ? 0 : -1,
        "aria-labelledby": v(u, i),
        role: "tabpanel",
        "data-ownedby": I(u),
        "data-selected": f(l),
        "data-orientation": o("orientation"),
        hidden: !l
      });
    },
    getIndicatorProps() {
      const s = n.get("indicatorRect"), i = n.get("animateIndicator");
      return t.element({
        id: B(u),
        ...V.indicator.attrs,
        dir: o("dir"),
        "data-orientation": o("orientation"),
        hidden: fe(s),
        onTransitionEnd(l) {
          N(l) === l.currentTarget && a({ type: "INDICATOR_TRANSITION_END" });
        },
        style: {
          "--transition-property": "left, right, top, bottom, width, height",
          "--left": A(s?.x),
          "--top": A(s?.y),
          "--width": A(s?.width),
          "--height": A(s?.height),
          position: "absolute",
          willChange: i ? "var(--transition-property)" : "auto",
          transitionProperty: i ? "var(--transition-property)" : "none",
          transitionDuration: i ? "var(--transition-duration, 150ms)" : "0ms",
          transitionTimingFunction: "var(--transition-timing-function)",
          [g ? "left" : "top"]: g ? "var(--left)" : "var(--top)"
        }
      });
    }
  };
}
var fe = (e) => e == null || e.width === 0 && e.height === 0 && e.x === 0 && e.y === 0, { createMachine: ve } = j(), pe = ve({
  props({ props: e }) {
    return {
      dir: "ltr",
      orientation: "horizontal",
      activationMode: "automatic",
      loopFocus: !0,
      composite: !0,
      navigate(t) {
        re(t.node);
      },
      defaultValue: null,
      ...e
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: e, bindable: t }) {
    return {
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        onChange(r) {
          e("onValueChange")?.({ value: r });
        }
      })),
      focusedValue: t(() => ({
        defaultValue: e("value") || e("defaultValue"),
        sync: !0,
        onChange(r) {
          e("onFocusChange")?.({ focusedValue: r });
        }
      })),
      ssr: t(() => ({ defaultValue: !0 })),
      indicatorRect: t(() => ({
        defaultValue: null
      })),
      animateIndicator: t(() => ({
        defaultValue: !1
      }))
    };
  },
  refs() {
    return {
      indicatorCleanup: null,
      prevValue: null
    };
  },
  watch({ context: e, prop: t, track: r, action: a }) {
    r([() => e.get("value")], () => {
      a(["syncIndicatorAnimation", "syncIndicatorRect", "syncTabIndex", "navigateIfNeeded"]);
    }), r([() => t("dir"), () => t("orientation")], () => {
      a(["syncIndicatorRect"]);
    });
  },
  on: {
    SET_VALUE: {
      actions: ["setValue"]
    },
    CLEAR_VALUE: {
      actions: ["clearValue"]
    },
    SET_INDICATOR_RECT: {
      actions: ["setIndicatorRect"]
    },
    SYNC_TAB_INDEX: {
      actions: ["syncTabIndex"]
    },
    INDICATOR_TRANSITION_END: {
      actions: ["clearIndicatorAnimation"]
    }
  },
  entry: ["syncPrevValue", "syncIndicatorRect", "syncTabIndex", "syncSsr"],
  exit: ["cleanupObserver"],
  states: {
    idle: {
      on: {
        TAB_FOCUS: {
          target: "focused",
          actions: ["setFocusedValue"]
        },
        TAB_CLICK: {
          target: "focused",
          actions: ["setFocusedValue", "setValue"]
        }
      }
    },
    focused: {
      on: {
        TAB_CLICK: {
          actions: ["setFocusedValue", "setValue"]
        },
        ARROW_PREV: [
          {
            guard: "selectOnFocus",
            actions: ["focusPrevTab", "selectFocusedTab"]
          },
          {
            actions: ["focusPrevTab"]
          }
        ],
        ARROW_NEXT: [
          {
            guard: "selectOnFocus",
            actions: ["focusNextTab", "selectFocusedTab"]
          },
          {
            actions: ["focusNextTab"]
          }
        ],
        HOME: [
          {
            guard: "selectOnFocus",
            actions: ["focusFirstTab", "selectFocusedTab"]
          },
          {
            actions: ["focusFirstTab"]
          }
        ],
        END: [
          {
            guard: "selectOnFocus",
            actions: ["focusLastTab", "selectFocusedTab"]
          },
          {
            actions: ["focusLastTab"]
          }
        ],
        TAB_FOCUS: {
          actions: ["setFocusedValue"]
        },
        TAB_BLUR: {
          target: "idle",
          actions: ["clearFocusedValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      selectOnFocus: ({ prop: e }) => e("activationMode") === "automatic"
    },
    actions: {
      selectFocusedTab({ context: e, prop: t }) {
        p(() => {
          const r = e.get("focusedValue");
          if (!r) return;
          const n = t("deselectable") && e.get("value") === r ? null : r;
          e.set("value", n);
        });
      },
      setFocusedValue({ context: e, event: t, flush: r }) {
        t.value != null && r(() => {
          e.set("focusedValue", t.value);
        });
      },
      clearFocusedValue({ context: e }) {
        e.set("focusedValue", null);
      },
      setValue({ context: e, event: t, prop: r }) {
        const a = r("deselectable") && e.get("value") === e.get("focusedValue");
        e.set("value", a ? null : t.value);
      },
      clearValue({ context: e }) {
        e.set("value", null);
      },
      focusFirstTab({ scope: e }) {
        p(() => {
          ie(e)?.focus();
        });
      },
      focusLastTab({ scope: e }) {
        p(() => {
          ue(e)?.focus();
        });
      },
      focusNextTab({ context: e, prop: t, scope: r, event: a }) {
        const n = a.value ?? e.get("focusedValue");
        if (!n) return;
        const o = le(r, {
          value: n,
          loopFocus: t("loopFocus")
        });
        p(() => {
          t("composite") ? o?.focus() : o?.dataset.value != null && e.set("focusedValue", o.dataset.value);
        });
      },
      focusPrevTab({ context: e, prop: t, scope: r, event: a }) {
        const n = a.value ?? e.get("focusedValue");
        if (!n) return;
        const o = ce(r, {
          value: n,
          loopFocus: t("loopFocus")
        });
        p(() => {
          t("composite") ? o?.focus() : o?.dataset.value != null && e.set("focusedValue", o.dataset.value);
        });
      },
      syncTabIndex({ context: e, scope: t }) {
        p(() => {
          const r = e.get("value");
          if (!r) return;
          const a = ne(t, r);
          if (!a) return;
          ae(a).length > 0 ? a.removeAttribute("tabindex") : a.setAttribute("tabindex", "0");
        });
      },
      cleanupObserver({ refs: e }) {
        const t = e.get("indicatorCleanup");
        t && t();
      },
      setIndicatorRect({ context: e, event: t, scope: r }) {
        const a = t.id ?? e.get("value");
        !S(r) || !a || !R(r, a) || e.set("indicatorRect", de(r, a));
      },
      syncSsr({ context: e }) {
        e.set("ssr", !1);
      },
      syncPrevValue({ context: e, refs: t }) {
        t.set("prevValue", e.get("value"));
      },
      syncIndicatorAnimation({ context: e, refs: t }) {
        const r = t.get("prevValue"), a = e.get("value"), n = r != null && a != null && r !== a;
        e.set("animateIndicator", n), t.set("prevValue", a);
      },
      clearIndicatorAnimation({ context: e }) {
        e.set("animateIndicator", !1);
      },
      syncIndicatorRect({ context: e, refs: t, scope: r }) {
        const a = t.get("indicatorCleanup");
        if (a && a(), !S(r)) return;
        const o = () => {
          const d = R(r, e.get("value"));
          if (!d) return;
          const g = w(d);
          e.set("indicatorRect", (b) => Z(b, g) ? b : g);
        };
        o();
        const u = T(r), m = P(r), E = J(
          ...u.map((d) => L.observe(d, o)),
          ...m ? [L.observe(m, o)] : []
        );
        t.set("indicatorCleanup", E);
      },
      navigateIfNeeded({ context: e, prop: t, scope: r }) {
        const a = e.get("value");
        if (!a) return;
        const n = R(r, a);
        Y(n) && t("navigate")?.({ value: a, node: n, href: n.href });
      }
    }
  }
});
const h = U.tabs, D = { value: { type: String, required: !0 } }, F = M("Tabs"), he = C("Tabs", "div", {
  recipe: h.root,
  props: {
    id: String,
    modelValue: String,
    defaultValue: String,
    variant: { type: String, default: "standard" },
    activationMode: { type: String, default: "automatic" }
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: r } = z(pe, ge, () => ({
      id: e.id,
      value: e.modelValue,
      defaultValue: e.defaultValue,
      activationMode: e.activationMode,
      onValueChange: ({ value: a }) => t("update:modelValue", a)
    }));
    return F.provide({ api: r }), () => ({ attrs: { ...r.value.getRootProps(), "data-variant": e.variant } });
  }
}), Fe = C("TabsList", "div", {
  recipe: h.list,
  setup() {
    const { api: e } = F.use();
    return () => ({ attrs: e.value.getListProps() });
  }
}), _e = C("TabsTrigger", "button", {
  recipe: h.trigger,
  props: { ...D, disabled: Boolean },
  setup(e) {
    const { api: t } = F.use();
    return () => ({ attrs: t.value.getTriggerProps(e) });
  }
}), Oe = C("TabsContent", "div", {
  recipe: h.content,
  props: D,
  setup(e) {
    const { api: t } = F.use();
    return () => ({ attrs: t.value.getContentProps(e) });
  }
});
export {
  Fe as T,
  _e as a,
  Oe as b,
  he as c
};
