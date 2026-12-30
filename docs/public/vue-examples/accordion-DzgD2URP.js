import { p as b, r as x } from "./part-cHHYRMjU.js";
import { c as H } from "./context-Dl3U5bEZ.js";
import { b as q } from "./icons-UwCTIi5e.js";
import { s as K, a as X, v as U } from "./overlay-CFxu53wq.js";
import { c as D, q as _, s as j, g as Z, v as J, d as p, f as W, w as Q, j as Y, r as ee, x as te, b as B, o as M, y as ae, z as ne } from "./zag-BZ5afQ41.js";
import { h as A } from "./mount-DUhP2Rd4.js";
import { p as oe, n as ie, q as re } from "./query-Z7RvwDG0.js";
import { r as G, n as se } from "./raf-BdJpLtVt.js";
import { o as le } from "./mutation-observer-CTEZUOeE.js";
import { g as F } from "./computed-style-SatBWoSa.js";
import { g as de } from "./tabbable-Cb5pn3d0.js";
import { t as m } from "./number-Dc8z7wwU.js";
var ce = D("accordion").parts("root", "item", "itemTrigger", "itemContent", "itemIndicator"), h = ce.build(), S = (e) => e.ids?.root ?? `accordion:${e.id}`, ue = (e, t) => e.ids?.item?.(t) ?? `accordion:${e.id}:item:${t}`, N = (e, t) => e.ids?.itemContent?.(t) ?? `accordion:${e.id}:content:${t}`, R = (e, t) => e.ids?.itemTrigger?.(t) ?? `accordion:${e.id}:trigger:${t}`, pe = (e) => e.getById(S(e)), P = (e) => {
  const a = `[data-controls][data-ownedby='${CSS.escape(S(e))}']:not([disabled])`;
  return re(pe(e), a);
}, ge = (e) => j(P(e)), me = (e) => _(P(e)), fe = (e, t) => ie(P(e), R(e, t)), ve = (e, t) => oe(P(e), R(e, t));
function be(e, t) {
  const { send: a, context: i, prop: n, scope: r, computed: l } = e, c = i.get("focusedValue"), d = i.get("value"), f = n("multiple");
  function T(s) {
    let o = s;
    !f && o.length > 1 && (o = [o[0]]), a({ type: "VALUE.SET", value: o });
  }
  function v(s) {
    return {
      expanded: d.includes(s.value),
      focused: c === s.value,
      disabled: !!(s.disabled ?? n("disabled"))
    };
  }
  return {
    focusedValue: c,
    value: d,
    setValue: T,
    getItemState: v,
    getRootProps() {
      return t.element({
        ...h.root.attrs,
        dir: n("dir"),
        id: S(r),
        "data-orientation": n("orientation")
      });
    },
    getItemProps(s) {
      const o = v(s);
      return t.element({
        ...h.item.attrs,
        dir: n("dir"),
        id: ue(r, s.value),
        "data-state": o.expanded ? "open" : "closed",
        "data-focus": p(o.focused),
        "data-disabled": p(o.disabled),
        "data-orientation": n("orientation")
      });
    },
    getItemContentProps(s) {
      const o = v(s);
      return t.element({
        ...h.itemContent.attrs,
        dir: n("dir"),
        role: "region",
        id: N(r, s.value),
        "aria-labelledby": R(r, s.value),
        hidden: !o.expanded,
        "data-state": o.expanded ? "open" : "closed",
        "data-disabled": p(o.disabled),
        "data-focus": p(o.focused),
        "data-orientation": n("orientation")
      });
    },
    getItemIndicatorProps(s) {
      const o = v(s);
      return t.element({
        ...h.itemIndicator.attrs,
        dir: n("dir"),
        "aria-hidden": !0,
        "data-state": o.expanded ? "open" : "closed",
        "data-disabled": p(o.disabled),
        "data-focus": p(o.focused),
        "data-orientation": n("orientation")
      });
    },
    getItemTriggerProps(s) {
      const { value: o } = s, u = v(s);
      return t.button({
        ...h.itemTrigger.attrs,
        type: "button",
        dir: n("dir"),
        id: R(r, o),
        "aria-controls": N(r, o),
        "data-controls": N(r, o),
        "aria-expanded": u.expanded,
        disabled: u.disabled,
        "data-orientation": n("orientation"),
        "data-state": u.expanded ? "open" : "closed",
        "data-focus": p(u.focused),
        "data-ownedby": S(r),
        onFocus() {
          u.disabled || a({ type: "TRIGGER.FOCUS", value: o });
        },
        onBlur() {
          u.disabled || a({ type: "TRIGGER.BLUR" });
        },
        onClick(g) {
          u.disabled || (J() && g.currentTarget.focus(), a({ type: "TRIGGER.CLICK", value: o }));
        },
        onKeyDown(g) {
          if (g.defaultPrevented || u.disabled) return;
          const y = {
            ArrowDown() {
              l("isHorizontal") || a({ type: "GOTO.NEXT", value: o });
            },
            ArrowUp() {
              l("isHorizontal") || a({ type: "GOTO.PREV", value: o });
            },
            ArrowRight() {
              l("isHorizontal") && a({ type: "GOTO.NEXT", value: o });
            },
            ArrowLeft() {
              l("isHorizontal") && a({ type: "GOTO.PREV", value: o });
            },
            Home() {
              a({ type: "GOTO.FIRST", value: o });
            },
            End() {
              a({ type: "GOTO.LAST", value: o });
            }
          }, E = Z(g, {
            dir: n("dir"),
            orientation: n("orientation")
          }), I = y[E];
          I && (I(g), g.preventDefault());
        }
      });
    }
  };
}
var { and: he, not: Ce } = te(), Te = W({
  props({ props: e }) {
    return {
      collapsible: !1,
      multiple: !1,
      orientation: "vertical",
      defaultValue: [],
      ...e
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: e, bindable: t }) {
    return {
      focusedValue: t(() => ({
        defaultValue: null,
        sync: !0,
        onChange(a) {
          e("onFocusChange")?.({ value: a });
        }
      })),
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        onChange(a) {
          e("onValueChange")?.({ value: a });
        }
      }))
    };
  },
  computed: {
    isHorizontal: ({ prop: e }) => e("orientation") === "horizontal"
  },
  on: {
    "VALUE.SET": {
      actions: ["setValue"]
    }
  },
  states: {
    idle: {
      on: {
        "TRIGGER.FOCUS": {
          target: "focused",
          actions: ["setFocusedValue"]
        }
      }
    },
    focused: {
      on: {
        "GOTO.NEXT": {
          actions: ["focusNextTrigger"]
        },
        "GOTO.PREV": {
          actions: ["focusPrevTrigger"]
        },
        "TRIGGER.CLICK": [
          {
            guard: he("isExpanded", "canToggle"),
            actions: ["collapse"]
          },
          {
            guard: Ce("isExpanded"),
            actions: ["expand"]
          }
        ],
        "GOTO.FIRST": {
          actions: ["focusFirstTrigger"]
        },
        "GOTO.LAST": {
          actions: ["focusLastTrigger"]
        },
        "TRIGGER.BLUR": {
          target: "idle",
          actions: ["clearFocusedValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      canToggle: ({ prop: e }) => !!e("collapsible") || !!e("multiple"),
      isExpanded: ({ context: e, event: t }) => e.get("value").includes(t.value)
    },
    actions: {
      collapse({ context: e, prop: t, event: a }) {
        const i = t("multiple") ? ee(e.get("value"), a.value) : [];
        e.set("value", i);
      },
      expand({ context: e, prop: t, event: a }) {
        const i = t("multiple") ? Y(e.get("value"), a.value) : [a.value];
        e.set("value", i);
      },
      focusFirstTrigger({ scope: e }) {
        ge(e)?.focus();
      },
      focusLastTrigger({ scope: e }) {
        me(e)?.focus();
      },
      focusNextTrigger({ context: e, scope: t }) {
        const a = e.get("focusedValue");
        if (!a) return;
        fe(t, a)?.focus();
      },
      focusPrevTrigger({ context: e, scope: t }) {
        const a = e.get("focusedValue");
        if (!a) return;
        ve(t, a)?.focus();
      },
      setFocusedValue({ context: e, event: t }) {
        e.set("focusedValue", t.value);
      },
      clearFocusedValue({ context: e }) {
        e.set("focusedValue", null);
      },
      setValue({ context: e, event: t }) {
        e.set("value", t.value);
      },
      coarseValue({ context: e, prop: t }) {
        !t("multiple") && e.get("value").length > 1 && (Q("The value of accordion should be a single value when multiple is false."), e.set("value", [e.get("value")[0]]));
      }
    }
  }
}), ye = D("collapsible").parts("root", "trigger", "content", "indicator"), V = ye.build(), Ee = (e) => e.ids?.root ?? `collapsible:${e.id}`, $ = (e) => e.ids?.content ?? `collapsible:${e.id}:content`, Ie = (e) => e.ids?.trigger ?? `collapsible:${e.id}:trigger`, C = (e) => e.getById($(e));
function Oe(e, t) {
  const { state: a, send: i, context: n, scope: r, prop: l } = e, c = a.matches("open") || a.matches("closing"), d = a.matches("open"), f = a.matches("closed"), { width: T, height: v } = n.get("size"), s = !!l("disabled"), o = l("collapsedHeight"), u = l("collapsedWidth"), g = o != null, y = u != null, E = g || y, I = !n.get("initial") && d;
  return {
    disabled: s,
    visible: c,
    open: d,
    measureSize() {
      i({ type: "size.measure" });
    },
    setOpen(O) {
      a.matches("open") !== O && i({ type: O ? "open" : "close" });
    },
    getRootProps() {
      return t.element({
        ...V.root.attrs,
        "data-state": d ? "open" : "closed",
        dir: l("dir"),
        id: Ee(r)
      });
    },
    getContentProps() {
      return t.element({
        ...V.content.attrs,
        id: $(r),
        "data-collapsible": "",
        "data-state": I ? void 0 : d ? "open" : "closed",
        "data-disabled": p(s),
        "data-has-collapsed-size": p(E),
        hidden: !c && !E,
        dir: l("dir"),
        style: {
          "--height": m(v),
          "--width": m(T),
          "--collapsed-height": m(o),
          "--collapsed-width": m(u),
          ...f && g && {
            overflow: "hidden",
            minHeight: m(o),
            maxHeight: m(o)
          },
          ...f && y && {
            overflow: "hidden",
            minWidth: m(u),
            maxWidth: m(u)
          }
        }
      });
    },
    getTriggerProps() {
      return t.element({
        ...V.trigger.attrs,
        id: Ie(r),
        dir: l("dir"),
        type: "button",
        "data-state": d ? "open" : "closed",
        "data-disabled": p(s),
        "aria-controls": $(r),
        "aria-expanded": c || !1,
        onClick(O) {
          O.defaultPrevented || s || i({ type: d ? "close" : "open" });
        }
      });
    },
    getIndicatorProps() {
      return t.element({
        ...V.indicator.attrs,
        dir: l("dir"),
        "data-state": d ? "open" : "closed",
        "data-disabled": p(s)
      });
    }
  };
}
var Ve = W({
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open" : "closed";
  },
  context({ bindable: e }) {
    return {
      size: e(() => ({
        defaultValue: { height: 0, width: 0 },
        sync: !0
      })),
      initial: e(() => ({
        defaultValue: !1
      }))
    };
  },
  refs() {
    return {
      cleanup: void 0,
      stylesRef: void 0
    };
  },
  watch({ track: e, prop: t, action: a }) {
    e([() => t("open")], () => {
      a(["setInitial", "computeSize", "toggleVisibility"]);
    });
  },
  exit: ["cleanupNode"],
  states: {
    closed: {
      effects: ["trackTabbableElements"],
      on: {
        "controlled.open": {
          target: "open"
        },
        open: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitial", "computeSize", "invokeOnOpen"]
          }
        ]
      }
    },
    closing: {
      effects: ["trackExitAnimation"],
      on: {
        "controlled.close": {
          target: "closed"
        },
        "controlled.open": {
          target: "open"
        },
        open: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitial", "invokeOnOpen"]
          }
        ],
        close: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnExitComplete"]
          },
          {
            target: "closed",
            actions: ["setInitial", "computeSize", "invokeOnExitComplete"]
          }
        ],
        "animation.end": {
          target: "closed",
          actions: ["invokeOnExitComplete", "clearInitial"]
        }
      }
    },
    open: {
      effects: ["trackEnterAnimation"],
      on: {
        "controlled.close": {
          target: "closing"
        },
        close: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closing",
            actions: ["setInitial", "computeSize", "invokeOnClose"]
          }
        ],
        "size.measure": {
          actions: ["measureSize"]
        },
        "animation.end": {
          actions: ["clearInitial"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isOpenControlled: ({ prop: e }) => e("open") != null
    },
    effects: {
      trackEnterAnimation: ({ send: e, scope: t }) => {
        let a;
        const i = G(() => {
          const n = C(t);
          if (!n) return;
          const r = F(n).animationName;
          if (!r || r === "none") {
            e({ type: "animation.end" });
            return;
          }
          const c = (d) => {
            B(d) === n && e({ type: "animation.end" });
          };
          n.addEventListener("animationend", c), a = () => {
            n.removeEventListener("animationend", c);
          };
        });
        return () => {
          i(), a?.();
        };
      },
      trackExitAnimation: ({ send: e, scope: t }) => {
        let a;
        const i = G(() => {
          const n = C(t);
          if (!n) return;
          const r = F(n).animationName;
          if (!r || r === "none") {
            e({ type: "animation.end" });
            return;
          }
          const c = (f) => {
            B(f) === n && e({ type: "animation.end" });
          };
          n.addEventListener("animationend", c);
          const d = K(n, {
            animationFillMode: "forwards"
          });
          a = () => {
            n.removeEventListener("animationend", c), se(() => d());
          };
        });
        return () => {
          i(), a?.();
        };
      },
      trackTabbableElements: ({ scope: e, prop: t }) => {
        if (!t("collapsedHeight") && !t("collapsedWidth")) return;
        const a = C(e);
        if (!a) return;
        const i = () => {
          const c = de(a).map((d) => X(d, "inert", ""));
          return () => {
            c.forEach((d) => d());
          };
        };
        let n = i();
        const r = le(a, {
          callback() {
            n(), n = i();
          }
        });
        return () => {
          n(), r();
        };
      }
    },
    actions: {
      setInitial: ({ context: e, flush: t }) => {
        t(() => {
          e.set("initial", !0);
        });
      },
      clearInitial: ({ context: e }) => {
        e.set("initial", !1);
      },
      cleanupNode: ({ refs: e }) => {
        e.set("stylesRef", null);
      },
      measureSize: ({ context: e, scope: t }) => {
        const a = C(t);
        if (!a) return;
        const { height: i, width: n } = a.getBoundingClientRect();
        e.set("size", { height: i, width: n });
      },
      computeSize: ({ refs: e, scope: t, context: a }) => {
        e.get("cleanup")?.();
        const i = G(() => {
          const n = C(t);
          if (!n) return;
          const r = n.hidden;
          n.style.animationName = "none", n.style.animationDuration = "0s", n.hidden = !1;
          const l = n.getBoundingClientRect();
          a.set("size", { height: l.height, width: l.width }), a.get("initial") && (n.style.animationName = "", n.style.animationDuration = ""), n.hidden = r;
        });
        e.set("cleanup", i);
      },
      invokeOnOpen: ({ prop: e }) => {
        e("onOpenChange")?.({ open: !0 });
      },
      invokeOnClose: ({ prop: e }) => {
        e("onOpenChange")?.({ open: !1 });
      },
      invokeOnExitComplete: ({ prop: e }) => {
        e("onExitComplete")?.();
      },
      toggleVisibility: ({ prop: e, send: t }) => {
        t({ type: e("open") ? "controlled.open" : "controlled.close" });
      }
    }
  }
});
const w = x.accordion, z = { value: { type: String, required: !0 } }, k = H("Accordion"), Fe = b("Accordion", "div", {
  props: {
    id: String,
    modelValue: Array,
    defaultValue: Array,
    multiple: Boolean,
    collapsible: { type: Boolean, default: !0 },
    disabled: Boolean
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: a } = M(Te, be, () => ({
      id: e.id,
      value: e.modelValue,
      defaultValue: e.defaultValue,
      multiple: e.multiple,
      collapsible: e.collapsible,
      disabled: e.disabled,
      onValueChange: ({ value: i }) => t("update:modelValue", i)
    }));
    return k.provide({ api: a }), () => ({ attrs: a.value.getRootProps() });
  }
}), He = b("AccordionItem", "div", {
  recipe: w.item,
  props: z,
  setup(e) {
    const { api: t } = k.use();
    return () => ({ attrs: t.value.getItemProps(e) });
  }
}), Ue = b("AccordionTrigger", "button", {
  recipe: w.trigger,
  props: {
    ...z,
    /** Heading level, 1 to 6. */
    level: { type: Number, default: 3 }
  },
  setup(e) {
    const { api: t } = k.use();
    return (a) => ({
      attrs: t.value.getItemTriggerProps({ value: e.value }),
      children: [a(), q(w.trigger_icon.base)],
      wrap: (i) => A(`h${Math.min(6, Math.max(1, e.level))}`, { class: "flex" }, [i])
    });
  }
}), De = b("AccordionContent", "div", {
  recipe: w.content,
  props: z,
  setup(e) {
    const { api: t } = k.use();
    return (a) => ({
      attrs: { ...t.value.getItemContentProps(e), ...U(t.value.value.includes(e.value)) },
      children: [A("div", { class: "overflow-hidden" }, [A("div", { class: "pb-4 pt-0" }, a())])]
    });
  }
}), L = H("Collapsible"), We = b("Collapsible", "div", {
  recipe: x.collapsible.root,
  props: { ...ae, disabled: Boolean },
  emits: ne,
  setup(e, { emit: t }) {
    const { api: a } = M(Ve, Oe, () => ({
      id: e.id,
      open: e.open,
      defaultOpen: e.defaultOpen,
      disabled: e.disabled,
      onOpenChange: ({ open: i }) => t("update:open", i)
    }));
    return L.provide({ api: a }), (i) => ({ attrs: a.value.getRootProps(), children: i({ isOpen: a.value.open }) });
  }
}), Me = b("CollapsibleTrigger", "button", {
  recipe: x.collapsible.trigger,
  setup() {
    const { api: e } = L.use();
    return () => ({ attrs: e.value.getTriggerProps() });
  }
}), qe = b("CollapsibleContent", "div", {
  recipe: x.collapsible.content,
  setup() {
    const { api: e } = L.use();
    return (t) => ({
      attrs: { ...e.value.getContentProps(), ...U(e.value.open) },
      children: [A("div", { class: "overflow-hidden" }, t())]
    });
  }
});
export {
  He as A,
  Me as C,
  Ue as a,
  De as b,
  Fe as c,
  qe as d,
  We as e
};
