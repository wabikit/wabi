import { p as O, r as pe, m as W } from "./part-Ca4hmpof.js";
import { c as xe } from "./context-slu4oFtD.js";
import { c as Te, s as Ve, q as ye, d as m, i as H, B as Ie, C as Ee, A as Se, g as Pe, a as Re, f as Ae, k as Ce, R as Oe, av as De, o as we } from "./zag-BFzdLU3K.js";
import { a as Q, k as q, t as j, g as z, l as B, s as ee, c as P, n as te, o as ke, p as Me, j as _, i as Ne } from "./number-Dc8z7wwU.js";
import { d as Fe, s as _e, t as Be } from "./form-BYdavyei.js";
import { q as $e } from "./query-Z7RvwDG0.js";
import { r as ze } from "./raf-BdJpLtVt.js";
import { r as Le } from "./resize-observer--mxO8ivv.js";
import { t as Ue } from "./pointer-move-BMCoMyKv.js";
import { m as We } from "./memo-BypuRqpl.js";
import { h as C } from "./mount-glLbWEOJ.js";
var He = Te("slider").parts(
  "root",
  "label",
  "thumb",
  "valueText",
  "track",
  "range",
  "control",
  "markerGroup",
  "marker",
  "draggingIndicator"
), T = He.build(), ne = (e) => e.ids?.root ?? `slider:${e.id}`, ae = (e, t) => e.ids?.thumb?.(t) ?? `slider:${e.id}:thumb:${t}`, $ = (e, t) => e.ids?.hiddenInput?.(t) ?? `slider:${e.id}:input:${t}`, re = (e) => e.ids?.control ?? `slider:${e.id}:control`, qe = (e) => e.ids?.track ?? `slider:${e.id}:track`, je = (e) => e.ids?.range ?? `slider:${e.id}:range`, G = (e) => e.ids?.label ?? `slider:${e.id}:label`, Ge = (e) => e.ids?.valueText ?? `slider:${e.id}:value-text`, Xe = (e, t) => e.ids?.marker?.(t) ?? `slider:${e.id}:marker:${t}`, Ke = (e) => e.getById(ne(e)), Ye = (e, t) => e.getById(ae(e, t)), oe = (e) => $e(se(e), "[role=slider]"), Ze = (e) => oe(e)[0], ie = (e, t) => e.getById($(e, t)), se = (e) => e.getById(re(e)), Je = (e, t, a) => t === "contain" ? (a === "vertical" ? e?.height ?? 0 : e?.width ?? 0) / 2 : 0, X = (e, t) => {
  const { context: a, prop: n, scope: o, refs: r } = e, i = se(o);
  if (!i) return;
  const s = r.get("thumbDragOffset"), c = {
    x: t.x - (s?.x ?? 0),
    y: t.y - (s?.y ?? 0)
  }, f = Je(a.get("thumbSize"), n("thumbAlignment"), n("orientation")), d = Qe(c, i, f).getPercentValue({
    orientation: n("orientation"),
    dir: n("dir"),
    inverted: { y: !0 }
  });
  return Q(d, n("min"), n("max"), n("step"));
};
function Qe(e, t, a) {
  const { left: n, top: o, width: r, height: i } = t.getBoundingClientRect(), s = r - a * 2, c = i - a * 2, f = n + a, u = o + a, d = {
    x: e.x - f,
    y: e.y - u
  }, h = {
    x: s > 0 ? q(d.x / s) : 0,
    y: c > 0 ? q(d.y / c) : 0
  };
  function b(p = {}) {
    const { dir: I = "ltr", orientation: V = "horizontal", inverted: y } = p, w = typeof y == "object" ? y.x : y, k = typeof y == "object" ? y.y : y;
    return V === "horizontal" ? I === "rtl" || w ? 1 - h.x : h.x : k ? 1 - h.y : h.y;
  }
  return { offset: d, percent: h, getPercentValue: b };
}
var et = (e, t) => {
  t.forEach((a, n) => {
    const o = ie(e, n);
    o && Fe(o, { value: a });
  });
}, tt = (e) => ({
  left: e?.offsetLeft ?? 0,
  top: e?.offsetTop ?? 0,
  width: e?.offsetWidth ?? 0,
  height: e?.offsetHeight ?? 0
});
function nt(e) {
  const t = e[0], a = e[e.length - 1];
  return [t, a];
}
function at(e) {
  const { prop: t, computed: a } = e, n = a("valuePercent"), [o, r] = nt(n);
  if (n.length === 1) {
    if (t("origin") === "center") {
      const i = n[0] < 50, s = i ? `${n[0]}%` : "50%", c = i ? "50%" : `${100 - n[0]}%`;
      return { start: s, end: c };
    }
    return t("origin") === "end" ? { start: `${r}%`, end: "0%" } : { start: "0%", end: `${100 - r}%` };
  }
  return { start: `${o}%`, end: `${100 - r}%` };
}
function rt(e) {
  const { computed: t } = e, a = t("isVertical"), n = t("isRtl");
  return a ? {
    position: "absolute",
    bottom: "var(--slider-range-start)",
    top: "var(--slider-range-end)"
  } : {
    position: "absolute",
    [n ? "right" : "left"]: "var(--slider-range-start)",
    [n ? "left" : "right"]: "var(--slider-range-end)"
  };
}
function ot(e, t) {
  const { context: a, prop: n } = e, { height: o = 0 } = a.get("thumbSize") ?? {}, r = B([n("min"), n("max")], [-o / 2, o / 2]);
  return parseFloat(r(t).toFixed(2));
}
function it(e, t) {
  const { computed: a, context: n, prop: o } = e, { width: r = 0 } = n.get("thumbSize") ?? {};
  if (a("isRtl")) {
    const c = B([o("max"), o("min")], [-r / 2, r / 2]);
    return -1 * parseFloat(c(t).toFixed(2));
  }
  const s = B([o("min"), o("max")], [-r / 2, r / 2]);
  return parseFloat(s(t).toFixed(2));
}
function st(e, t, a) {
  const { computed: n, prop: o } = e;
  if (o("thumbAlignment") === "center") return `${t}%`;
  const r = n("isVertical") ? ot(e, a) : it(e, a);
  return `calc(${t}% - ${r}px)`;
}
function le(e, t) {
  const { prop: a } = e, n = z(t, a("min"), a("max")) * 100;
  return st(e, n, t);
}
function ue(e) {
  const { computed: t, prop: a } = e;
  let n = "visible";
  return a("thumbAlignment") === "contain" && !t("hasMeasuredThumbSize") && (n = "hidden"), n;
}
function K(e, t) {
  const { computed: a, context: n } = e, o = a("isVertical") ? "bottom" : "insetInlineStart", r = n.get("focusedIndex");
  return {
    visibility: ue(e),
    position: "absolute",
    transform: "var(--slider-thumb-transform)",
    [o]: `var(--slider-thumb-offset-${t})`,
    zIndex: r === t ? 1 : void 0
  };
}
function lt() {
  return {
    touchAction: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    position: "relative"
  };
}
function ut(e) {
  const { context: t, computed: a } = e, n = a("isVertical"), o = a("isRtl"), r = at(e), i = t.get("thumbSize");
  return {
    ...t.get("value").reduce((c, f, u) => {
      const d = le(e, f);
      return { ...c, [`--slider-thumb-offset-${u}`]: d };
    }, {}),
    "--slider-thumb-width": j(i?.width),
    "--slider-thumb-height": j(i?.height),
    "--slider-thumb-transform": n ? "translateY(50%)" : o ? "translateX(50%)" : "translateX(-50%)",
    "--slider-range-start": r.start,
    "--slider-range-end": r.end
  };
}
function ct(e, t) {
  const { computed: a } = e, n = a("isHorizontal"), o = a("isRtl");
  return {
    visibility: ue(e),
    position: "absolute",
    pointerEvents: "none",
    [n ? "insetInlineStart" : "bottom"]: le(e, t),
    translate: "var(--translate-x) var(--translate-y)",
    "--translate-x": n ? o ? "50%" : "-50%" : "0%",
    "--translate-y": n ? "0%" : "50%"
  };
}
function dt() {
  return {
    userSelect: "none",
    WebkitUserSelect: "none",
    pointerEvents: "none",
    position: "relative"
  };
}
function ce(e) {
  const { index: t, values: a, min: n, max: o, gap: r } = e, i = a[t - 1], s = a[t + 1];
  return {
    min: i != null ? i + r : n,
    max: s != null ? s - r : o
  };
}
function E(e) {
  return Math.round(e * 1e10) / 1e10;
}
function de(e) {
  const { index: t, value: a, values: n } = e, o = ce(e), r = n.slice();
  return r[t] = E(P(a, o.min, o.max)), { values: r, index: t, swapped: !1 };
}
function gt(e) {
  const { index: t, value: a, values: n, min: o, max: r, gap: i } = e, s = n.slice(), c = o + t * i, f = r - (n.length - 1 - t) * i;
  s[t] = E(P(a, c, f));
  for (let u = t + 1; u < n.length; u++) {
    const d = s[u - 1] + i;
    s[u] < d && (s[u] = E(d));
  }
  for (let u = t - 1; u >= 0; u--) {
    const d = s[u + 1] - i;
    s[u] > d && (s[u] = E(d));
  }
  return { values: s, index: t, swapped: !1 };
}
function mt(e, t) {
  const { index: a, value: n, values: o, gap: r } = e, i = o[a - 1], s = o[a + 1], c = s != null && n >= s && n > t, f = i != null && n <= i && n < t;
  if (!c && !f)
    return de(e);
  const u = c ? a + 1 : a - 1, d = o.slice(), h = { ...e, index: u }, b = ce(h);
  return d[u] = E(P(n, b.min, b.max)), d[a] = o[u], c && d[a] > d[u] - r ? d[a] = E(d[u] - r) : f && d[a] < d[u] + r && (d[a] = E(d[u] + r)), { values: d, index: u, swapped: !0 };
}
function ft(e, t, a, n, o, r, i, s, c) {
  if (n.length === 1)
    return { values: [E(P(a, o, r))], index: 0, swapped: !1 };
  const f = i * s, u = { behavior: e, index: t, value: a, values: n, min: o, max: r, gap: f };
  switch (e) {
    case "push":
      return gt(u);
    case "swap":
      return mt(u, c ?? n[t]);
    default:
      return de(u);
  }
}
function ht(e, t) {
  return t.map((a, n) => ge(e, a, n));
}
function S(e, t) {
  const { context: a, prop: n } = e, o = n("step") * n("minStepsBetweenThumbs");
  return te(a.get("value"), n("min"), n("max"), o)[t];
}
function ge(e, t, a) {
  const { prop: n } = e, o = S(e, a), r = ee(t, n("min"), n("max"), n("step"));
  return P(r, o.min, o.max);
}
function bt(e, t, a) {
  const { context: n, prop: o } = e, r = t ?? n.get("focusedIndex"), i = S(e, r), s = Me(r, {
    ...i,
    step: a ?? o("step"),
    values: n.get("value")
  });
  return s[r] = P(s[r], i.min, i.max), s;
}
function vt(e, t, a) {
  const { context: n, prop: o } = e, r = t ?? n.get("focusedIndex"), i = S(e, r), s = ke(r, {
    ...i,
    step: a ?? o("step"),
    values: n.get("value")
  });
  return s[r] = P(s[r], i.min, i.max), s;
}
function pt(e, t) {
  const { context: a } = e, n = a.get("value");
  let o = 0, r = Math.abs(n[0] - t);
  for (let i = 1; i < n.length; i++) {
    const s = Math.abs(n[i] - t);
    s <= r && (o = i, r = s);
  }
  return me(e, o);
}
function me(e, t) {
  const { context: a, prop: n } = e, o = a.get("value"), r = n("max");
  if (o[t] === r) {
    let s = t;
    for (; s > 0 && o[s - 1] === r; )
      s -= 1;
    return s;
  }
  return t;
}
function xt(e, t) {
  const { state: a, send: n, context: o, prop: r, computed: i, scope: s } = e, c = r("aria-label"), f = r("aria-labelledby"), u = o.get("value"), d = o.get("focusedIndex"), h = a.matches("focus"), b = a.matches("dragging"), p = i("isDisabled"), I = r("invalid"), V = i("isInteractive"), y = r("orientation") === "horizontal", w = r("orientation") === "vertical";
  function k(l) {
    return z(l, r("min"), r("max"));
  }
  function L(l) {
    return Q(l, r("min"), r("max"), r("step"));
  }
  return {
    value: u,
    dragging: b,
    focused: h,
    setValue(l) {
      n({ type: "SET_VALUE", value: l });
    },
    getThumbValue(l) {
      return u[l];
    },
    setThumbValue(l, g) {
      n({ type: "SET_VALUE", index: l, value: g });
    },
    getValuePercent: k,
    getPercentValue: L,
    getThumbPercent(l) {
      return k(u[l]);
    },
    setThumbPercent(l, g) {
      const v = L(g);
      n({ type: "SET_VALUE", index: l, value: v });
    },
    getThumbMin(l) {
      return S(e, l).min;
    },
    getThumbMax(l) {
      return S(e, l).max;
    },
    increment(l) {
      n({ type: "INCREMENT", index: l });
    },
    decrement(l) {
      n({ type: "DECREMENT", index: l });
    },
    focus() {
      V && n({ type: "FOCUS", index: 0 });
    },
    getLabelProps() {
      return t.label({
        ...T.label.attrs,
        dir: r("dir"),
        "data-disabled": m(p),
        "data-orientation": r("orientation"),
        "data-invalid": m(I),
        "data-dragging": m(b),
        "data-focus": m(h),
        id: G(s),
        htmlFor: $(s, 0),
        onClick(l) {
          V && (l.preventDefault(), Ze(s)?.focus());
        },
        style: {
          userSelect: "none",
          WebkitUserSelect: "none"
        }
      });
    },
    getRootProps() {
      return t.element({
        ...T.root.attrs,
        "data-disabled": m(p),
        "data-orientation": r("orientation"),
        "data-dragging": m(b),
        "data-invalid": m(I),
        "data-focus": m(h),
        id: ne(s),
        dir: r("dir"),
        style: ut(e)
      });
    },
    getValueTextProps() {
      return t.element({
        ...T.valueText.attrs,
        dir: r("dir"),
        "data-disabled": m(p),
        "data-orientation": r("orientation"),
        "data-invalid": m(I),
        "data-focus": m(h),
        id: Ge(s)
      });
    },
    getTrackProps() {
      return t.element({
        ...T.track.attrs,
        dir: r("dir"),
        id: qe(s),
        "data-disabled": m(p),
        "data-invalid": m(I),
        "data-dragging": m(b),
        "data-orientation": r("orientation"),
        "data-focus": m(h),
        style: { position: "relative" }
      });
    },
    getThumbProps(l) {
      const { index: g = 0, name: v } = l, fe = u[g], U = S(e, g), he = r("getAriaValueText")?.({ value: fe, index: g }), be = Array.isArray(c) ? c[g] : c, ve = Array.isArray(f) ? f[g] : f;
      return t.element({
        ...T.thumb.attrs,
        dir: r("dir"),
        "data-index": g,
        "data-name": v,
        id: ae(s, g),
        "data-disabled": m(p),
        "data-orientation": r("orientation"),
        "data-focus": m(h && d === g),
        "data-dragging": m(b && d === g),
        draggable: !1,
        "aria-disabled": Re(p),
        "aria-label": be,
        "aria-labelledby": ve ?? G(s),
        "aria-orientation": r("orientation"),
        "aria-valuemax": U.max,
        "aria-valuemin": U.min,
        "aria-valuenow": u[g],
        "aria-valuetext": he,
        role: "slider",
        tabIndex: p ? void 0 : 0,
        style: K(e, g),
        onPointerDown(x) {
          if (!V || !H(x)) return;
          const A = x.currentTarget.getBoundingClientRect(), M = {
            x: A.left + A.width / 2,
            y: A.top + A.height / 2
          }, N = {
            x: x.clientX - M.x,
            y: x.clientY - M.y
          };
          n({ type: "THUMB_POINTER_DOWN", index: g, offset: N }), x.stopPropagation();
        },
        onBlur() {
          V && n({ type: "BLUR" });
        },
        onFocus() {
          V && n({ type: "FOCUS", index: g });
        },
        onKeyDown(x) {
          if (x.defaultPrevented || !V) return;
          const R = Se(x) * r("step"), A = {
            ArrowUp() {
              y || n({ type: "ARROW_INC", step: R, src: "ArrowUp" });
            },
            ArrowDown() {
              y || n({ type: "ARROW_DEC", step: R, src: "ArrowDown" });
            },
            ArrowLeft() {
              w || n({ type: "ARROW_DEC", step: R, src: "ArrowLeft" });
            },
            ArrowRight() {
              w || n({ type: "ARROW_INC", step: R, src: "ArrowRight" });
            },
            PageUp() {
              n({ type: "ARROW_INC", step: R, src: "PageUp" });
            },
            PageDown() {
              n({ type: "ARROW_DEC", step: R, src: "PageDown" });
            },
            Home() {
              n({ type: "HOME" });
            },
            End() {
              n({ type: "END" });
            }
          }, M = Pe(x, {
            dir: r("dir"),
            orientation: r("orientation")
          }), N = A[M];
          N && (N(x), x.preventDefault(), x.stopPropagation());
        }
      });
    },
    getHiddenInputProps(l) {
      const { index: g = 0, name: v } = l;
      return t.input({
        name: v ?? (r("name") ? r("name") + (u.length > 1 ? "[]" : "") : void 0),
        form: r("form"),
        type: "text",
        hidden: !0,
        defaultValue: u[g],
        id: $(s, g)
      });
    },
    getRangeProps() {
      return t.element({
        id: je(s),
        ...T.range.attrs,
        dir: r("dir"),
        "data-dragging": m(b),
        "data-focus": m(h),
        "data-invalid": m(I),
        "data-disabled": m(p),
        "data-orientation": r("orientation"),
        style: rt(e)
      });
    },
    getControlProps() {
      return t.element({
        ...T.control.attrs,
        dir: r("dir"),
        id: re(s),
        "data-dragging": m(b),
        "data-disabled": m(p),
        "data-orientation": r("orientation"),
        "data-invalid": m(I),
        "data-focus": m(h),
        style: lt(),
        onPointerDown(l) {
          if (!V || !H(l) || Ie(l)) return;
          const g = Ee(l);
          n({ type: "POINTER_DOWN", point: g }), l.preventDefault(), l.stopPropagation();
        }
      });
    },
    getMarkerGroupProps() {
      return t.element({
        ...T.markerGroup.attrs,
        role: "presentation",
        dir: r("dir"),
        "aria-hidden": !0,
        "data-orientation": r("orientation"),
        style: dt()
      });
    },
    getMarkerProps(l) {
      const g = ct(e, l.value);
      let v;
      return l.value < Ve(u) ? v = "under-value" : l.value > ye(u) ? v = "over-value" : v = "at-value", t.element({
        ...T.marker.attrs,
        id: Xe(s, l.value),
        role: "presentation",
        dir: r("dir"),
        "data-orientation": r("orientation"),
        "data-value": l.value,
        "data-disabled": m(p),
        "data-state": v,
        style: g
      });
    },
    getDraggingIndicatorProps(l) {
      const { index: g = 0 } = l, v = g === d && b;
      return t.element({
        ...T.draggingIndicator.attrs,
        role: "presentation",
        dir: r("dir"),
        hidden: !v,
        "data-orientation": r("orientation"),
        "data-state": v ? "open" : "closed",
        style: K(e, g)
      });
    }
  };
}
var Tt = (e, t) => e?.width === t?.width && e?.height === t?.height, Y = (e, t, a, n, o) => te(e, t, a, o * n).map((i) => {
  const s = ee(i.value, i.min, i.max, n), c = P(s, i.min, i.max);
  if (!Ne(c, t, a))
    throw new Error(
      "[zag-js/slider] The configured `min`, `max`, `step` or `minStepsBetweenThumbs` values are invalid"
    );
  return c;
}), Vt = Ae({
  props({ props: e }) {
    const t = e.min ?? 0, a = e.max ?? 100, n = e.step ?? 1, o = e.defaultValue ?? [t], r = e.minStepsBetweenThumbs ?? 0;
    return {
      dir: "ltr",
      thumbAlignment: "contain",
      origin: "start",
      orientation: "horizontal",
      thumbCollisionBehavior: "none",
      minStepsBetweenThumbs: r,
      ...e,
      defaultValue: Y(o, t, a, n, r),
      value: e.value ? Y(e.value, t, a, n, r) : void 0,
      max: a,
      step: n,
      min: t
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: e, bindable: t, getContext: a }) {
    return {
      thumbSize: t(() => ({
        defaultValue: e("thumbSize") || null
      })),
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        isEqual: Oe,
        hash(n) {
          return n.join(",");
        },
        onChange(n) {
          e("onValueChange")?.({ value: n });
        }
      })),
      focusedIndex: t(() => ({
        defaultValue: -1,
        onChange(n) {
          const o = a();
          e("onFocusChange")?.({ focusedIndex: n, value: o.get("value") });
        }
      })),
      fieldsetDisabled: t(() => ({
        defaultValue: !1
      }))
    };
  },
  refs() {
    return {
      thumbDragOffset: null,
      thumbDragStartValue: null
    };
  },
  computed: {
    isHorizontal: ({ prop: e }) => e("orientation") === "horizontal",
    isVertical: ({ prop: e }) => e("orientation") === "vertical",
    isRtl: ({ prop: e }) => e("orientation") === "horizontal" && e("dir") === "rtl",
    isDisabled: ({ context: e, prop: t }) => !!t("disabled") || e.get("fieldsetDisabled"),
    isInteractive: ({ prop: e, computed: t }) => !(e("readOnly") || t("isDisabled")),
    hasMeasuredThumbSize: ({ context: e }) => e.get("thumbSize") != null,
    valuePercent: We(
      ({ context: e, prop: t }) => [e.get("value"), t("min"), t("max")],
      ([e, t, a]) => e.map((n) => 100 * z(n, t, a))
    )
  },
  watch({ track: e, action: t, context: a, computed: n, send: o }) {
    e([() => a.hash("value")], () => {
      t(["syncInputElements", "dispatchChangeEvent"]);
    }), e([() => n("isDisabled")], () => {
      n("isDisabled") && o({ type: "POINTER_CANCEL" });
    });
  },
  effects: ["trackFormControlState", "trackThumbSize"],
  on: {
    SET_VALUE: [
      {
        guard: "hasIndex",
        actions: ["setValueAtIndex", "invokeOnChangeEnd"]
      },
      {
        actions: ["setValue", "invokeOnChangeEnd"]
      }
    ],
    INCREMENT: {
      actions: ["incrementThumbAtIndex", "invokeOnChangeEnd"]
    },
    DECREMENT: {
      actions: ["decrementThumbAtIndex", "invokeOnChangeEnd"]
    }
  },
  states: {
    idle: {
      on: {
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setClosestThumbIndex", "setThumbDragStartValue", "setPointerValue", "focusActiveThumb"]
        },
        FOCUS: {
          target: "focus",
          actions: ["setFocusedIndex"]
        },
        THUMB_POINTER_DOWN: {
          target: "dragging",
          actions: ["setFocusedIndex", "setThumbDragOffset", "setThumbDragStartValue", "focusActiveThumb"]
        }
      }
    },
    focus: {
      entry: ["focusActiveThumb"],
      on: {
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setClosestThumbIndex", "setThumbDragStartValue", "setPointerValue", "focusActiveThumb"]
        },
        THUMB_POINTER_DOWN: {
          target: "dragging",
          actions: ["setFocusedIndex", "setThumbDragOffset", "setThumbDragStartValue", "focusActiveThumb"]
        },
        ARROW_DEC: {
          actions: ["decrementThumbAtIndex", "invokeOnChangeEnd"]
        },
        ARROW_INC: {
          actions: ["incrementThumbAtIndex", "invokeOnChangeEnd"]
        },
        HOME: {
          actions: ["setFocusedThumbToMin", "invokeOnChangeEnd"]
        },
        END: {
          actions: ["setFocusedThumbToMax", "invokeOnChangeEnd"]
        },
        BLUR: {
          target: "idle",
          actions: ["clearFocusedIndex"]
        }
      }
    },
    dragging: {
      entry: ["focusActiveThumb"],
      effects: ["trackPointerMove"],
      on: {
        POINTER_UP: {
          target: "focus",
          actions: ["invokeOnChangeEnd", "clearThumbDragOffset", "clearThumbDragStartValue"]
        },
        POINTER_MOVE: {
          actions: ["setPointerValue"]
        },
        POINTER_CANCEL: {
          target: "idle",
          actions: ["clearFocusedIndex", "clearThumbDragOffset", "clearThumbDragStartValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      hasIndex: ({ event: e }) => e.index != null
    },
    effects: {
      trackFormControlState({ context: e, scope: t }) {
        return Be(Ke(t), {
          onFieldsetDisabledChange(a) {
            e.set("fieldsetDisabled", a);
          },
          onFormReset() {
            e.set("value", e.initial("value"));
          }
        });
      },
      trackPointerMove({ scope: e, send: t }) {
        return Ue(e.getDoc(), {
          onPointerMove(a) {
            t({ type: "POINTER_MOVE", point: a.point });
          },
          onPointerUp() {
            t({ type: "POINTER_UP" });
          }
        });
      },
      trackThumbSize({ context: e, scope: t, prop: a }) {
        if (a("thumbAlignment") !== "contain" || a("thumbSize")) return;
        const n = (i) => {
          const s = tt(i), c = De(s, ["width", "height"]);
          Tt(e.get("thumbSize"), c) || e.set("thumbSize", c);
        }, o = oe(t);
        o.forEach(n);
        const r = o.map((i) => Le.observe(i, () => n(i)));
        return Ce(...r);
      }
    },
    actions: {
      dispatchChangeEvent({ context: e, scope: t }) {
        et(t, e.get("value"));
      },
      syncInputElements({ context: e, scope: t }) {
        e.get("value").forEach((a, n) => {
          const o = ie(t, n);
          _e(o, a.toString());
        });
      },
      invokeOnChangeEnd({ prop: e, context: t }) {
        queueMicrotask(() => {
          e("onValueChangeEnd")?.({ value: t.get("value") });
        });
      },
      setClosestThumbIndex(e) {
        const { context: t, event: a } = e, n = X(e, a.point);
        if (n == null) return;
        const o = pt(e, n);
        t.set("focusedIndex", o);
      },
      setFocusedIndex(e) {
        const { context: t, event: a } = e, n = me(e, a.index);
        t.set("focusedIndex", n);
      },
      clearFocusedIndex({ context: e }) {
        e.set("focusedIndex", -1);
      },
      setThumbDragOffset(e) {
        const { refs: t, event: a } = e;
        t.set("thumbDragOffset", a.offset ?? null);
      },
      clearThumbDragOffset({ refs: e }) {
        e.set("thumbDragOffset", null);
      },
      setThumbDragStartValue({ refs: e, context: t }) {
        e.set("thumbDragStartValue", t.get("value").slice());
      },
      clearThumbDragStartValue({ refs: e }) {
        e.set("thumbDragStartValue", null);
      },
      setPointerValue(e) {
        queueMicrotask(() => {
          const { context: t, event: a, prop: n, refs: o } = e, r = X(e, a.point);
          if (r == null) return;
          const i = t.get("focusedIndex"), s = o.get("thumbDragStartValue"), c = ft(
            n("thumbCollisionBehavior"),
            i,
            r,
            t.get("value"),
            n("min"),
            n("max"),
            n("step"),
            n("minStepsBetweenThumbs"),
            s?.[i]
          );
          c.swapped && t.set("focusedIndex", c.index), t.set("value", c.values);
        });
      },
      focusActiveThumb({ scope: e, context: t }) {
        ze(() => {
          Ye(e, t.get("focusedIndex"))?.focus({ preventScroll: !0 });
        });
      },
      decrementThumbAtIndex(e) {
        const { context: t, event: a } = e, n = bt(e, a.index, a.step);
        t.set("value", n);
      },
      incrementThumbAtIndex(e) {
        const { context: t, event: a } = e, n = vt(e, a.index, a.step);
        t.set("value", n);
      },
      setFocusedThumbToMin(e) {
        const { context: t } = e, a = t.get("focusedIndex"), { min: n } = S(e, a);
        t.set("value", (o) => _(o, a, n));
      },
      setFocusedThumbToMax(e) {
        const { context: t } = e, a = t.get("focusedIndex"), { max: n } = S(e, a);
        t.set("value", (o) => _(o, a, n));
      },
      setValueAtIndex(e) {
        const { context: t, event: a } = e, n = ge(e, a.value, a.index);
        t.set("value", (o) => _(o, a.index, n));
      },
      setValue(e) {
        const { context: t, event: a } = e, n = ht(e, a.value);
        t.set("value", n);
      }
    }
  }
});
const F = pe.slider, D = xe("Slider"), Z = (e) => e === void 0 ? void 0 : Array.isArray(e) ? e : [e], J = [Number, Array], kt = O("Slider", "div", {
  props: {
    id: String,
    name: String,
    modelValue: J,
    defaultValue: J,
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    orientation: { type: String, default: "horizontal" },
    disabled: Boolean
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const a = Array.isArray(e.modelValue ?? e.defaultValue), { api: n } = we(Vt, xt, () => ({
      id: e.id,
      value: Z(e.modelValue),
      defaultValue: Z(e.defaultValue) ?? [e.min],
      min: e.min,
      max: e.max,
      step: e.step,
      orientation: e.orientation,
      disabled: e.disabled,
      thumbAlignment: "center",
      onValueChange: ({ value: o }) => t("update:modelValue", a ? o : o[0])
    }));
    return D.provide({ api: n, isVertical: () => e.orientation === "vertical" }), (o) => ({
      class: e.orientation === "vertical" ? "relative flex flex-col items-center h-48 w-5" : "relative flex flex-col w-full",
      attrs: n.value.getRootProps(),
      children: [
        o(),
        ...(e.name ? n.value.value : []).map((r, i) => C("input", { type: "hidden", name: a ? `${e.name}[${i ? "max" : "min"}]` : e.name, value: r, disabled: e.disabled }))
      ]
    });
  }
}), Mt = O("SliderLabel", "label", {
  recipe: F.label,
  setup() {
    const { api: e } = D.use();
    return () => ({ attrs: e.value.getLabelProps() });
  }
}), Nt = O("SliderControl", "div", {
  props: { marks: { type: Array, default: () => [] } },
  setup(e) {
    const { api: t, isVertical: a } = D.use();
    return (n) => {
      const o = a(), r = e.marks.map((i) => typeof i == "number" ? { value: i, label: void 0 } : i);
      return {
        class: ["relative flex w-full items-center", o && "h-full flex-col", r.length > 0 && (o ? "mr-12" : "mb-8")],
        attrs: t.value.getControlProps(),
        children: [
          n(),
          r.length > 0 && C("div", { class: o ? "absolute left-full inset-y-0 ml-2 pointer-events-none" : "absolute top-full left-0 w-full mt-1 pointer-events-none" }, [
            C("div", W(t.value.getMarkerGroupProps(), { class: "relative w-full h-full" }), r.map((i) => C("div", W(t.value.getMarkerProps(i), { class: ["absolute flex items-center", !o && "flex-col"] }), [
              C("span", { class: ["block rounded-full bg-muted-foreground", o ? "h-0.5 w-2" : "h-2 w-0.5"] }),
              i.label && C("span", { class: ["block text-xs text-muted-foreground whitespace-nowrap", o ? "ml-2" : "mt-1"] }, i.label)
            ])))
          ])
        ]
      };
    };
  }
}), Ft = O("SliderTrack", "div", {
  recipe: F.track,
  setup() {
    const { api: e } = D.use();
    return () => ({ attrs: e.value.getTrackProps() });
  }
}), _t = O("SliderRange", "div", {
  recipe: F.range,
  setup() {
    const { api: e } = D.use();
    return () => ({ attrs: e.value.getRangeProps() });
  }
}), Bt = O("SliderThumb", "span", {
  recipe: F.thumb,
  props: { index: { type: Number, default: 0 } },
  setup(e, { attrs: t }) {
    const { api: a } = D.use();
    return () => ({ attrs: { ...a.value.getThumbProps(e), ...t["aria-label"] ? { "aria-label": t["aria-label"], "aria-labelledby": null } : {} } });
  }
});
export {
  Mt as S,
  Nt as a,
  Ft as b,
  _t as c,
  Bt as d,
  kt as e
};
