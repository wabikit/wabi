import { p as m, r as F } from "./part-Ca4hmpof.js";
import { c as B } from "./context-slu4oFtD.js";
import { c as q, g as $, C as K, i as W, d, a as X, f as Y, o as Z } from "./zag-BFzdLU3K.js";
import { d as j, t as z } from "./form-BYdavyei.js";
import { a as J } from "./query-Z7RvwDG0.js";
import { r as Q } from "./raf-BdJpLtVt.js";
import { h as f, d as ee, c as te, w as H, u as I, r as ae, o as re, a as L, b as oe, t as le } from "./mount-glLbWEOJ.js";
import { g as ie } from "./point-CdesLzVC.js";
var ne = q("rating-group").parts("root", "label", "item", "control"), V = ne.build(), ue = (e) => e.ids?.root ?? `rating:${e.id}`, T = (e) => e.ids?.label ?? `rating:${e.id}:label`, P = (e) => e.ids?.hiddenInput ?? `rating:${e.id}:input`, M = (e) => e.ids?.control ?? `rating:${e.id}:control`, se = (e, t) => e.ids?.item?.(t) ?? `rating:${e.id}:item:${t}`, N = (e) => e.getById(M(e)), k = (e, t) => {
  const a = `[role=radio][aria-posinset='${Math.ceil(t)}']`;
  return J(N(e), a);
}, G = (e) => e.getById(P(e)), de = (e, t) => {
  const a = G(e);
  a && j(a, { value: t });
};
function ce(e, t) {
  const { context: a, send: r, prop: o, scope: c, computed: p } = e, s = p("isInteractive"), v = p("isDisabled"), g = !!o("readOnly"), D = !!o("required"), h = a.get("value"), _ = a.get("hoveredValue"), U = o("translations");
  function O(l) {
    const i = p("isHovering") ? _ : h, u = Math.ceil(i) === l.index, E = l.index <= i || u, n = u && Math.abs(i - l.index) === 0.5;
    return {
      highlighted: E,
      half: n,
      checked: u || h <= 0 && l.index === 1
    };
  }
  return {
    hovering: p("isHovering"),
    value: h,
    hoveredValue: _,
    count: o("count"),
    items: Array.from({ length: o("count") }).map((l, i) => i + 1),
    setValue(l) {
      r({ type: "SET_VALUE", value: l });
    },
    clearValue() {
      r({ type: "CLEAR_VALUE" });
    },
    getRootProps() {
      return t.element({
        ...V.root.attrs,
        dir: o("dir"),
        id: ue(c)
      });
    },
    getHiddenInputProps() {
      return t.input({
        name: o("name"),
        form: o("form"),
        type: "text",
        hidden: !0,
        disabled: v,
        readOnly: g,
        required: o("required"),
        id: P(c),
        defaultValue: h
      });
    },
    getLabelProps() {
      return t.label({
        ...V.label.attrs,
        dir: o("dir"),
        id: T(c),
        "data-disabled": d(v),
        "data-required": d(D),
        htmlFor: P(c),
        onClick(l) {
          if (l.defaultPrevented || !s) return;
          l.preventDefault(), k(c, Math.max(1, a.get("value")))?.focus({ preventScroll: !0 });
        }
      });
    },
    getControlProps() {
      return t.element({
        id: M(c),
        ...V.control.attrs,
        dir: o("dir"),
        role: "radiogroup",
        "aria-orientation": "horizontal",
        "aria-labelledby": T(c),
        "aria-readonly": X(g),
        "data-readonly": d(g),
        "data-disabled": d(v),
        onPointerMove(l) {
          s && l.pointerType !== "touch" && r({ type: "GROUP_POINTER_OVER" });
        },
        onPointerLeave(l) {
          s && l.pointerType !== "touch" && r({ type: "GROUP_POINTER_LEAVE" });
        }
      });
    },
    getItemState: O,
    getItemProps(l) {
      const { index: i } = l, u = O(l), E = U.ratingValueText(i);
      return t.element({
        ...V.item.attrs,
        dir: o("dir"),
        id: se(c, i.toString()),
        role: "radio",
        tabIndex: (() => {
          if (g) return u.checked ? 0 : void 0;
          if (!v)
            return u.checked ? 0 : -1;
        })(),
        "aria-roledescription": "rating",
        "aria-label": E,
        "aria-disabled": v,
        "data-disabled": d(v),
        "data-readonly": d(g),
        "aria-setsize": o("count"),
        "aria-checked": u.checked,
        "data-checked": d(u.checked),
        "aria-posinset": i,
        "data-highlighted": d(u.highlighted),
        "data-half": d(u.half),
        onPointerDown(n) {
          s && W(n) && n.preventDefault();
        },
        onPointerMove(n) {
          if (!s) return;
          const b = K(n), x = ie(b, n.currentTarget).getPercentValue({
            orientation: "horizontal",
            dir: o("dir")
          }) < 0.5;
          r({ type: "POINTER_OVER", index: i, isMidway: x });
        },
        onKeyDown(n) {
          if (n.defaultPrevented || !s) return;
          const b = {
            ArrowLeft() {
              r({ type: "ARROW_LEFT" });
            },
            ArrowRight() {
              r({ type: "ARROW_RIGHT" });
            },
            ArrowUp() {
              r({ type: "ARROW_LEFT" });
            },
            ArrowDown() {
              r({ type: "ARROW_RIGHT" });
            },
            Space() {
              r({ type: "SPACE", value: i });
            },
            Home() {
              r({ type: "HOME" });
            },
            End() {
              r({ type: "END" });
            }
          }, A = $(n, { dir: o("dir") }), C = b[A];
          C && (n.preventDefault(), C(n));
        },
        onClick() {
          s && r({ type: "CLICK", value: i });
        },
        onFocus() {
          s && r({ type: "FOCUS" });
        },
        onBlur() {
          s && r({ type: "BLUR" });
        }
      });
    }
  };
}
var ve = Y({
  props({ props: e }) {
    return {
      name: "rating",
      count: 5,
      dir: "ltr",
      defaultValue: -1,
      ...e,
      translations: {
        ratingValueText: (t) => `${t} stars`,
        ...e.translations
      }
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
        onChange(a) {
          e("onValueChange")?.({ value: a });
        }
      })),
      hoveredValue: t(() => ({
        defaultValue: -1,
        onChange(a) {
          e("onHoverChange")?.({ hoveredValue: a });
        }
      })),
      fieldsetDisabled: t(() => ({
        defaultValue: !1
      }))
    };
  },
  watch({ track: e, action: t, prop: a, context: r }) {
    e([() => a("allowHalf")], () => {
      t(["roundValueIfNeeded"]);
    }), e([() => r.get("value")], () => {
      t(["dispatchChangeEvent"]);
    });
  },
  computed: {
    isDisabled: ({ context: e, prop: t }) => !!t("disabled") || e.get("fieldsetDisabled"),
    isInteractive: ({ computed: e, prop: t }) => !(e("isDisabled") || t("readOnly")),
    isHovering: ({ context: e }) => e.get("hoveredValue") > -1
  },
  effects: ["trackFormControlState"],
  on: {
    SET_VALUE: {
      actions: ["setValue"]
    },
    CLEAR_VALUE: {
      actions: ["clearValue"]
    }
  },
  states: {
    idle: {
      entry: ["clearHoveredValue"],
      on: {
        GROUP_POINTER_OVER: {
          target: "hover"
        },
        FOCUS: {
          target: "focus"
        },
        CLICK: {
          actions: ["setValue", "focusActiveRadio"]
        }
      }
    },
    focus: {
      on: {
        POINTER_OVER: {
          actions: ["setHoveredValue"]
        },
        GROUP_POINTER_LEAVE: {
          actions: ["clearHoveredValue"]
        },
        BLUR: {
          target: "idle"
        },
        SPACE: {
          guard: "isValueEmpty",
          actions: ["setValue"]
        },
        CLICK: {
          actions: ["setValue", "focusActiveRadio"]
        },
        ARROW_LEFT: {
          actions: ["setPrevValue", "focusActiveRadio"]
        },
        ARROW_RIGHT: {
          actions: ["setNextValue", "focusActiveRadio"]
        },
        HOME: {
          actions: ["setValueToMin", "focusActiveRadio"]
        },
        END: {
          actions: ["setValueToMax", "focusActiveRadio"]
        }
      }
    },
    hover: {
      on: {
        POINTER_OVER: {
          actions: ["setHoveredValue"]
        },
        GROUP_POINTER_LEAVE: [
          {
            guard: "isRadioFocused",
            target: "focus",
            actions: ["clearHoveredValue"]
          },
          {
            target: "idle",
            actions: ["clearHoveredValue"]
          }
        ],
        CLICK: {
          actions: ["setValue", "focusActiveRadio"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isInteractive: ({ prop: e }) => !(e("disabled") || e("readOnly")),
      isHoveredValueEmpty: ({ context: e }) => e.get("hoveredValue") === -1,
      isValueEmpty: ({ context: e }) => e.get("value") <= 0,
      isRadioFocused: ({ scope: e }) => !!N(e)?.contains(e.getActiveElement())
    },
    effects: {
      trackFormControlState({ context: e, scope: t }) {
        return z(G(t), {
          onFieldsetDisabledChange(a) {
            e.set("fieldsetDisabled", a);
          },
          onFormReset() {
            e.set("value", e.initial("value"));
          }
        });
      }
    },
    actions: {
      clearHoveredValue({ context: e }) {
        e.set("hoveredValue", -1);
      },
      focusActiveRadio({ scope: e, context: t }) {
        Q(() => k(e, t.get("value"))?.focus());
      },
      setPrevValue({ context: e, prop: t }) {
        const a = t("allowHalf") ? 0.5 : 1;
        e.set("value", Math.max(0, e.get("value") - a));
      },
      setNextValue({ context: e, prop: t }) {
        const a = t("allowHalf") ? 0.5 : 1, r = e.get("value") === -1 ? 0 : e.get("value");
        e.set("value", Math.min(t("count"), r + a));
      },
      setValueToMin({ context: e }) {
        e.set("value", 1);
      },
      setValueToMax({ context: e, prop: t }) {
        e.set("value", t("count"));
      },
      setValue({ context: e, event: t }) {
        const a = e.get("hoveredValue"), r = a === -1 ? t.value : a;
        e.set("value", r);
      },
      clearValue({ context: e }) {
        e.set("value", -1);
      },
      setHoveredValue({ context: e, prop: t, event: a }) {
        const o = t("allowHalf") && a.isMidway ? 0.5 : 0;
        e.set("hoveredValue", a.index - o);
      },
      roundValueIfNeeded({ context: e, prop: t }) {
        t("allowHalf") || e.set("value", Math.round(e.get("value")));
      },
      dispatchChangeEvent({ context: e, scope: t }) {
        de(t, e.get("value"));
      }
    }
  }
});
const R = F.rating_group, y = B("RatingGroup"), ge = "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z", w = (e) => f("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", ...e }, [f("path", { d: ge })]), fe = m("RatingGroup", "div", {
  recipe: R.root,
  props: {
    id: String,
    name: String,
    modelValue: Number,
    defaultValue: Number,
    count: { type: Number, default: 5 },
    allowHalf: Boolean,
    readOnly: Boolean,
    disabled: Boolean
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: a } = Z(ve, ce, () => ({
      id: e.id,
      value: e.modelValue,
      defaultValue: e.defaultValue,
      count: e.count,
      allowHalf: e.allowHalf,
      readOnly: e.readOnly,
      disabled: e.disabled,
      onValueChange: ({ value: r }) => t("update:modelValue", r)
    }));
    return y.provide({ api: a }), (r) => ({
      attrs: a.value.getRootProps(),
      children: [
        r() ?? f(S),
        e.name && f("input", { type: "hidden", name: e.name, value: a.value.value > 0 ? a.value.value : "", disabled: e.disabled })
      ]
    });
  }
}), pe = m("RatingGroupLabel", "label", {
  recipe: R.label,
  setup() {
    const { api: e } = y.use();
    return () => ({ attrs: e.value.getLabelProps() });
  }
}), S = m("RatingGroupControl", "div", {
  recipe: R.control,
  setup() {
    const { api: e } = y.use();
    return (t) => ({
      attrs: e.value.getControlProps(),
      children: t() ?? e.value.items.map((a) => f(he, { key: a, index: a }))
    });
  }
}), he = m("RatingGroupItem", "span", {
  recipe: R.item,
  props: { index: { type: Number, required: !0 } },
  setup(e) {
    const { api: t } = y.use();
    return () => ({
      attrs: t.value.getItemProps(e),
      children: [
        w({ fill: "none", stroke: "currentColor", "stroke-width": 2, class: "absolute inset-0 h-full w-full" }),
        w({
          fill: "currentColor",
          class: "absolute inset-0 h-full w-full text-yellow-400 opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]"
        })
      ]
    });
  }
}), Pe = /* @__PURE__ */ ee({
  __name: "basic",
  setup(e) {
    const t = ae(3.5);
    return (a, r) => (re(), te(I(fe), {
      modelValue: t.value,
      "onUpdate:modelValue": r[0] || (r[0] = (o) => t.value = o),
      name: "stars",
      "allow-half": ""
    }, {
      default: H(() => [
        L(I(pe), null, {
          default: H(() => [
            oe("Your rating: " + le(t.value), 1)
          ]),
          _: 1
        }),
        L(I(S))
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  Pe as default
};
