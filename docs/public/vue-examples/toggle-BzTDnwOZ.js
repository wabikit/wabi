import { p as v, r as F } from "./part-Ca4hmpof.js";
import { c as _ } from "./context-slu4oFtD.js";
import { c as L, d as u, f as V, q as A, s as x, e as E, b as I, g as $, v as N, m as W, ax as D, P as M, R as q, x as K, a3 as H, o as P } from "./zag-BFzdLU3K.js";
import { p as X, n as z, q as Z } from "./query-Z7RvwDG0.js";
import { r as T } from "./raf-BdJpLtVt.js";
import { h as j } from "./mount-glLbWEOJ.js";
var J = L("toggle", ["root", "indicator"]), G = J.build();
function Q(e, t) {
  const { context: s, prop: a, send: r } = e, d = s.get("pressed");
  return {
    pressed: d,
    disabled: !!a("disabled"),
    setPressed(c) {
      r({ type: "PRESS.SET", value: c });
    },
    getRootProps() {
      return t.element({
        type: "button",
        ...G.root.attrs,
        disabled: a("disabled"),
        "aria-pressed": d,
        "data-state": d ? "on" : "off",
        "data-pressed": u(d),
        "data-disabled": u(a("disabled")),
        onClick(c) {
          c.defaultPrevented || a("disabled") || r({ type: "PRESS.TOGGLE" });
        }
      });
    },
    getIndicatorProps() {
      return t.element({
        ...G.indicator.attrs,
        "data-disabled": u(a("disabled")),
        "data-pressed": u(d),
        "data-state": d ? "on" : "off"
      });
    }
  };
}
var Y = V({
  props({ props: e }) {
    return {
      defaultPressed: !1,
      ...e
    };
  },
  context({ prop: e, bindable: t }) {
    return {
      pressed: t(() => ({
        value: e("pressed"),
        defaultValue: e("defaultPressed"),
        onChange(s) {
          e("onPressedChange")?.(s);
        }
      }))
    };
  },
  initialState() {
    return "idle";
  },
  on: {
    "PRESS.TOGGLE": {
      actions: ["togglePressed"]
    },
    "PRESS.SET": {
      actions: ["setPressed"]
    }
  },
  states: {
    idle: {}
  },
  implementations: {
    actions: {
      togglePressed({ context: e }) {
        e.set("pressed", !e.get("pressed"));
      },
      setPressed({ context: e, event: t }) {
        e.set("pressed", t.value);
      }
    }
  }
}), ee = L("toggle-group").parts("root", "item"), C = ee.build(), b = (e) => e.ids?.root ?? `toggle-group:${e.id}`, te = (e, t) => e.ids?.item?.(t) ?? `toggle-group:${e.id}:${t}`, B = (e) => e.getById(b(e)), m = (e) => {
  const s = `[data-ownedby='${CSS.escape(b(e))}']:not([data-disabled])`;
  return Z(B(e), s);
}, y = (e) => x(m(e)), ae = (e) => A(m(e)), se = (e, t, s) => z(m(e), t, s), oe = (e, t, s) => X(m(e), t, s);
function re(e, t) {
  const { context: s, send: a, prop: r, scope: d } = e, c = s.get("value"), g = r("disabled"), f = !r("multiple"), n = r("rovingFocus"), p = r("orientation") === "horizontal";
  function S(i) {
    const o = te(d, i.value);
    return {
      id: o,
      disabled: !!(i.disabled || g),
      pressed: !!c.includes(i.value),
      focused: s.get("focusedId") === o
    };
  }
  return {
    value: c,
    setValue(i) {
      a({ type: "VALUE.SET", value: i });
    },
    getRootProps() {
      return t.element({
        ...C.root.attrs,
        id: b(d),
        dir: r("dir"),
        role: f ? "radiogroup" : "group",
        tabIndex: s.get("isTabbingBackward") ? -1 : 0,
        "data-disabled": u(g),
        "data-orientation": r("orientation"),
        "data-focus": u(s.get("focusedId") != null),
        style: { outline: "none" },
        onMouseDown() {
          g || a({ type: "ROOT.MOUSE_DOWN" });
        },
        onFocus(i) {
          g || i.currentTarget === I(i) && (s.get("isClickFocus") || s.get("isTabbingBackward") || a({ type: "ROOT.FOCUS" }));
        },
        onBlur(i) {
          const o = i.relatedTarget;
          E(i.currentTarget, o) || g || a({ type: "ROOT.BLUR" });
        }
      });
    },
    getItemState: S,
    getItemProps(i) {
      const o = S(i), h = o.focused ? 0 : -1;
      return t.button({
        ...C.item.attrs,
        id: o.id,
        type: "button",
        "data-ownedby": b(d),
        "data-focus": u(o.focused),
        disabled: o.disabled,
        tabIndex: n ? h : void 0,
        // radio
        role: f ? "radio" : void 0,
        "aria-checked": f ? o.pressed : void 0,
        "aria-pressed": f ? void 0 : o.pressed,
        //
        "data-disabled": u(o.disabled),
        "data-orientation": r("orientation"),
        dir: r("dir"),
        "data-state": o.pressed ? "on" : "off",
        onFocus() {
          o.disabled || a({ type: "TOGGLE.FOCUS", id: o.id });
        },
        onClick(l) {
          o.disabled || (a({ type: "TOGGLE.CLICK", id: o.id, value: i.value }), N() && l.currentTarget.focus({ preventScroll: !0 }));
        },
        onKeyDown(l) {
          if (l.defaultPrevented || !E(l.currentTarget, I(l)) || o.disabled) return;
          const O = {
            Tab(w) {
              const U = w.shiftKey;
              a({ type: "TOGGLE.SHIFT_TAB", isShiftTab: U });
            },
            ArrowLeft() {
              !n || !p || a({ type: "TOGGLE.FOCUS_PREV" });
            },
            ArrowRight() {
              !n || !p || a({ type: "TOGGLE.FOCUS_NEXT" });
            },
            ArrowUp() {
              !n || p || a({ type: "TOGGLE.FOCUS_PREV" });
            },
            ArrowDown() {
              !n || p || a({ type: "TOGGLE.FOCUS_NEXT" });
            },
            Home() {
              n && a({ type: "TOGGLE.FOCUS_FIRST" });
            },
            End() {
              n && a({ type: "TOGGLE.FOCUS_LAST" });
            }
          }[$(l)];
          O && (O(l), l.key !== "Tab" && l.preventDefault());
        }
      });
    }
  };
}
var { not: k, and: ie } = K(), de = V({
  props({ props: e }) {
    return {
      defaultValue: [],
      orientation: "horizontal",
      rovingFocus: !0,
      loopFocus: !0,
      deselectable: !0,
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
        onChange(s) {
          e("onValueChange")?.({ value: s });
        }
      })),
      focusedId: t(() => ({
        defaultValue: null
      })),
      isTabbingBackward: t(() => ({
        defaultValue: !1
      })),
      isClickFocus: t(() => ({
        defaultValue: !1
      })),
      isWithinToolbar: t(() => ({
        defaultValue: !1
      }))
    };
  },
  computed: {
    currentLoopFocus: ({ context: e, prop: t }) => t("loopFocus") && !e.get("isWithinToolbar")
  },
  entry: ["checkIfWithinToolbar"],
  on: {
    "VALUE.SET": {
      actions: ["setValue"]
    },
    "TOGGLE.CLICK": {
      actions: ["setValue"]
    },
    "ROOT.MOUSE_DOWN": {
      actions: ["setClickFocus"]
    }
  },
  states: {
    idle: {
      on: {
        "ROOT.FOCUS": {
          target: "focused",
          guard: k(ie("isClickFocus", "isTabbingBackward")),
          actions: ["focusFirstToggle", "clearClickFocus"]
        },
        "TOGGLE.FOCUS": {
          target: "focused",
          actions: ["setFocusedId"]
        }
      }
    },
    focused: {
      on: {
        "ROOT.BLUR": {
          target: "idle",
          actions: ["clearIsTabbingBackward", "clearFocusedId", "clearClickFocus"]
        },
        "TOGGLE.FOCUS": {
          actions: ["setFocusedId"]
        },
        "TOGGLE.FOCUS_NEXT": {
          actions: ["focusNextToggle"]
        },
        "TOGGLE.FOCUS_PREV": {
          actions: ["focusPrevToggle"]
        },
        "TOGGLE.FOCUS_FIRST": {
          actions: ["focusFirstToggle"]
        },
        "TOGGLE.FOCUS_LAST": {
          actions: ["focusLastToggle"]
        },
        "TOGGLE.SHIFT_TAB": [
          {
            guard: k("isFirstToggleFocused"),
            target: "idle",
            actions: ["setIsTabbingBackward"]
          },
          {
            actions: ["setIsTabbingBackward"]
          }
        ]
      }
    }
  },
  implementations: {
    guards: {
      isClickFocus: ({ context: e }) => e.get("isClickFocus"),
      isTabbingBackward: ({ context: e }) => e.get("isTabbingBackward"),
      isFirstToggleFocused: ({ context: e, scope: t }) => e.get("focusedId") === y(t)?.id
    },
    actions: {
      setIsTabbingBackward({ context: e }) {
        e.set("isTabbingBackward", !0);
      },
      clearIsTabbingBackward({ context: e }) {
        e.set("isTabbingBackward", !1);
      },
      setClickFocus({ context: e }) {
        e.set("isClickFocus", !0);
      },
      clearClickFocus({ context: e }) {
        e.set("isClickFocus", !1);
      },
      checkIfWithinToolbar({ context: e, scope: t }) {
        const s = B(t)?.closest("[role=toolbar]");
        e.set("isWithinToolbar", !!s);
      },
      setFocusedId({ context: e, event: t }) {
        e.set("focusedId", t.id);
      },
      clearFocusedId({ context: e }) {
        e.set("focusedId", null);
      },
      setValue({ context: e, event: t, prop: s }) {
        W(t, ["value"]);
        let a = e.get("value");
        D(t.value) ? a = t.value : s("multiple") ? a = M(a, t.value) : a = q(a, [t.value]) && s("deselectable") ? [] : [t.value], e.set("value", a);
      },
      focusNextToggle({ context: e, scope: t, prop: s }) {
        T(() => {
          const a = e.get("focusedId");
          a && se(t, a, s("loopFocus"))?.focus({ preventScroll: !0 });
        });
      },
      focusPrevToggle({ context: e, scope: t, prop: s }) {
        T(() => {
          const a = e.get("focusedId");
          a && oe(t, a, s("loopFocus"))?.focus({ preventScroll: !0 });
        });
      },
      focusFirstToggle({ scope: e }) {
        T(() => {
          y(e)?.focus({ preventScroll: !0 });
        });
      },
      focusLastToggle({ scope: e }) {
        T(() => {
          ae(e)?.focus({ preventScroll: !0 });
        });
      }
    }
  }
});
const Te = v("Toggle", "button", {
  recipe: F.toggle.root,
  props: { modelValue: H, defaultValue: Boolean, disabled: Boolean },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: s } = P(Y, Q, () => ({
      pressed: e.modelValue,
      defaultPressed: e.defaultValue,
      disabled: e.disabled,
      onPressedChange: (a) => t("update:modelValue", a)
    }));
    return () => ({ attrs: s.value.getRootProps() });
  }
}), R = _("ToggleGroup"), be = v("ToggleGroup", "div", {
  recipe: F.toggle_group.root,
  props: {
    id: String,
    name: String,
    multiple: Boolean,
    disabled: Boolean,
    modelValue: Array,
    defaultValue: Array
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: s } = P(de, re, () => ({
      id: e.id,
      multiple: e.multiple,
      disabled: e.disabled,
      value: e.modelValue,
      defaultValue: e.defaultValue,
      onValueChange: ({ value: a }) => t("update:modelValue", a)
    }));
    return R.provide({ api: s }), (a) => ({
      attrs: s.value.getRootProps(),
      children: [
        a(),
        ...(e.name ? s.value.value : []).map((r) => j("input", { type: "hidden", name: e.multiple ? `${e.name}[]` : e.name, value: r, disabled: e.disabled }))
      ]
    });
  }
}), me = v("ToggleGroupItem", "button", {
  recipe: F.toggle_group.item,
  props: { value: { type: String, required: !0 }, disabled: Boolean },
  setup(e) {
    const { api: t } = R.use();
    return () => ({ attrs: t.value.getItemProps(e) });
  }
});
export {
  Te as T,
  me as a,
  be as b
};
