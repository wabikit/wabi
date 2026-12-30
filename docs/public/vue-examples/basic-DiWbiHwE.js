import { p as ee, r as ye } from "./part-CTCpjATl.js";
import { c as Ee } from "./context-B_0qZMno.js";
import { c as Re, _ as be, K as y, g as Te, i as Me, C as Oe, d as M, f as Ne, Y as Ce, Z as Ae, R as O, m as we, o as $e } from "./zag-B7VnIp7w.js";
import { q as De } from "./query-Z7RvwDG0.js";
import { t as _e } from "./pointer-move-Bgs28Yly.js";
import { r as ke } from "./resize-observer-GoxbLb58.js";
import { o as Be } from "./mutation-observer-CTEZUOeE.js";
import { f as Le, g as Fe, r as ce, d as Ve, e as Ke, a as L, w as H, u as F, o as Ge, b as se } from "./mount-I33Pyruv.js";
var qe = Object.defineProperty, ue = (t) => {
  throw TypeError(t);
}, Ue = (t, e, n) => e in t ? qe(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, T = (t, e, n) => Ue(t, typeof e != "symbol" ? e + "" : e, n), We = (t, e, n) => e.has(t) || ue("Cannot " + n), oe = (t, e, n) => (We(t, e, "read from private field"), e.get(t)), He = (t, e, n) => e.has(t) ? ue("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, n), V = () => performance.now(), G, Ye = class {
  constructor(t) {
    T(this, "onTick", t), T(this, "frameId", null), T(this, "pausedAtMs", null), T(this, "context"), T(this, "cancelFrame", () => {
      this.frameId !== null && (cancelAnimationFrame(this.frameId), this.frameId = null);
    }), T(this, "setStartMs", (e) => {
      this.context.startMs = e;
    }), T(this, "start", () => {
      if (this.frameId !== null) return;
      const e = V();
      this.pausedAtMs !== null ? (this.context.startMs += e - this.pausedAtMs, this.pausedAtMs = null) : this.context.startMs = e, this.frameId = requestAnimationFrame(oe(this, G));
    }), T(this, "pause", () => {
      this.frameId !== null && (this.cancelFrame(), this.pausedAtMs = V());
    }), T(this, "stop", () => {
      this.frameId !== null && (this.cancelFrame(), this.pausedAtMs = null);
    }), He(this, G, (e) => {
      if (this.context.now = e, this.context.deltaMs = e - this.context.startMs, this.onTick(this.context) === !1) {
        this.stop();
        return;
      }
      this.frameId = requestAnimationFrame(oe(this, G));
    }), this.context = { now: 0, startMs: V(), deltaMs: 0 };
  }
  get elapsedMs() {
    return this.pausedAtMs !== null ? this.pausedAtMs - this.context.startMs : V() - this.context.startMs;
  }
};
G = /* @__PURE__ */ new WeakMap();
function Ze(t, e) {
  const n = new Ye(({ deltaMs: i }) => {
    if (i >= e)
      return t(), !1;
  });
  return n.start(), () => n.stop();
}
var Je = Re("splitter").parts("root", "panel", "resizeTrigger", "resizeTriggerIndicator"), K = Je.build(), $ = (t) => t.ids?.root ?? `splitter:${t.id}`, te = (t, e) => t.ids?.resizeTrigger?.(e) ?? `splitter:${t.id}:splitter:${e}`, Y = (t, e) => t.ids?.panel?.(e) ?? `splitter:${t.id}:panel:${e}`, fe = (t) => `splitter:${t.id}:global-cursor`, C = (t) => t.getById($(t)), Q = (t, e) => e != null ? t.getById(te(t, e)) : null, ge = (t) => be(t) && t.dataset.part === "panel" ? t.dataset.id : void 0, Xe = (t) => {
  let e = t?.previousElementSibling ?? null;
  for (; e; ) {
    const n = ge(e);
    if (n) return n;
    e = e.previousElementSibling;
  }
}, je = (t) => {
  let e = t?.nextElementSibling ?? null;
  for (; e; ) {
    const n = ge(e);
    if (n) return n;
    e = e.nextElementSibling;
  }
}, Z = (t, e) => {
  const [n, i] = e.split(":");
  if (n && i) return e;
  const r = Q(t, e), s = n || Xe(r), o = i || je(r);
  return s && o ? `${s}:${o}` : null;
}, Qe = (t, e) => {
  let n = e ? "col-resize" : "row-resize";
  return t.isAtMin && (n = e ? "e-resize" : "s-resize"), t.isAtMax && (n = e ? "w-resize" : "n-resize"), n;
}, ae = (t) => De(C(t), `[role=separator][data-ownedby='${CSS.escape($(t))}']`), pe = (t) => t.getDoc().getElementById(fe(t)), et = (t, e, n, i) => {
  const r = pe(t), s = `* { cursor: ${Qe(e, n)} !important; }`;
  if (r)
    r.textContent = s;
  else {
    const o = t.getDoc().createElement("style");
    i && (o.nonce = i), o.id = fe(t), o.textContent = s, t.getDoc().head.appendChild(o);
  }
}, tt = (t) => {
  pe(t)?.remove();
};
function nt({
  size: t,
  panels: e,
  pivotIndices: n
}) {
  let i = 0, r = 100, s = 0, o = 0;
  const a = n[0];
  y(a, () => "No pivot index found"), e.forEach((f, d) => {
    const { maxSize: g = 100, minSize: S = 0 } = f;
    d === a ? (i = S, r = g) : (s += S, o += g);
  });
  const l = Math.min(r, 100 - s), p = Math.max(i, 100 - o), z = t[a];
  return {
    valueMax: l,
    valueMin: p,
    valueNow: z
  };
}
function ze(t, e, n) {
  const [i, r] = n.split(":"), s = e.findIndex((z) => z.id === i), o = e.findIndex((z) => z.id === r);
  if (s === -1 || o === -1)
    return {
      beforeId: i || void 0,
      afterId: r || void 0,
      valueMax: void 0,
      valueMin: void 0,
      valueNow: void 0
    };
  const { valueMax: a, valueMin: l, valueNow: p } = nt({
    size: t,
    panels: e,
    pivotIndices: [s, o]
  });
  return {
    beforeId: i,
    afterId: r,
    valueMax: Math.round(a),
    valueMin: Math.round(l),
    valueNow: p != null ? Math.round(p) : void 0
  };
}
var ne = 10;
function k(t, e, n = ne) {
  return t.toFixed(n) === e.toFixed(n) ? 0 : t > e ? 1 : -1;
}
function E(t, e, n = ne) {
  return t == null || e == null ? !1 : k(t, e, n) === 0;
}
function Se(t, e, n) {
  if (t.length !== e.length)
    return !1;
  for (let i = 0; i < t.length; i++) {
    const r = t[i], s = e[i];
    if (!E(r, s, n))
      return !1;
  }
  return !0;
}
var ve = /^(-?\d*\.?\d+)(%|px|em|rem|vw|vh)?$/, it = /^(-?\d*\.?\d+)%$/;
function me(t, e) {
  if (!t) return 0;
  const n = t.getBoundingClientRect();
  return e === "horizontal" ? n.width : n.height;
}
function rt(t, e) {
  return me(t, e);
}
function st(t, e, n) {
  const i = n.ownerDocument.defaultView;
  if (i)
    switch (e) {
      case "px":
        return t;
      case "em": {
        const r = Number.parseFloat(i.getComputedStyle(n).fontSize);
        return t * r;
      }
      case "rem": {
        const r = Number.parseFloat(i.getComputedStyle(n.ownerDocument.documentElement).fontSize);
        return t * r;
      }
      case "vw":
        return t / 100 * i.innerWidth;
      case "vh":
        return t / 100 * i.innerHeight;
      default:
        return;
    }
}
function q(t, e, n) {
  if (t == null) return;
  if (typeof t == "number")
    return t;
  const i = t.trim().match(ve);
  if (!i) return;
  const r = Number.parseFloat(i[1]);
  if (!Number.isFinite(r)) return;
  const s = i[2];
  if (s == null || s === "%")
    return r;
  if (!e) return;
  const o = me(e, n);
  if (o === 0) return;
  const a = st(r, s, e);
  return a == null ? void 0 : a / o * 100;
}
function J(t) {
  if (t == null) return;
  if (typeof t == "number")
    return `${t}%`;
  const e = t.trim();
  if (it.test(e))
    return e;
  const n = e.match(ve);
  if (!n) return;
  const i = Number.parseFloat(n[1]);
  if (!Number.isFinite(i)) return;
  const r = n[2];
  return r == null ? `${i}%` : `${i}${r}`;
}
function U({
  sizes: t,
  panels: e,
  rootEl: n,
  orientation: i
}) {
  const r = Array(e.length);
  let s = 100, o = 0;
  for (let a = 0; a < e.length; a++) {
    const l = q(t?.[a], n, i);
    l != null && (o++, r[a] = l, s -= l);
  }
  for (let a = 0; a < e.length; a++) {
    if (r[a] != null) continue;
    const l = e.length - o, p = l > 0 ? s / l : 0;
    o++, r[a] = p, s -= p;
  }
  return r;
}
function le(t, e, n) {
  return t.map((i) => ({
    ...i,
    minSize: q(i.minSize, e, n),
    maxSize: q(i.maxSize, e, n),
    collapsedSize: q(i.collapsedSize, e, n)
  }));
}
function B(t, e) {
  const n = t.find((i) => i.id === e);
  return y(n, () => `Panel data not found for id "${e}"`), n;
}
function X(t, e) {
  return t.findIndex((n) => n === e || n.id === e.id);
}
function he(t, e) {
  return t.findIndex((n) => n.id === e);
}
function _(t, e, n) {
  const i = he(t, e.id), r = i === t.length - 1 ? [i - 1, i] : [i, i + 1], s = n[i];
  return { ...e, panelSize: s, pivotIndices: r };
}
function ot(t) {
  return t.sort((e, n) => {
    const i = e.order, r = n.order;
    return i == null && r == null ? 0 : i == null ? -1 : r == null ? 1 : i - r;
  });
}
function W(t) {
  return t.map((e) => e.id).sort().join(":");
}
function at(t) {
  return t.map((r) => r.id).sort().map((r) => {
    const s = t.find((o) => o.id === r);
    return JSON.stringify(s);
  }).join(",");
}
function lt({
  size: t,
  defaultSize: e,
  dragState: n,
  resolvedSizes: i,
  panels: r,
  panelIndex: s,
  horizontal: o,
  precision: a = 3
}) {
  const l = i[s], p = t ?? e, z = r[s];
  let f, d, g = 1;
  const S = o ? "Width" : "Height", m = z ? J(z.minSize) : void 0, h = z ? J(z.maxSize) : void 0, x = J(p);
  return l == null ? x != null ? x.endsWith("%") ? f = Number.parseFloat(x).toPrecision(a) : (d = dt({
    basis: x,
    minSize: m,
    maxSize: h
  }), f = "0", g = 0) : f = "1" : r.length === 1 ? f = "1" : f = l.toPrecision(a), {
    flexBasis: d ?? 0,
    flexGrow: f,
    flexShrink: g,
    ...m ? { [`min${S}`]: m } : {},
    ...h ? { [`max${S}`]: h } : {},
    // Without this, Panel sizes may be unintentionally overridden by their content
    overflow: "hidden",
    // Disable pointer events inside of a panel during resize
    // This avoid edge cases like nested iframes
    pointerEvents: n !== null ? "none" : void 0
  };
}
function dt({
  basis: t,
  minSize: e,
  maxSize: n
}) {
  return `clamp(${e ?? "0%"}, ${t}, ${n ?? "100%"})`;
}
function ct(t, e) {
  const { state: n, send: i, prop: r, computed: s, context: o, scope: a } = t, l = s("horizontal"), p = n.matches("dragging"), z = r("registry"), f = r("orientation"), d = r("panels"), g = o.get("panels"), S = () => {
    const c = o.get("size");
    return c.length > 0 ? c : U({
      sizes: r("size") ?? r("defaultSize"),
      panels: d,
      rootEl: null,
      orientation: f
    });
  }, m = (c) => {
    const u = d.findIndex((I) => I.id === c), v = r("size")?.[u], P = r("defaultSize")?.[u], R = o.get("dragState");
    return lt({
      size: v,
      defaultSize: P,
      dragState: R,
      resolvedSizes: o.get("size"),
      panels: d,
      panelIndex: u,
      horizontal: l
    });
  }, h = (c) => {
    const [u, v] = c.split(":");
    if (u && v) return c;
    if (u) {
      const P = d.findIndex((I) => I.id === u), R = d[P + 1];
      return R ? `${u}:${R.id}` : c;
    }
    if (v) {
      const P = d.findIndex((I) => I.id === v), R = d[P - 1];
      return R ? `${R.id}:${v}` : c;
    }
    return c;
  }, x = (c) => {
    const { id: u, disabled: v } = c, P = o.get("dragState")?.resizeTriggerId === u, R = P || n.matches("focused") && o.get("keyboardState")?.resizeTriggerId === u;
    return {
      dragging: P,
      focused: R,
      disabled: !!v
    };
  };
  return {
    dragging: p,
    orientation: f,
    getPanels() {
      return d;
    },
    getPanelById(c) {
      return B(d, c);
    },
    getItems() {
      return d.flatMap((c, u, v) => {
        const P = v[u + 1];
        return c && P ? [
          { type: "panel", id: c.id },
          { type: "handle", id: `${c.id}:${P.id}` }
        ] : [{ type: "panel", id: c.id }];
      });
    },
    getSizes() {
      return S();
    },
    setSizes(c) {
      i({ type: "SIZE.SET", size: c });
    },
    resetSizes() {
      i({ type: "SIZE.RESET" });
    },
    collapsePanel(c) {
      i({ type: "PANEL.COLLAPSE", id: c });
    },
    expandPanel(c, u) {
      i({ type: "PANEL.EXPAND", id: c, minSize: u });
    },
    resizePanel(c, u) {
      i({ type: "PANEL.RESIZE", id: c, size: u });
    },
    getPanelSize(c) {
      const u = o.get("panels"), v = S(), P = B(u, c), { panelSize: R } = _(u, P, v);
      return y(R != null, () => `Panel size not found for panel "${P.id}"`), R;
    },
    isPanelCollapsed(c) {
      const u = o.get("panels"), v = S(), P = B(u, c), { collapsedSize: R = 0, collapsible: I, panelSize: b } = _(u, P, v);
      return y(b != null, () => `Panel size not found for panel "${P.id}"`), I === !0 && E(b, R);
    },
    isPanelExpanded(c) {
      const u = o.get("panels"), v = S(), P = B(u, c), { collapsedSize: R = 0, collapsible: I, panelSize: b } = _(u, P, v);
      return y(b != null, () => `Panel size not found for panel "${P.id}"`), !I || k(b, R) > 0;
    },
    getLayout() {
      return W(r("panels"));
    },
    getRootProps() {
      return e.element({
        ...K.root.attrs,
        "data-orientation": f,
        "data-dragging": M(p),
        id: $(a),
        dir: r("dir"),
        style: {
          display: "flex",
          flexDirection: l ? "row" : "column",
          height: "100%",
          width: "100%",
          overflow: "hidden"
        }
      });
    },
    getPanelProps(c) {
      const { id: u } = c;
      return e.element({
        ...K.panel.attrs,
        "data-orientation": f,
        "data-dragging": M(p),
        dir: r("dir"),
        "data-id": u,
        "data-index": he(r("panels"), u),
        id: Y(a, u),
        "data-ownedby": $(a),
        style: m(u)
      });
    },
    getResizeTriggerState: x,
    getResizeTriggerIndicator(c) {
      const u = x(c);
      return e.element({
        ...K.resizeTriggerIndicator.attrs,
        "data-orientation": f,
        "data-focus": M(u.focused),
        "data-dragging": M(u.dragging),
        "data-disabled": M(u.disabled),
        "data-ownedby": $(a)
      });
    },
    getResizeTriggerProps(c) {
      const { id: u } = c, v = x(c), P = h(u), R = ze(S(), g, P);
      return e.element({
        ...K.resizeTrigger.attrs,
        dir: r("dir"),
        id: te(a, u),
        role: "separator",
        "data-id": u,
        "data-ownedby": $(a),
        tabIndex: v.disabled ? void 0 : 0,
        "aria-valuenow": R.valueNow,
        "aria-valuemin": R.valueMin,
        "aria-valuemax": R.valueMax,
        "data-orientation": f,
        "aria-orientation": f,
        "aria-controls": R.beforeId && R.afterId ? `${Y(a, R.beforeId)} ${Y(a, R.afterId)}` : void 0,
        "data-focus": M(v.focused),
        "data-dragging": M(v.dragging),
        "data-disabled": M(v.disabled),
        style: {
          touchAction: "none",
          userSelect: "none",
          WebkitUserSelect: "none",
          flex: "0 0 auto",
          pointerEvents: v.disabled || v.dragging && !v.focused ? "none" : void 0,
          cursor: v.disabled || z ? void 0 : l ? "col-resize" : "row-resize",
          [l ? "minHeight" : "minWidth"]: "0"
        },
        onPointerDown(I) {
          if (!Me(I)) return;
          if (v.disabled) {
            I.preventDefault();
            return;
          }
          if (I.currentTarget.focus({ preventScroll: !0 }), z)
            return;
          const b = Oe(I);
          i({ type: "POINTER_DOWN", id: u, point: b }), I.currentTarget.setPointerCapture(I.pointerId), I.preventDefault(), I.stopPropagation();
        },
        onPointerUp(I) {
          v.disabled || I.currentTarget.hasPointerCapture(I.pointerId) && I.currentTarget.releasePointerCapture(I.pointerId);
        },
        onPointerOver() {
          v.disabled || z || i({ type: "POINTER_OVER", id: u });
        },
        onPointerLeave() {
          v.disabled || z || i({ type: "POINTER_LEAVE", id: u });
        },
        onBlur() {
          v.disabled || i({ type: "BLUR" });
        },
        onFocus() {
          v.disabled || i({ type: "FOCUS", id: u });
        },
        onKeyDown(I) {
          if (I.defaultPrevented || v.disabled) return;
          const b = r("keyboardResizeBy");
          let A = 0;
          I.shiftKey ? A = 10 : b != null ? A = b : A = 1;
          const Pe = {
            Enter() {
              i({ type: "ENTER", id: u });
            },
            ArrowUp() {
              i({ type: "KEYBOARD_MOVE", id: u, delta: l ? 0 : -A });
            },
            ArrowDown() {
              i({ type: "KEYBOARD_MOVE", id: u, delta: l ? 0 : A });
            },
            ArrowLeft() {
              i({ type: "KEYBOARD_MOVE", id: u, delta: l ? -A : 0 });
            },
            ArrowRight() {
              i({ type: "KEYBOARD_MOVE", id: u, delta: l ? A : 0 });
            },
            Home() {
              i({ type: "KEYBOARD_MOVE", id: u, delta: -100 });
            },
            End() {
              i({ type: "KEYBOARD_MOVE", id: u, delta: 100 });
            },
            F6() {
              i({ type: "FOCUS.CYCLE", id: u, shiftKey: I.shiftKey });
            }
          }, Ie = Te(I, {
            dir: r("dir"),
            orientation: f
          }), re = Pe[Ie];
          re && (re(I), I.preventDefault());
        }
      });
    }
  };
}
function ut({
  panels: t,
  prevLayout: e,
  prevGroupSize: n,
  nextGroupSize: i
}) {
  if (n <= 0 || i <= 0)
    return e;
  const r = [...e], s = [];
  let o = 0, a = 0;
  if (t.forEach((f, d) => {
    if (f.resizeBehavior === "preserve-pixel-size") {
      const S = e[d] / 100 * n / i * 100;
      r[d] = S, o += S;
    } else
      s.push(d), a += e[d];
  }), s.length === 0) {
    const f = r.reduce((g, S) => g + S, 0);
    if (E(f, 100))
      return r;
    if (f <= 0)
      return e;
    const d = 100 / f;
    return r.map((g) => g * d);
  }
  const l = 100 - o;
  if (l <= 0) {
    const f = r.reduce((g, S) => g + S, 0);
    if (E(f, 100))
      return r;
    const d = 100 / Math.max(f, 1);
    return r.map((g) => g * d);
  }
  if (E(a, 0)) {
    const f = l / s.length;
    return s.forEach((d) => {
      r[d] = f;
    }), r;
  }
  s.forEach((f) => {
    r[f] = e[f] / a * l;
  });
  const p = r.reduce((f, d) => f + d, 0);
  if (E(p, 100))
    return r;
  const z = 100 / p;
  return r.map((f) => f * z);
}
function D({ panels: t, index: e, size: n }) {
  const i = t[e];
  y(i, () => `Panel data not found for index ${e}`);
  let { collapsedSize: r = 0, collapsible: s, maxSize: o = 100, minSize: a = 0 } = i;
  if (k(n, a) < 0)
    if (s) {
      const l = (r + a) / 2;
      k(n, l) < 0 ? n = r : n = a;
    } else
      n = a;
  return n = Math.min(o, n), n = parseFloat(n.toFixed(ne)), n;
}
function w(t) {
  let { delta: e, initialSize: n, panels: i, pivotIndices: r, prevSize: s, trigger: o } = t;
  if (E(e, 0))
    return n;
  const a = [...n], [l, p] = r;
  y(l, () => "Invalid first pivot index"), y(p, () => "Invalid second pivot index");
  let z = 0;
  if (o === "keyboard") {
    {
      const d = e < 0 ? p : l, g = i[d];
      y(g, () => `Panel data not found for index ${d}`);
      const { collapsedSize: S = 0, collapsible: m, minSize: h = 0 } = g;
      if (m) {
        const x = n[d];
        if (y(x, () => `Previous size not found for panel index ${d}`), E(x, S)) {
          const c = h - x;
          k(c, Math.abs(e)) > 0 && (e = e < 0 ? 0 - c : c);
        }
      }
    }
    {
      const d = e < 0 ? l : p, g = i[d];
      y(g, () => `No panel data found for index ${d}`);
      const { collapsedSize: S = 0, collapsible: m, minSize: h = 0 } = g;
      if (m) {
        const x = n[d];
        if (y(x, () => `Previous size not found for panel index ${d}`), E(x, h)) {
          const c = x - S;
          k(c, Math.abs(e)) > 0 && (e = e < 0 ? 0 - c : c);
        }
      }
    }
  }
  {
    const d = e < 0 ? 1 : -1;
    let g = e < 0 ? p : l, S = 0;
    for (; ; ) {
      const h = n[g];
      y(h, () => `Previous size not found for panel index ${g}`);
      const c = D({
        panels: i,
        index: g,
        size: 100
      }) - h;
      if (S += c, g += d, g < 0 || g >= i.length)
        break;
    }
    const m = Math.min(Math.abs(e), Math.abs(S));
    e = e < 0 ? 0 - m : m;
  }
  {
    let g = e < 0 ? l : p;
    for (; g >= 0 && g < i.length; ) {
      const S = Math.abs(e) - Math.abs(z), m = n[g];
      y(m, () => `Previous size not found for panel index ${g}`);
      const h = m - S, x = D({ panels: i, index: g, size: h });
      if (!E(m, x) && (z += m - x, a[g] = x, z.toPrecision(3).localeCompare(Math.abs(e).toPrecision(3), void 0, {
        numeric: !0
      }) >= 0))
        break;
      e < 0 ? g-- : g++;
    }
  }
  if (Se(s, a))
    return s;
  {
    const d = e < 0 ? p : l, g = n[d];
    y(g, () => `Previous size not found for panel index ${d}`);
    const S = g + z, m = D({ panels: i, index: d, size: S });
    if (a[d] = m, !E(m, S)) {
      let h = S - m, c = e < 0 ? p : l;
      for (; c >= 0 && c < i.length; ) {
        const u = a[c];
        y(u, () => `Previous size not found for panel index ${c}`);
        const v = u + h, P = D({ panels: i, index: c, size: v });
        if (E(u, P) || (h -= P - u, a[c] = P), E(h, 0))
          break;
        e > 0 ? c-- : c++;
      }
    }
  }
  const f = a.reduce((d, g) => g + d, 0);
  return E(f, 100) ? a : s;
}
function j({ size: t, panels: e }) {
  const n = [...t], i = n.reduce((s, o) => s + o, 0);
  if (n.length !== e.length)
    throw Error(`Invalid ${e.length} panel size: ${n.map((s) => `${s}%`).join(", ")}`);
  if (!E(i, 100) && n.length > 0)
    for (let s = 0; s < e.length; s++) {
      const o = n[s];
      y(o, () => `No size data found for index ${s}`);
      const a = 100 / i * o;
      n[s] = a;
    }
  let r = 0;
  for (let s = 0; s < e.length; s++) {
    const o = n[s];
    y(o, () => `No size data found for index ${s}`);
    const a = D({ panels: e, index: s, size: o });
    o != a && (r += o - a, n[s] = a);
  }
  if (!E(r, 0))
    for (let s = 0; s < e.length; s++) {
      const o = n[s];
      y(o, () => `No size data found for index ${s}`);
      const a = o + r, l = D({ panels: e, index: s, size: a });
      if (o !== l && (r -= l - o, n[s] = l, E(r, 0)))
        break;
    }
  return n;
}
var ft = Ne({
  props({ props: t }) {
    return we(t, ["panels"]), {
      orientation: "horizontal",
      defaultSize: [],
      dir: "ltr",
      ...t,
      panels: ot(t.panels)
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop: t, bindable: e, getContext: n, getRefs: i }) {
    return {
      panels: e(() => ({
        defaultValue: le(t("panels"), null, t("orientation"))
      })),
      size: e(() => ({
        defaultValue: [],
        isEqual(r, s) {
          return s != null && Se(r, s);
        },
        onChange(r) {
          const s = n(), o = i();
          if (o.get("suppressOnResize")) return;
          const a = o.get("panelSizeBeforeCollapse"), l = Object.fromEntries(a.entries()), p = s.get("dragState")?.resizeTriggerId ?? null, z = W(t("panels"));
          t("onResize")?.({
            size: r,
            layout: z,
            resizeTriggerId: p,
            expandToSizes: l
          });
        }
      })),
      dragState: e(() => ({
        defaultValue: null
      })),
      keyboardState: e(() => ({
        defaultValue: null
      }))
    };
  },
  watch({ track: t, action: e, prop: n }) {
    t(
      [
        () => at(n("panels")),
        () => JSON.stringify(n("size") ?? []),
        () => JSON.stringify(n("defaultSize") ?? [])
      ],
      () => {
        e(["syncSize"]);
      }
    );
  },
  refs() {
    return {
      panelSizeBeforeCollapse: /* @__PURE__ */ new Map(),
      prevDelta: 0,
      panelIdToLastNotifiedSizeMap: /* @__PURE__ */ new Map(),
      initialSize: null,
      prevInitialLayout: null,
      prevGroupSize: null,
      lastRequestedSize: null,
      suppressOnResize: !1
    };
  },
  computed: {
    horizontal({ prop: t }) {
      return t("orientation") === "horizontal";
    }
  },
  on: {
    "SIZE.SET": {
      actions: ["setSize"]
    },
    "SIZE.RESET": {
      actions: ["resetSize"]
    },
    "PANEL.COLLAPSE": {
      actions: ["collapsePanel"]
    },
    "PANEL.EXPAND": {
      actions: ["expandPanel"]
    },
    "PANEL.RESIZE": {
      actions: ["resizePanel"]
    },
    "ROOT.RESIZE": {
      actions: ["syncSize"]
    }
  },
  entry: ["syncSize"],
  exit: ["clearGlobalCursor"],
  effects: ["trackResizeHandles", "trackRootResize"],
  states: {
    idle: {
      entry: ["clearDraggingState", "clearKeyboardState"],
      on: {
        POINTER_OVER: {
          target: "hover:temp",
          actions: ["setKeyboardState"]
        },
        FOCUS: {
          target: "focused",
          actions: ["setKeyboardState"]
        },
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setDraggingState"]
        }
      }
    },
    "hover:temp": {
      effects: ["waitForHoverDelay"],
      on: {
        HOVER_DELAY: {
          target: "hover"
        },
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setDraggingState"]
        },
        POINTER_LEAVE: {
          target: "idle"
        }
      }
    },
    hover: {
      tags: ["focus"],
      on: {
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setDraggingState"]
        },
        POINTER_LEAVE: {
          target: "idle"
        }
      }
    },
    focused: {
      tags: ["focus"],
      on: {
        BLUR: {
          target: "idle"
        },
        ENTER: {
          actions: ["collapseOrExpandPanel"]
        },
        POINTER_DOWN: {
          target: "dragging",
          actions: ["setDraggingState"]
        },
        KEYBOARD_MOVE: {
          actions: ["invokeOnResizeStart", "setKeyboardValue", "invokeOnResizeEnd"]
        },
        "FOCUS.CYCLE": {
          actions: ["focusNextResizeTrigger"]
        }
      }
    },
    dragging: {
      tags: ["focus"],
      effects: ["trackPointerMove"],
      entry: ["invokeOnResizeStart"],
      on: {
        POINTER_MOVE: {
          actions: ["setPointerValue", "setGlobalCursor"]
        },
        POINTER_UP: [
          {
            guard: "isResizeTriggerFocused",
            target: "focused",
            actions: ["invokeOnResizeEnd", "setKeyboardState", "clearDraggingState", "clearGlobalCursor"]
          },
          {
            target: "idle",
            actions: ["invokeOnResizeEnd", "clearGlobalCursor"]
          }
        ]
      }
    }
  },
  implementations: {
    guards: {
      isResizeTriggerFocused({ context: t, scope: e }) {
        const n = t.get("dragState");
        return e.isActiveElement(Q(e, n?.resizeTriggerId));
      }
    },
    effects: {
      trackResizeHandles: ({ prop: t, scope: e, send: n }) => {
        const i = t("registry");
        if (!i) return;
        let r = [];
        const s = () => {
          r.forEach((a) => a()), r = ae(e).map((a) => {
            const l = a.dataset.id;
            if (l)
              return i.register({
                id: te(e, l),
                element: a,
                orientation: t("orientation"),
                onActivate(p) {
                  n({ type: "POINTER_DOWN", id: l, point: p });
                },
                onDeactivate() {
                  n({ type: "POINTER_UP" });
                }
              });
          }).filter(Boolean);
        };
        s();
        const o = Be(C(e), {
          callback: s
        });
        return () => {
          r.forEach((a) => a()), o?.();
        };
      },
      trackRootResize: ({ scope: t, send: e }) => {
        const n = C(t);
        if (n)
          return ke.observe(n, () => {
            e({ type: "ROOT.RESIZE" });
          });
      },
      waitForHoverDelay: ({ send: t }) => Ze(() => {
        t({ type: "HOVER_DELAY" });
      }, 250),
      trackPointerMove: ({ scope: t, send: e }) => {
        const n = t.getDoc();
        return _e(n, {
          onPointerMove(i) {
            e({ type: "POINTER_MOVE", point: i.point });
          },
          onPointerUp() {
            e({ type: "POINTER_UP" });
          }
        });
      }
    },
    actions: {
      setSize(t) {
        const { context: e, event: n, prop: i, scope: r } = t, s = n.size, o = e.get("size"), a = e.get("panels"), l = j({
          size: U({
            sizes: s,
            panels: i("panels"),
            rootEl: C(r),
            orientation: i("orientation")
          }),
          panels: a
        });
        O(o, l) || N(t, l);
      },
      resetSize(t) {
        const { refs: e, context: n, prop: i, scope: r } = t, o = e.get("initialSize") ?? j({
          size: U({
            sizes: i("size") ?? i("defaultSize"),
            panels: i("panels"),
            rootEl: C(r),
            orientation: i("orientation")
          }),
          panels: n.get("panels")
        });
        N(t, o);
      },
      syncSize(t) {
        const { context: e, scope: n, prop: i, refs: r } = t, s = C(n);
        if (!s) return;
        const o = i("orientation"), a = rt(s, o);
        if (a <= 0) return;
        const l = le(i("panels"), s, i("orientation"));
        e.set("panels", l);
        const p = i("size") ?? i("defaultSize"), z = `${W(i("panels"))}:${JSON.stringify(i("size") ?? [])}:${JSON.stringify(i("defaultSize") ?? [])}`, f = r.get("prevGroupSize"), d = e.get("size"), g = U({
          sizes: p,
          panels: i("panels"),
          rootEl: s,
          orientation: o
        }), m = f != null && f !== a && d.length === l.length ? ut({
          panels: l,
          prevLayout: d,
          prevGroupSize: f,
          nextGroupSize: a
        }) : g, h = j({
          size: m,
          panels: l
        });
        r.get("prevInitialLayout") !== z && (r.set("initialSize", h), r.set("prevInitialLayout", z));
        const x = e.get("size");
        O(x, h) || (r.set("suppressOnResize", i("size") != null || x.length === 0), e.set("size", h), r.set("suppressOnResize", !1)), r.set("prevGroupSize", a);
      },
      setDraggingState({ context: t, event: e, prop: n, scope: i }) {
        const r = n("orientation"), s = t.get("size"), o = e.id, a = Z(i, o);
        if (!a || !C(i)) return;
        const p = Q(i, o);
        y(p, () => `Drag handle element not found for id "${o}"`);
        const z = r === "horizontal" ? e.point.x : e.point.y;
        t.set("dragState", {
          resizeTriggerId: e.id,
          resolvedResizeTriggerId: a,
          resizeTriggerRect: p.getBoundingClientRect(),
          initialCursorPosition: z,
          initialSize: s
        });
      },
      clearDraggingState({ context: t }) {
        t.set("dragState", null);
      },
      setKeyboardState({ context: t, event: e, scope: n }) {
        const i = e.id ?? t.get("dragState")?.resizeTriggerId;
        i != null && t.set("keyboardState", {
          resizeTriggerId: i,
          resolvedResizeTriggerId: Z(n, i)
        });
      },
      clearKeyboardState({ context: t }) {
        t.set("keyboardState", null);
      },
      collapsePanel(t) {
        const { context: e, event: n, refs: i } = t, r = e.get("size"), s = e.get("panels"), o = s.find((a) => a.id === n.id);
        if (y(o, () => `Panel data not found for id "${n.id}"`), o.collapsible) {
          const { collapsedSize: a = 0, panelSize: l, pivotIndices: p } = _(s, o, r);
          if (y(l != null, () => `Panel size not found for panel "${o.id}"`), !E(l, a)) {
            i.get("panelSizeBeforeCollapse").set(o.id, l);
            const f = X(s, o) === s.length - 1 ? l - a : a - l, d = w({
              delta: f,
              initialSize: r,
              panels: s,
              pivotIndices: p,
              prevSize: r,
              trigger: "imperative-api"
            });
            O(r, d) || N(t, d);
          }
        }
      },
      expandPanel(t) {
        const { context: e, event: n, refs: i } = t, r = e.get("panels"), s = e.get("size"), o = r.find((a) => a.id === n.id);
        if (y(o, () => `Panel data not found for id "${n.id}"`), o.collapsible) {
          const {
            collapsedSize: a = 0,
            panelSize: l = 0,
            minSize: p = 0,
            pivotIndices: z
          } = _(r, o, s), f = n.minSize ?? p;
          if (E(l, a)) {
            const d = i.get("panelSizeBeforeCollapse").get(o.id), g = d != null && d >= f ? d : f, m = X(r, o) === r.length - 1 ? l - g : g - l, h = w({
              delta: m,
              initialSize: s,
              panels: r,
              pivotIndices: z,
              prevSize: s,
              trigger: "imperative-api"
            });
            O(s, h) || N(t, h);
          }
        }
      },
      resizePanel(t) {
        const { context: e, event: n } = t, i = e.get("size"), r = e.get("panels"), s = B(r, n.id), o = n.size, { panelSize: a, pivotIndices: l } = _(r, s, i);
        y(a != null, () => `Panel size not found for panel "${s.id}"`);
        const z = X(r, s) === r.length - 1 ? a - o : o - a, f = w({
          delta: z,
          initialSize: i,
          panels: r,
          pivotIndices: l,
          prevSize: i,
          trigger: "imperative-api"
        });
        O(i, f) || N(t, f);
      },
      setPointerValue(t) {
        const { context: e, event: n, prop: i, scope: r } = t, s = e.get("dragState");
        if (!s) return;
        const { resolvedResizeTriggerId: o, initialSize: a, initialCursorPosition: l } = s, p = e.get("panels"), z = C(r);
        y(z, () => "Panel group element not found");
        const f = o.split(":").map((v) => p.findIndex((P) => P.id === v)), d = i("orientation") === "horizontal", g = d ? n.point.x : n.point.y, S = z.getBoundingClientRect(), m = d ? S.width : S.height, x = (g - l) / m * 100, c = e.get("size"), u = w({
          delta: x,
          initialSize: a ?? c,
          panels: p,
          pivotIndices: f,
          prevSize: c,
          trigger: "mouse-or-touch"
        });
        O(c, u) || N(t, u);
      },
      setKeyboardValue(t) {
        const { context: e, event: n } = t, i = e.get("panels"), r = Z(t.scope, n.id);
        if (!r) return;
        const s = n.delta, o = r.split(":").map((p) => i.findIndex((z) => z.id === p)), a = e.get("size"), l = w({
          delta: s,
          initialSize: a,
          panels: i,
          pivotIndices: o,
          prevSize: a,
          trigger: "keyboard"
        });
        O(a, l) || N(t, l);
      },
      invokeOnResizeEnd({ context: t, prop: e, refs: n }) {
        queueMicrotask(() => {
          const i = t.get("dragState");
          e("onResizeEnd")?.({
            size: n.get("lastRequestedSize") ?? t.get("size"),
            resizeTriggerId: i?.resizeTriggerId ?? null
          });
        });
      },
      invokeOnResizeStart({ prop: t }) {
        queueMicrotask(() => {
          t("onResizeStart")?.();
        });
      },
      collapseOrExpandPanel(t) {
        const { context: e, refs: n } = t, i = e.get("panels"), r = e.get("size"), s = e.get("keyboardState")?.resolvedResizeTriggerId, [o, a] = s?.split(":") ?? [], l = i.findIndex((S) => S.id === o);
        if (l === -1) return;
        const p = i[l];
        y(p, () => `No panel data found for index ${l}`);
        const z = r[l], { collapsedSize: f = 0, collapsible: d, minSize: g = 0 } = p;
        if (z != null && d) {
          const S = [o, a].map(
            (h) => i.findIndex((x) => x.id === h)
          ), m = w({
            delta: E(z, f) ? g - f : f - z,
            initialSize: n.get("initialSize") ?? r,
            panels: i,
            pivotIndices: S,
            prevSize: r,
            trigger: "keyboard"
          });
          O(r, m) || N(t, m);
        }
      },
      setGlobalCursor(t) {
        const { context: e, scope: n, prop: i } = t;
        if (i("registry")) return;
        const s = e.get("dragState");
        if (!s) return;
        const o = e.get("panels"), a = i("orientation") === "horizontal", [l] = s.resolvedResizeTriggerId.split(":"), p = o.findIndex((h) => h.id === l), z = o[p], f = e.get("size"), d = ze(f, o, s.resolvedResizeTriggerId), g = E(d.valueNow, d.valueMin) || E(d.valueNow, z.collapsedSize), S = E(d.valueNow, d.valueMax);
        et(n, { isAtMin: g, isAtMax: S }, a, i("nonce"));
      },
      clearGlobalCursor({ scope: t }) {
        tt(t);
      },
      focusNextResizeTrigger({ event: t, scope: e }) {
        const n = ae(e), i = n.findIndex((s) => s.dataset.id === t.id);
        (t.shiftKey ? Ce(n, i) : Ae(n, i))?.focus();
      }
    }
  }
});
function N(t, e) {
  const { refs: n, prop: i, context: r } = t, s = r.get("panels"), o = i("onCollapse"), a = i("onExpand"), l = i("onResize"), p = i("onResizeStart"), z = i("onResizeEnd"), f = n.get("panelIdToLastNotifiedSizeMap"), d = r.get("dragState"), g = r.get("keyboardState"), S = d === null && g === null;
  if (n.set("lastRequestedSize", e), S && p && queueMicrotask(() => {
    p();
  }), i("size") == null)
    r.set("size", e);
  else if (l) {
    const m = n.get("panelSizeBeforeCollapse"), h = Object.fromEntries(m.entries()), x = d?.resizeTriggerId ?? null, c = W(i("panels"));
    l({
      size: e,
      layout: c,
      resizeTriggerId: x,
      expandToSizes: h
    });
  }
  e.forEach((m, h) => {
    const x = s[h];
    y(x, () => `Panel data not found for index ${h}`);
    const { collapsedSize: c = 0, collapsible: u, id: v } = x, P = f.get(v);
    (P == null || m !== P) && (f.set(v, m), u && P != null && (o || a) && (E(P, c) && !E(m, c) && a?.({ panelId: v, size: m }), !E(P, c) && E(m, c) && o?.({ panelId: v, size: m })));
  }), S && z && queueMicrotask(() => {
    z({
      size: e,
      resizeTriggerId: null
      // Programmatic changes don't have a resize trigger
    });
  });
}
const xe = ye.splitter, ie = Ee("Splitter"), gt = ee("Splitter", "div", {
  props: {
    id: String,
    panels: { type: Array, required: !0 },
    orientation: { type: String, default: "horizontal" },
    /** Percentages, use with v-model:size. */
    size: Array,
    defaultSize: Array
  },
  emits: { "update:size": (t) => !0 },
  setup(t, { emit: e }) {
    const { api: n, service: i } = $e(ft, ct, () => ({
      id: t.id,
      panels: t.panels,
      orientation: t.orientation,
      size: t.size,
      defaultSize: t.defaultSize,
      onResize: ({ size: o }) => e("update:size", o)
    }));
    ie.provide({ api: n });
    const r = ce();
    let s;
    return Le(() => {
      s = new IntersectionObserver((o) => {
        o.some((a) => a.isIntersecting) && (i.send({ type: "ROOT.RESIZE" }), i.context.get("size").length > 0 && s?.disconnect());
      }), s.observe(r.value);
    }), Fe(() => s?.disconnect()), () => ({ attrs: { ...n.value.getRootProps(), ref: r } });
  }
}), de = ee("SplitterPanel", "div", {
  recipe: xe.panel,
  props: { id: { type: String, required: !0 } },
  setup(t) {
    const { api: e } = ie.use();
    return () => ({ attrs: e.value.getPanelProps(t) });
  }
}), pt = ee("SplitterResizeTrigger", "div", {
  recipe: xe.resize_trigger,
  props: { id: { type: String, required: !0 } },
  setup(t, { attrs: e }) {
    const { api: n } = ie.use();
    return () => ({ attrs: { ...n.value.getResizeTriggerProps(t), "aria-label": e["aria-label"] ?? "Resize panels" } });
  }
}), zt = { class: "h-48" }, Et = /* @__PURE__ */ Ve({
  __name: "basic",
  setup(t) {
    const e = ce([30, 70]);
    return (n, i) => (Ge(), Ke("div", zt, [
      L(F(gt), {
        size: e.value,
        "onUpdate:size": i[0] || (i[0] = (r) => e.value = r),
        panels: [{ id: "list", minSize: 20 }, { id: "detail", minSize: 30 }],
        class: "rounded-md border border-border"
      }, {
        default: H(() => [
          L(F(de), {
            id: "list",
            class: "p-4 text-sm"
          }, {
            default: H(() => [...i[1] || (i[1] = [
              se("List", -1)
            ])]),
            _: 1
          }),
          L(F(pt), {
            id: "list:detail",
            "aria-label": "Resize the list"
          }),
          L(F(de), {
            id: "detail",
            class: "p-4 text-sm"
          }, {
            default: H(() => [...i[2] || (i[2] = [
              se("Detail", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["size"])
    ]));
  }
});
export {
  Et as default
};
