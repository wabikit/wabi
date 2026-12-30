import { p as F, r as H, m as $ } from "./part-CTCpjATl.js";
import { c as B } from "./context-B_0qZMno.js";
import { c as L, b as N, d as u, v as U, i as G, f as x, x as K, o as M } from "./zag-B7VnIp7w.js";
import { i as W, t as Z } from "./index-LKi0Ba-a.js";
import { q as j } from "./query-Z7RvwDG0.js";
import { a as J, t as Q } from "./form-CqvJD_D7.js";
import { r as X } from "./resize-observer-GoxbLb58.js";
import { h as g, d as Y, c as z, w as p, u as V, r as ee, o as te, a as C, b as S } from "./mount-I33Pyruv.js";
import { v as ae } from "./visually-hidden-D4zWbAmo.js";
import { t as I } from "./number-Dc8z7wwU.js";
var ie = L("radio-group").parts(
  "root",
  "label",
  "item",
  "itemText",
  "itemControl",
  "indicator"
), c = ie.build(), b = (e) => e.ids?.root ?? `radio-group:${e.id}`, _ = (e) => e.ids?.label ?? `radio-group:${e.id}:label`, O = (e, t) => e.ids?.item?.(t) ?? `radio-group:${e.id}:radio:${t}`, R = (e, t) => e.ids?.itemHiddenInput?.(t) ?? `radio-group:${e.id}:radio:input:${t}`, re = (e, t) => e.ids?.itemControl?.(t) ?? `radio-group:${e.id}:radio:control:${t}`, P = (e, t) => e.ids?.itemLabel?.(t) ?? `radio-group:${e.id}:radio:label:${t}`, w = (e) => e.ids?.indicator ?? `radio-group:${e.id}:indicator`, h = (e) => e.getById(b(e)), ne = (e, t) => e.getById(R(e, t)), oe = (e) => e.getById(w(e)), le = (e) => h(e)?.querySelector("input:not(:disabled)"), de = (e) => h(e)?.querySelector("input:not(:disabled):checked"), D = (e) => {
  const r = `input[type=radio][data-ownedby='${CSS.escape(b(e))}']:not([disabled])`;
  return j(h(e), r);
}, ue = (e, t) => {
  if (t)
    return e.getById(O(e, t));
}, se = (e) => ({
  x: e?.offsetLeft ?? 0,
  y: e?.offsetTop ?? 0,
  width: e?.offsetWidth ?? 0,
  height: e?.offsetHeight ?? 0
});
function ce(e, t) {
  const { context: r, send: i, computed: s, prop: n, scope: d } = e, v = s("isDisabled"), E = n("invalid"), m = n("readOnly");
  function f(a) {
    return {
      value: a.value,
      invalid: !!a.invalid || !!E,
      disabled: !!a.disabled || v,
      checked: r.get("value") === a.value,
      focused: r.get("focusedValue") === a.value,
      focusVisible: r.get("focusVisibleValue") === a.value,
      hovered: r.get("hoveredValue") === a.value,
      active: r.get("activeValue") === a.value
    };
  }
  function T(a) {
    const o = f(a);
    return {
      "data-focus": u(o.focused),
      "data-focus-visible": u(o.focusVisible),
      "data-disabled": u(o.disabled),
      "data-readonly": u(m),
      "data-state": o.checked ? "checked" : "unchecked",
      "data-hover": u(o.hovered),
      "data-invalid": u(o.invalid),
      "data-orientation": n("orientation"),
      "data-ssr": u(r.get("ssr"))
    };
  }
  const A = () => {
    (de(d) ?? le(d))?.focus();
  };
  return {
    focus: A,
    value: r.get("value"),
    setValue(a) {
      i({ type: "SET_VALUE", value: a, isTrusted: !1 });
    },
    clearValue() {
      i({ type: "SET_VALUE", value: null, isTrusted: !1 });
    },
    getRootProps() {
      return t.element({
        ...c.root.attrs,
        role: "radiogroup",
        id: b(d),
        "aria-labelledby": _(d),
        "aria-required": n("required") || void 0,
        "aria-disabled": v || void 0,
        "aria-readonly": m || void 0,
        "data-orientation": n("orientation"),
        "data-disabled": u(v),
        "data-invalid": u(E),
        "data-required": u(n("required")),
        "aria-orientation": n("orientation"),
        dir: n("dir"),
        style: {
          position: "relative"
        }
      });
    },
    getLabelProps() {
      return t.element({
        ...c.label.attrs,
        dir: n("dir"),
        "data-orientation": n("orientation"),
        "data-disabled": u(v),
        "data-invalid": u(E),
        "data-required": u(n("required")),
        id: _(d),
        onClick: A
      });
    },
    getItemState: f,
    getItemProps(a) {
      const o = f(a);
      return t.label({
        ...c.item.attrs,
        dir: n("dir"),
        id: O(d, a.value),
        htmlFor: R(d, a.value),
        ...T(a),
        onPointerMove() {
          o.disabled || o.hovered || i({ type: "SET_HOVERED", value: a.value, hovered: !0 });
        },
        onPointerLeave() {
          o.disabled || i({ type: "SET_HOVERED", value: null });
        },
        onPointerDown(l) {
          o.disabled || G(l) && (o.focused && l.pointerType === "mouse" && l.preventDefault(), i({ type: "SET_ACTIVE", value: a.value, active: !0 }));
        },
        onPointerUp() {
          o.disabled || i({ type: "SET_ACTIVE", value: null });
        },
        onClick() {
          !o.disabled && U() && ne(d, a.value)?.focus();
        }
      });
    },
    getItemTextProps(a) {
      return t.element({
        ...c.itemText.attrs,
        dir: n("dir"),
        id: P(d, a.value),
        ...T(a)
      });
    },
    getItemControlProps(a) {
      const o = f(a);
      return t.element({
        ...c.itemControl.attrs,
        dir: n("dir"),
        id: re(d, a.value),
        "data-active": u(o.active),
        "aria-hidden": !0,
        ...T(a)
      });
    },
    getItemHiddenInputProps(a) {
      const o = f(a);
      return t.input({
        "data-ownedby": b(d),
        id: R(d, a.value),
        type: "radio",
        name: n("name") || n("id"),
        form: n("form"),
        value: a.value,
        required: n("required"),
        "aria-labelledby": P(d, a.value),
        "aria-invalid": o.invalid || void 0,
        onClick(l) {
          if (m) {
            l.preventDefault();
            return;
          }
          l.currentTarget.checked && i({ type: "SET_VALUE", value: a.value, isTrusted: !0 });
        },
        onBlur() {
          i({ type: "SET_FOCUSED", value: null, focused: !1, focusVisible: !1 });
        },
        onFocus() {
          const l = W();
          i({ type: "SET_FOCUSED", value: a.value, focused: !0, focusVisible: l });
        },
        onKeyDown(l) {
          l.defaultPrevented || l.key === " " && i({ type: "SET_ACTIVE", value: a.value, active: !0 });
        },
        onKeyUp(l) {
          l.defaultPrevented || l.key === " " && i({ type: "SET_ACTIVE", value: null });
        },
        disabled: o.disabled || m,
        defaultChecked: o.checked,
        style: ae
      });
    },
    getIndicatorProps() {
      const a = r.get("indicatorRect"), o = r.get("animateIndicator");
      return t.element({
        id: w(d),
        ...c.indicator.attrs,
        dir: n("dir"),
        hidden: r.get("value") == null || ve(a),
        "data-disabled": u(v),
        "data-orientation": n("orientation"),
        onTransitionEnd(l) {
          N(l) === l.currentTarget && i({ type: "INDICATOR_TRANSITION_END" });
        },
        style: {
          "--transition-property": "left, top, width, height",
          "--left": I(a?.x),
          "--top": I(a?.y),
          "--width": I(a?.width),
          "--height": I(a?.height),
          position: "absolute",
          willChange: o ? "var(--transition-property)" : "auto",
          transitionProperty: o ? "var(--transition-property)" : "none",
          transitionDuration: o ? "var(--transition-duration, 150ms)" : "0ms",
          transitionTimingFunction: "var(--transition-timing-function)",
          [n("orientation") === "horizontal" ? "left" : "top"]: n("orientation") === "horizontal" ? "var(--left)" : "var(--top)"
        }
      });
    }
  };
}
var ve = (e) => e == null || e.width === 0 && e.height === 0 && e.x === 0 && e.y === 0, { not: fe } = K(), me = x({
  props({ props: e }) {
    return {
      orientation: "vertical",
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
      activeValue: t(() => ({
        defaultValue: null
      })),
      focusedValue: t(() => ({
        defaultValue: null
      })),
      focusVisibleValue: t(() => ({
        defaultValue: null
      })),
      hoveredValue: t(() => ({
        defaultValue: null
      })),
      indicatorRect: t(() => ({
        defaultValue: null
      })),
      animateIndicator: t(() => ({
        defaultValue: !1
      })),
      fieldsetDisabled: t(() => ({
        defaultValue: !1
      })),
      ssr: t(() => ({
        defaultValue: !0
      }))
    };
  },
  refs() {
    return {
      indicatorCleanup: null,
      focusVisibleValue: null,
      prevValue: null
    };
  },
  computed: {
    isDisabled: ({ prop: e, context: t }) => !!e("disabled") || t.get("fieldsetDisabled")
  },
  entry: ["syncPrevValue", "syncIndicatorRect", "syncSsr"],
  exit: ["cleanupObserver"],
  effects: ["trackFormControlState", "trackFocusVisible"],
  watch({ track: e, action: t, context: r }) {
    e([() => r.get("value")], () => {
      t(["syncIndicatorAnimation", "syncIndicatorRect", "syncInputElements"]);
    });
  },
  on: {
    SET_VALUE: [
      {
        guard: fe("isTrusted"),
        actions: ["setValue", "dispatchChangeEvent"]
      },
      {
        actions: ["setValue"]
      }
    ],
    SET_HOVERED: {
      actions: ["setHovered"]
    },
    SET_ACTIVE: {
      actions: ["setActive"]
    },
    SET_FOCUSED: {
      actions: ["setFocused"]
    },
    INDICATOR_TRANSITION_END: {
      actions: ["clearIndicatorAnimation"]
    }
  },
  states: {
    idle: {}
  },
  implementations: {
    guards: {
      isTrusted: ({ event: e }) => !!e.isTrusted
    },
    effects: {
      trackFormControlState({ context: e, scope: t }) {
        return Q(h(t), {
          onFieldsetDisabledChange(r) {
            e.set("fieldsetDisabled", r);
          },
          onFormReset() {
            e.set("value", e.initial("value"));
          }
        });
      },
      trackFocusVisible({ scope: e }) {
        return Z({ root: e.getRootNode?.() });
      }
    },
    actions: {
      setValue({ context: e, event: t }) {
        e.set("value", t.value);
      },
      setHovered({ context: e, event: t }) {
        e.set("hoveredValue", t.value);
      },
      setActive({ context: e, event: t }) {
        e.set("activeValue", t.value);
      },
      setFocused({ context: e, event: t }) {
        e.set("focusedValue", t.value);
        const r = t.value != null && t.focusVisible ? t.value : null;
        e.set("focusVisibleValue", r);
      },
      syncPrevValue({ context: e, refs: t }) {
        t.set("prevValue", e.get("value"));
      },
      syncIndicatorAnimation({ context: e, refs: t }) {
        const r = t.get("prevValue"), i = e.get("value"), s = r != null && i != null && r !== i;
        e.set("animateIndicator", s), t.set("prevValue", i);
      },
      clearIndicatorAnimation({ context: e }) {
        e.set("animateIndicator", !1);
      },
      syncInputElements({ context: e, scope: t }) {
        D(t).forEach((i) => {
          i.checked = i.value === e.get("value");
        });
      },
      cleanupObserver({ refs: e }) {
        e.get("indicatorCleanup")?.();
      },
      syncSsr({ context: e }) {
        e.set("ssr", !1);
      },
      syncIndicatorRect({ context: e, scope: t, refs: r }) {
        if (r.get("indicatorCleanup")?.(), !oe(t)) return;
        const i = e.get("value"), s = ue(t, i);
        if (i == null || !s) {
          e.set("indicatorRect", null);
          return;
        }
        const n = () => {
          e.set("indicatorRect", se(s));
        };
        n();
        const d = X.observe(s, n);
        r.set("indicatorCleanup", d);
      },
      dispatchChangeEvent({ context: e, scope: t }) {
        D(t).forEach((i) => {
          const s = i.value === e.get("value");
          s !== i.checked && J(i, { checked: s });
        });
      }
    }
  }
});
const y = H.radio_group, q = B("RadioGroup"), ge = F("RadioGroup", "div", {
  recipe: y.root,
  props: { id: String, name: String, modelValue: String, defaultValue: String, disabled: Boolean },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: r } = M(me, ce, () => ({
      id: e.id,
      name: e.name,
      value: e.modelValue,
      defaultValue: e.defaultValue,
      disabled: e.disabled,
      onValueChange: ({ value: i }) => t("update:modelValue", i ?? "")
    }));
    return q.provide({ api: r }), () => ({ attrs: r.value.getRootProps() });
  }
}), k = F("RadioGroupItem", "label", {
  recipe: y.item,
  props: { value: { type: String, required: !0 }, disabled: Boolean },
  setup(e) {
    const { api: t } = q.use();
    return (r) => {
      const { checked: i } = t.value.getItemState(e);
      return {
        attrs: t.value.getItemProps(e),
        children: [
          g("input", t.value.getItemHiddenInputProps(e)),
          g("span", $(t.value.getItemControlProps(e), { class: y.control.base }), [
            g("span", { "data-state": i ? "checked" : "unchecked", class: y.indicator.base })
          ]),
          g("span", t.value.getItemTextProps(e), r())
        ]
      };
    };
  }
}), ke = /* @__PURE__ */ Y({
  __name: "basic",
  setup(e) {
    const t = ee("free");
    return (r, i) => (te(), z(V(ge), {
      modelValue: t.value,
      "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
      name: "plan",
      "aria-label": "Plan"
    }, {
      default: p(() => [
        C(V(k), { value: "free" }, {
          default: p(() => [...i[1] || (i[1] = [
            S("Free", -1)
          ])]),
          _: 1
        }),
        C(V(k), { value: "pro" }, {
          default: p(() => [...i[2] || (i[2] = [
            S("Pro", -1)
          ])]),
          _: 1
        }),
        C(V(k), {
          value: "team",
          disabled: ""
        }, {
          default: p(() => [...i[3] || (i[3] = [
            S("Team", -1)
          ])]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  ke as default
};
