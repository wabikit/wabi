import { p as A, r as M, m, c as _ } from "./part-aaveuBUz.js";
import { e as le } from "./icons-avLY0XWm.js";
import { a6 as I, X as ue, h as C, aj as H, ad as he, b as q, e as fe, C as ke, c as j, d as c, f as U, x as W, v as pe, o as Z, a3 as ve } from "./zag-CGtGYbAA.js";
import { i as J, t as Q } from "./index-Cy_weEe1.js";
import { a as Y, b as z, t as ee } from "./form-DP8__WXB.js";
import { h as p } from "./mount-C9wA9Bgj.js";
import { v as te } from "./visually-hidden-D4zWbAmo.js";
function ae(e) {
  const {
    pointerNode: t,
    keyboardNode: a = t,
    onPress: s,
    onPressStart: r,
    onPressEnd: o,
    isValidKey: d = (n) => n.key === "Enter"
  } = e;
  if (!t) return I;
  const i = ue(t);
  let g = I, h = I, v = I;
  const k = (n) => ({
    point: ke(n),
    event: n
  });
  function E(n) {
    r?.(k(n));
  }
  function u(n) {
    o?.(k(n));
  }
  const y = C(t, "pointerdown", (n) => {
    h();
    const F = C(i, "pointerup", (b) => {
      const L = q(b);
      fe(t, L) ? s?.(k(b)) : o?.(k(b));
    }, { passive: !s, once: !0 }), N = C(i, "pointercancel", u, {
      passive: !o,
      once: !0
    });
    h = H(F, N), he(a) && n.pointerType === "mouse" && n.preventDefault(), E(n);
  }, { passive: !r }), T = C(a, "focus", f);
  g = H(y, T);
  function f() {
    const n = (b) => {
      if (!d(b)) return;
      const L = (ie) => {
        if (!d(ie)) return;
        const ce = new i.PointerEvent("pointerup"), B = k(ce);
        s?.(B), o?.(B);
      };
      h(), h = C(a, "keyup", L);
      const ne = new i.PointerEvent("pointerdown");
      E(ne);
    }, K = () => {
      const b = new i.PointerEvent("pointercancel");
      u(b);
    }, F = C(a, "keydown", n), N = C(a, "blur", K);
    v = H(F, N);
  }
  return () => {
    g(), h(), v();
  };
}
var ge = j("checkbox").parts("root", "label", "control", "indicator"), S = ge.build(), se = (e) => e.ids?.root ?? `checkbox:${e.id}`, R = (e) => e.ids?.label ?? `checkbox:${e.id}:label`, be = (e) => e.ids?.control ?? `checkbox:${e.id}:control`, $ = (e) => e.ids?.hiddenInput ?? `checkbox:${e.id}:input`, Ce = (e) => e.getById(se(e)), V = (e) => e.getById($(e));
function me(e, t) {
  const { send: a, context: s, prop: r, computed: o, scope: d } = e, i = !!r("disabled"), g = !!r("readOnly"), h = !!r("required"), v = !!r("invalid"), k = !i && s.get("focused"), E = !i && s.get("focusVisible"), u = o("checked"), l = o("indeterminate"), y = s.get("checked"), T = {
    "data-active": c(s.get("active")),
    "data-focus": c(k),
    "data-focus-visible": c(E),
    "data-readonly": c(g),
    "data-hover": c(s.get("hovered")),
    "data-disabled": c(i),
    "data-state": l ? "indeterminate" : u ? "checked" : "unchecked",
    "data-invalid": c(v),
    "data-required": c(h)
  };
  return {
    checked: u,
    disabled: i,
    indeterminate: l,
    focused: k,
    checkedState: y,
    setChecked(f) {
      a({ type: "CHECKED.SET", checked: f, isTrusted: !1 });
    },
    toggleChecked() {
      a({ type: "CHECKED.TOGGLE", checked: u, isTrusted: !1 });
    },
    getRootProps() {
      return t.label({
        ...S.root.attrs,
        ...T,
        dir: r("dir"),
        id: se(d),
        htmlFor: $(d),
        onPointerMove() {
          i || a({ type: "CONTEXT.SET", context: { hovered: !0 } });
        },
        onPointerLeave() {
          i || a({ type: "CONTEXT.SET", context: { hovered: !1 } });
        },
        onClick(f) {
          q(f) === V(d) && f.stopPropagation();
        }
      });
    },
    getLabelProps() {
      return t.element({
        ...S.label.attrs,
        ...T,
        dir: r("dir"),
        id: R(d)
      });
    },
    getControlProps() {
      return t.element({
        ...S.control.attrs,
        ...T,
        dir: r("dir"),
        id: be(d),
        "aria-hidden": !0
      });
    },
    getIndicatorProps() {
      return t.element({
        ...S.indicator.attrs,
        ...T,
        dir: r("dir"),
        hidden: !l && !u
      });
    },
    getHiddenInputProps() {
      return t.input({
        id: $(d),
        type: "checkbox",
        required: r("required"),
        defaultChecked: u,
        disabled: i,
        "aria-labelledby": R(d),
        "aria-invalid": v,
        name: r("name"),
        form: r("form"),
        value: r("value"),
        style: te,
        onFocus() {
          const f = J();
          a({ type: "CONTEXT.SET", context: { focused: !0, focusVisible: f } });
        },
        onBlur() {
          a({ type: "CONTEXT.SET", context: { focused: !1, focusVisible: !1 } });
        },
        onClick(f) {
          if (g) {
            f.preventDefault();
            return;
          }
          const n = f.currentTarget.checked;
          a({ type: "CHECKED.SET", checked: n, isTrusted: !0 });
        }
      });
    }
  };
}
var { not: X } = W(), Ee = U({
  props({ props: e }) {
    return {
      value: "on",
      ...e,
      defaultChecked: e.defaultChecked ?? !1
    };
  },
  initialState() {
    return "ready";
  },
  context({ prop: e, bindable: t }) {
    return {
      checked: t(() => ({
        defaultValue: e("defaultChecked"),
        value: e("checked"),
        onChange(a) {
          e("onCheckedChange")?.({ checked: a });
        }
      })),
      fieldsetDisabled: t(() => ({ defaultValue: !1 })),
      focusVisible: t(() => ({ defaultValue: !1 })),
      active: t(() => ({ defaultValue: !1 })),
      focused: t(() => ({ defaultValue: !1 })),
      hovered: t(() => ({ defaultValue: !1 }))
    };
  },
  watch({ track: e, context: t, prop: a, action: s }) {
    e([() => a("disabled")], () => {
      s(["removeFocusIfNeeded"]);
    }), e([() => t.get("checked")], () => {
      s(["syncInputElement"]);
    });
  },
  effects: ["trackFormControlState", "trackPressEvent", "trackFocusVisible"],
  on: {
    "CHECKED.TOGGLE": [
      {
        guard: X("isTrusted"),
        actions: ["toggleChecked", "dispatchChangeEvent"]
      },
      {
        actions: ["toggleChecked"]
      }
    ],
    "CHECKED.SET": [
      {
        guard: X("isTrusted"),
        actions: ["setChecked", "dispatchChangeEvent"]
      },
      {
        actions: ["setChecked"]
      }
    ],
    "CONTEXT.SET": {
      actions: ["setContext"]
    }
  },
  computed: {
    indeterminate: ({ context: e }) => D(e.get("checked")),
    checked: ({ context: e }) => ye(e.get("checked")),
    disabled: ({ context: e, prop: t }) => !!t("disabled") || e.get("fieldsetDisabled")
  },
  states: {
    ready: {}
  },
  implementations: {
    guards: {
      isTrusted: ({ event: e }) => !!e.isTrusted
    },
    effects: {
      trackPressEvent({ context: e, computed: t, scope: a }) {
        if (!t("disabled"))
          return ae({
            pointerNode: Ce(a),
            keyboardNode: V(a),
            isValidKey: (s) => s.key === " ",
            onPress: () => e.set("active", !1),
            onPressStart: () => e.set("active", !0),
            onPressEnd: () => e.set("active", !1)
          });
      },
      trackFocusVisible({ computed: e, scope: t }) {
        if (!e("disabled"))
          return Q({ root: t.getRootNode?.() });
      },
      trackFormControlState({ context: e, scope: t }) {
        return ee(V(t), {
          onFieldsetDisabledChange(a) {
            e.set("fieldsetDisabled", a);
          },
          onFormReset() {
            e.set("checked", e.initial("checked"));
          }
        });
      }
    },
    actions: {
      setContext({ context: e, event: t }) {
        for (const a in t.context)
          e.set(a, t.context[a]);
      },
      syncInputElement({ context: e, computed: t, scope: a }) {
        const s = V(a);
        s && (z(s, t("checked")), s.indeterminate = D(e.get("checked")));
      },
      removeFocusIfNeeded({ context: e, prop: t }) {
        t("disabled") && e.get("focused") && (e.set("focused", !1), e.set("focusVisible", !1));
      },
      setChecked({ context: e, event: t }) {
        e.set("checked", t.checked);
      },
      toggleChecked({ context: e, computed: t }) {
        const a = D(t("checked")) ? !0 : !t("checked");
        e.set("checked", a);
      },
      dispatchChangeEvent({ computed: e, scope: t }) {
        queueMicrotask(() => {
          const a = V(t);
          Y(a, { checked: e("checked") });
        });
      }
    }
  }
});
function D(e) {
  return e === "indeterminate";
}
function ye(e) {
  return D(e) ? !1 : !!e;
}
var Te = j("switch").parts("root", "label", "control", "thumb"), w = Te.build(), re = (e) => e.ids?.root ?? `switch:${e.id}`, x = (e) => e.ids?.label ?? `switch:${e.id}:label`, Pe = (e) => e.ids?.thumb ?? `switch:${e.id}:thumb`, Ve = (e) => e.ids?.control ?? `switch:${e.id}:control`, O = (e) => e.ids?.hiddenInput ?? `switch:${e.id}:input`, Ie = (e) => e.getById(re(e)), P = (e) => e.getById(O(e));
function Se(e, t) {
  const { context: a, send: s, prop: r, scope: o } = e, d = !!r("disabled"), i = !!r("readOnly"), g = !!r("required"), h = !!a.get("checked"), v = !d && a.get("focused"), k = !d && a.get("focusVisible"), E = !d && a.get("active"), u = {
    "data-active": c(E),
    "data-focus": c(v),
    "data-focus-visible": c(k),
    "data-readonly": c(i),
    "data-hover": c(a.get("hovered")),
    "data-disabled": c(d),
    "data-state": h ? "checked" : "unchecked",
    "data-invalid": c(r("invalid")),
    "data-required": c(g)
  };
  return {
    checked: h,
    disabled: d,
    focused: v,
    setChecked(l) {
      s({ type: "CHECKED.SET", checked: l, isTrusted: !1 });
    },
    toggleChecked() {
      s({ type: "CHECKED.TOGGLE", checked: h, isTrusted: !1 });
    },
    getRootProps() {
      return t.label({
        ...w.root.attrs,
        ...u,
        dir: r("dir"),
        id: re(o),
        htmlFor: O(o),
        onPointerMove() {
          d || s({ type: "CONTEXT.SET", context: { hovered: !0 } });
        },
        onPointerLeave() {
          d || s({ type: "CONTEXT.SET", context: { hovered: !1 } });
        },
        onClick(l) {
          if (d) return;
          q(l) === P(o) && l.stopPropagation(), pe() && P(o)?.focus();
        }
      });
    },
    getLabelProps() {
      return t.element({
        ...w.label.attrs,
        ...u,
        dir: r("dir"),
        id: x(o)
      });
    },
    getThumbProps() {
      return t.element({
        ...w.thumb.attrs,
        ...u,
        dir: r("dir"),
        id: Pe(o),
        "aria-hidden": !0
      });
    },
    getControlProps() {
      return t.element({
        ...w.control.attrs,
        ...u,
        dir: r("dir"),
        id: Ve(o),
        "aria-hidden": !0
      });
    },
    getHiddenInputProps() {
      return t.input({
        id: O(o),
        type: "checkbox",
        required: r("required"),
        defaultChecked: h,
        disabled: d,
        "aria-labelledby": x(o),
        "aria-invalid": r("invalid"),
        name: r("name"),
        form: r("form"),
        value: r("value"),
        style: te,
        onFocus() {
          const l = J();
          s({ type: "CONTEXT.SET", context: { focused: !0, focusVisible: l } });
        },
        onBlur() {
          s({ type: "CONTEXT.SET", context: { focused: !1, focusVisible: !1 } });
        },
        onClick(l) {
          if (i) {
            l.preventDefault();
            return;
          }
          const y = l.currentTarget.checked;
          s({ type: "CHECKED.SET", checked: y, isTrusted: !0 });
        }
      });
    }
  };
}
var { not: G } = W(), we = U({
  props({ props: e }) {
    return {
      defaultChecked: !1,
      label: "switch",
      value: "on",
      ...e
    };
  },
  initialState() {
    return "ready";
  },
  context({ prop: e, bindable: t }) {
    return {
      checked: t(() => ({
        defaultValue: e("defaultChecked"),
        value: e("checked"),
        onChange(a) {
          e("onCheckedChange")?.({ checked: a });
        }
      })),
      fieldsetDisabled: t(() => ({
        defaultValue: !1
      })),
      focusVisible: t(() => ({
        defaultValue: !1
      })),
      active: t(() => ({
        defaultValue: !1
      })),
      focused: t(() => ({
        defaultValue: !1
      })),
      hovered: t(() => ({
        defaultValue: !1
      }))
    };
  },
  computed: {
    isDisabled: ({ context: e, prop: t }) => t("disabled") || e.get("fieldsetDisabled")
  },
  watch({ track: e, prop: t, context: a, action: s }) {
    e([() => t("disabled")], () => {
      s(["removeFocusIfNeeded"]);
    }), e([() => a.get("checked")], () => {
      s(["syncInputElement"]);
    });
  },
  effects: ["trackFormControlState", "trackPressEvent", "trackFocusVisible"],
  on: {
    "CHECKED.TOGGLE": [
      {
        guard: G("isTrusted"),
        actions: ["toggleChecked", "dispatchChangeEvent"]
      },
      {
        actions: ["toggleChecked"]
      }
    ],
    "CHECKED.SET": [
      {
        guard: G("isTrusted"),
        actions: ["setChecked", "dispatchChangeEvent"]
      },
      {
        actions: ["setChecked"]
      }
    ],
    "CONTEXT.SET": {
      actions: ["setContext"]
    }
  },
  states: {
    ready: {}
  },
  implementations: {
    guards: {
      isTrusted: ({ event: e }) => !!e.isTrusted
    },
    effects: {
      trackPressEvent({ computed: e, scope: t, context: a }) {
        if (!e("isDisabled"))
          return ae({
            pointerNode: Ie(t),
            keyboardNode: P(t),
            isValidKey: (s) => s.key === " ",
            onPress: () => a.set("active", !1),
            onPressStart: () => a.set("active", !0),
            onPressEnd: () => a.set("active", !1)
          });
      },
      trackFocusVisible({ computed: e, scope: t }) {
        if (!e("isDisabled"))
          return Q({ root: t.getRootNode() });
      },
      trackFormControlState({ context: e, send: t, scope: a }) {
        return ee(P(a), {
          onFieldsetDisabledChange(s) {
            e.set("fieldsetDisabled", s);
          },
          onFormReset() {
            const s = e.initial("checked");
            t({ type: "CHECKED.SET", checked: !!s, src: "form-reset" });
          }
        });
      }
    },
    actions: {
      setContext({ context: e, event: t }) {
        for (const a in t.context)
          e.set(a, t.context[a]);
      },
      syncInputElement({ context: e, scope: t }) {
        const a = P(t);
        a && z(a, !!e.get("checked"));
      },
      removeFocusIfNeeded({ context: e, prop: t }) {
        t("disabled") && e.set("focused", !1);
      },
      setChecked({ context: e, event: t }) {
        e.set("checked", t.checked);
      },
      toggleChecked({ context: e }) {
        e.set("checked", !e.get("checked"));
      },
      dispatchChangeEvent({ context: e, scope: t }) {
        queueMicrotask(() => {
          const a = P(t);
          Y(a, { checked: e.get("checked") });
        });
      }
    }
  }
});
const de = { id: String, name: String, disabled: Boolean, required: Boolean }, oe = ["class", "aria-label"], qe = A("Checkbox", "label", {
  props: {
    ...de,
    modelValue: { type: [Boolean, String], default: void 0 },
    defaultValue: Boolean,
    value: { type: String, default: "1" }
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { attrs: t, emit: a }) {
    const { api: s } = Z(Ee, me, () => ({
      ids: e.id ? { hiddenInput: e.id } : void 0,
      name: e.name,
      value: e.value,
      disabled: e.disabled,
      required: e.required,
      checked: e.modelValue,
      defaultChecked: e.defaultValue,
      onCheckedChange: ({ checked: o }) => a("update:modelValue", o === !0)
    })), r = M.checkbox;
    return (o) => {
      const d = o();
      return {
        forwarded: oe,
        class: r.wrapper.base,
        attrs: s.value.getRootProps(),
        children: [
          p("input", m(s.value.getHiddenInputProps(), {
            indeterminate: s.value.indeterminate,
            "aria-label": t["aria-label"],
            "aria-labelledby": d && !t["aria-label"] ? void 0 : null
          })),
          p("span", m(s.value.getControlProps(), { class: _(r.root.base, t.class) }), [
            p("span", s.value.getIndicatorProps(), [
              s.value.indeterminate ? p("span", { class: "block h-0.5 w-2 bg-current" }) : le("h-3 w-3")
            ])
          ]),
          d && p("span", m(s.value.getLabelProps(), { class: r.label.base }), d)
        ]
      };
    };
  }
}), Ke = A("Switch", "label", {
  props: { ...de, modelValue: ve, defaultValue: Boolean },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { attrs: t, emit: a }) {
    const { api: s } = Z(we, Se, () => ({
      ids: e.id ? { hiddenInput: e.id } : void 0,
      name: e.name,
      disabled: e.disabled,
      required: e.required,
      checked: e.modelValue,
      defaultChecked: e.defaultValue,
      onCheckedChange: ({ checked: o }) => a("update:modelValue", o)
    })), r = M.switch;
    return (o) => {
      const d = o();
      return {
        forwarded: oe,
        class: r.wrapper.base,
        attrs: s.value.getRootProps(),
        children: [
          p("input", m(s.value.getHiddenInputProps(), {
            role: "switch",
            "aria-label": t["aria-label"],
            "aria-labelledby": d && !t["aria-label"] ? void 0 : null
          })),
          p("span", m(s.value.getControlProps(), { class: _(r.root.base, t.class) }), [
            p("span", m(s.value.getThumbProps(), { class: r.thumb.base }))
          ]),
          d && p("span", m(s.value.getLabelProps(), { class: r.label.base }), d)
        ]
      };
    };
  }
});
export {
  qe as C,
  Ke as S
};
