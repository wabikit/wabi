import { _ as zt, X as jt, am as Ft, an as Ut, V as qt } from "./zag-DHpu21T6.js";
import { r as Gt } from "./raf-BdJpLtVt.js";
import { g as Kt } from "./computed-style-CRIyUVyN.js";
const Zt = ["top", "right", "bottom", "left"], j = Math.min, k = Math.max, it = Math.round, ot = Math.floor, _ = (t) => ({
  x: t,
  y: t
}), Jt = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function vt(t, e, n) {
  return k(t, j(e, n));
}
function V(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function U(t) {
  return t.split("-")[0];
}
function J(t) {
  return t.split("-")[1];
}
function xt(t) {
  return t === "x" ? "y" : "x";
}
function rt(t) {
  return t === "y" ? "height" : "width";
}
function W(t) {
  const e = t[0];
  return e === "t" || e === "b" ? "y" : "x";
}
function bt(t) {
  return xt(W(t));
}
function Qt(t, e, n) {
  n === void 0 && (n = !1);
  const o = J(t), i = bt(t), s = rt(i);
  let r = i === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return e.reference[s] > e.floating[s] && (r = st(r)), [r, st(r)];
}
function te(t) {
  const e = st(t);
  return [wt(t), e, wt(e)];
}
function wt(t) {
  return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
}
function ee(t, e, n) {
  return W(t) === "y" ? e !== !!n ? ["left", "right"] : ["right", "left"] : e ? ["top", "bottom"] : ["bottom", "top"];
}
function ne(t, e, n, o) {
  const i = J(t);
  let s = ee(t, n === "start", o);
  return i && (s = s.map((r) => r + "-" + i), e && (s = s.concat(s.map(wt)))), s;
}
function st(t) {
  const e = U(t);
  return Jt[e] + t.slice(e.length);
}
function oe(t) {
  var e, n, o, i;
  return {
    top: (e = t.top) != null ? e : 0,
    right: (n = t.right) != null ? n : 0,
    bottom: (o = t.bottom) != null ? o : 0,
    left: (i = t.left) != null ? i : 0
  };
}
function Ht(t) {
  return typeof t != "number" ? oe(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function ct(t) {
  const {
    x: e,
    y: n,
    width: o,
    height: i
  } = t;
  return {
    width: o,
    height: i,
    top: n,
    left: e,
    right: e + o,
    bottom: n + i,
    x: e,
    y: n
  };
}
function Pt(t, e, n) {
  let {
    reference: o,
    floating: i
  } = t;
  const s = W(e), r = bt(e), c = rt(s), l = rt(r), u = U(e), a = J(e), f = o[l] / 2 - i[l] / 2;
  return {
    [s]: u === "top" || u === "left" ? o[s] - i[c] : o[s] + o[c],
    [r]: o[r] + o[l] / 2 - i[l] / 2 + (a ? f * (a === "end" ? 1 : -1) * (n && s === "y" ? -1 : 1) : 0)
  };
}
async function ie(t, e) {
  var n;
  e === void 0 && (e = {});
  const {
    x: o,
    y: i,
    platform: s,
    rects: r,
    elements: c,
    strategy: l
  } = t, {
    boundary: u = "clippingAncestors",
    rootBoundary: a = "viewport",
    elementContext: f = "floating",
    altBoundary: d = !1,
    padding: g = 0
  } = V(e, t), h = Ht(g), w = c[d ? f === "floating" ? "reference" : "floating" : f], x = ct(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(w))) == null || n ? w : w.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(c.floating)),
    boundary: u,
    rootBoundary: a,
    strategy: l
  })), p = f === "floating" ? {
    x: o,
    y: i,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, A = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(c.floating)), y = ct(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: c,
    rect: p,
    offsetParent: A,
    strategy: l
  }) : p), O = p.width ? y.width / p.width : 0, b = p.height ? y.height / p.height : 0, R = await (s.isElement == null ? void 0 : s.isElement(A)) && await (s.getScale == null ? void 0 : s.getScale(A)) || {
    x: O || b || 1,
    y: b || O || 1
  };
  return {
    top: (x.top - y.top + h.top) / R.y,
    bottom: (y.bottom - x.bottom + h.bottom) / R.y,
    left: (x.left - y.left + h.left) / R.x,
    right: (y.right - x.right + h.right) / R.x
  };
}
const re = 50, se = async (t, e, n) => {
  const {
    placement: o = "bottom",
    strategy: i = "absolute",
    middleware: s = [],
    platform: r
  } = n, c = r.detectOverflow ? r : {
    ...r,
    detectOverflow: ie
  }, l = await (r.isRTL == null ? void 0 : r.isRTL(e));
  let u = await r.getElementRects({
    reference: t,
    floating: e,
    strategy: i
  }), {
    x: a,
    y: f
  } = Pt(u, o, l), d = o, g = 0;
  const h = {};
  for (let v = 0; v < s.length; v++) {
    const w = s[v];
    if (!w)
      continue;
    const {
      name: x,
      fn: p
    } = w, {
      x: A,
      y,
      data: O,
      reset: b
    } = await p({
      x: a,
      y: f,
      initialPlacement: o,
      placement: d,
      strategy: i,
      middlewareData: h,
      rects: u,
      platform: c,
      elements: {
        reference: t,
        floating: e
      }
    });
    a = A ?? a, f = y ?? f, h[x] = {
      ...h[x],
      ...O
    }, b && g < re && (g++, typeof b == "object" && (b.placement && (d = b.placement), b.rects && (u = b.rects === !0 ? await r.getElementRects({
      reference: t,
      floating: e,
      strategy: i
    }) : b.rects), {
      x: a,
      y: f
    } = Pt(u, d, l)), v = -1);
  }
  return {
    x: a,
    y: f,
    placement: d,
    strategy: i,
    middlewareData: h
  };
}, ce = (t) => ({
  name: "arrow",
  options: t,
  async fn(e) {
    const {
      placement: n,
      rects: o,
      platform: i,
      elements: s,
      middlewareData: r
    } = e, {
      element: c,
      padding: l = 0
    } = V(t, e) || {};
    if (c == null)
      return {};
    const u = Ht(l), a = bt(n), f = rt(a), d = await i.getDimensions(c), g = a === "y", h = g ? "top" : "left", v = g ? "bottom" : "right", w = g ? "clientHeight" : "clientWidth", x = o.reference[f] + o.reference[a] - e[a] - o.floating[f], p = e[a] - o.reference[a], A = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(c));
    let y = A ? A[w] : 0;
    (!y || !await (i.isElement == null ? void 0 : i.isElement(A))) && (y = s.floating[w] || o.floating[f]);
    const O = x / 2 - p / 2, b = y / 2 - d[f] / 2 - 1, R = j(u[h], b), C = j(u[v], b), E = y - d[f] - C, m = y / 2 - d[f] / 2 + O, S = vt(R, m, E), P = !r.arrow && J(n) != null && m !== S && o.reference[f] / 2 - (m < R ? R : C) - d[f] / 2 < 0, F = P ? m < R ? m - R : m - E : 0;
    return {
      [a]: e[a] + F,
      data: {
        [a]: S,
        centerOffset: m - S - F,
        ...P && {
          alignmentOffset: F
        }
      },
      reset: P
    };
  }
}), le = function(t) {
  return t === void 0 && (t = {}), {
    name: "flip",
    options: t,
    async fn(e) {
      var n, o;
      const {
        placement: i,
        middlewareData: s,
        rects: r,
        initialPlacement: c,
        platform: l,
        elements: u
      } = e, {
        mainAxis: a = !0,
        crossAxis: f = !0,
        fallbackPlacements: d,
        fallbackStrategy: g = "bestFit",
        fallbackAxisSideDirection: h = "none",
        flipAlignment: v = !0,
        ...w
      } = V(t, e);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const x = U(i), p = W(c), A = U(c) === c, y = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), O = d || (A || !v ? [st(c)] : te(c)), b = h !== "none";
      !d && b && O.push(...ne(c, v, h, y));
      const R = [c, ...O], C = await l.detectOverflow(e, w), E = [];
      let m = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (a && E.push(C[x]), f) {
        const T = Qt(i, r, y);
        E.push(C[T[0]], C[T[1]]);
      }
      if (m = [...m, {
        placement: i,
        overflows: E
      }], !E.every((T) => T <= 0)) {
        var S, P;
        const T = (((S = s.flip) == null ? void 0 : S.index) || 0) + 1, X = R[T];
        if (X && (!(f === "alignment" ? p !== W(X) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        m.every(($) => W($.placement) === p ? $.overflows[0] > 0 : !0)))
          return {
            data: {
              index: T,
              overflows: m
            },
            reset: {
              placement: X
            }
          };
        let B = (P = m.filter((D) => D.overflows[0] <= 0).sort((D, $) => D.overflows[1] - $.overflows[1])[0]) == null ? void 0 : P.placement;
        if (!B)
          if (g === "bestFit") {
            var F;
            B = (F = m.filter((D) => {
              const $ = W(D.placement);
              return !b || $ === p || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              $ === "y";
            }).map((D) => [D.placement, D.overflows.reduce(($, St) => $ + (St > 0 ? St : 0), 0)]).sort((D, $) => D[1] - $[1])[0]) == null ? void 0 : F[0];
          } else g === "initialPlacement" && (B = c);
        if (i !== B)
          return {
            reset: {
              placement: B
            }
          };
      }
      return {};
    }
  };
};
function fe(t, e) {
  return {
    top: t.top - e.height,
    right: t.right - e.width,
    bottom: t.bottom - e.height,
    left: t.left - e.width
  };
}
function ae(t) {
  return Zt.some((e) => t[e] >= 0);
}
const ue = function(t) {
  return t === void 0 && (t = {}), {
    name: "hide",
    options: t,
    async fn(e) {
      const {
        rects: n,
        platform: o
      } = e, {
        strategy: i = "referenceHidden",
        ...s
      } = V(t, e), r = i === "escaped", c = await o.detectOverflow(e, {
        ...s,
        ...r ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), l = fe(c, r ? n.floating : n.reference);
      return {
        data: {
          [i + "Offsets"]: l,
          [i]: ae(l)
        }
      };
    }
  };
}, Bt = /* @__PURE__ */ new Set(["left", "top"]);
async function de(t, e) {
  const {
    placement: n,
    platform: o,
    elements: i
  } = t, s = await (o.isRTL == null ? void 0 : o.isRTL(i.floating)), r = U(n), c = J(n), l = W(n) === "y", u = Bt.has(r) ? -1 : 1, a = s && l ? -1 : 1, f = V(e, t);
  let d, g = 0, h;
  return typeof f == "number" ? d = f : (d = f.mainAxis || 0, g = f.crossAxis || 0, h = f.alignmentAxis), c && typeof h == "number" && (g = c === "end" ? h * -1 : h), l ? {
    x: g * a,
    y: d * u
  } : {
    x: d * u,
    y: g * a
  };
}
const ge = function(t) {
  return t === void 0 && (t = 0), {
    name: "offset",
    options: t,
    async fn(e) {
      var n, o;
      const {
        x: i,
        y: s,
        placement: r,
        middlewareData: c
      } = e, l = await de(e, t);
      return r === ((n = c.offset) == null ? void 0 : n.placement) && (o = c.arrow) != null && o.alignmentOffset ? {} : {
        x: i + l.x,
        y: s + l.y,
        data: {
          ...l,
          placement: r
        }
      };
    }
  };
}, he = function(t) {
  return t === void 0 && (t = {}), {
    name: "shift",
    options: t,
    async fn(e) {
      const {
        x: n,
        y: o,
        placement: i,
        platform: s
      } = e, {
        mainAxis: r = !0,
        crossAxis: c = !1,
        limiter: l = {
          fn: (x) => {
            let {
              x: p,
              y: A
            } = x;
            return {
              x: p,
              y: A
            };
          }
        },
        ...u
      } = V(t, e), a = await s.detectOverflow(e, u), f = W(i), d = xt(f);
      let g = e[d], h = e[f];
      const v = (x, p) => vt(p + a[x === "y" ? "top" : "left"], p, p - a[x === "y" ? "bottom" : "right"]);
      r && (g = v(d, g)), c && (h = v(f, h));
      const w = l.fn({
        ...e,
        [d]: g,
        [f]: h
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [d]: r,
            [f]: c
          }
        }
      };
    }
  };
}, me = function(t) {
  return t === void 0 && (t = {}), {
    options: t,
    fn(e) {
      const {
        placement: n,
        rects: o,
        middlewareData: i
      } = e, {
        offset: s = 0,
        mainAxis: r = !0,
        crossAxis: c = !0
      } = V(t, e), l = W(n), u = xt(l);
      let a = e[u], f = e[l];
      const d = V(s, e), {
        mainAxis: g = 0,
        crossAxis: h = 0
      } = typeof d == "number" ? {
        mainAxis: d
      } : d;
      if (r) {
        const w = u === "y" ? "height" : "width", x = o.reference[u] - o.floating[w] + g, p = o.reference[u] + o.reference[w] - g;
        a < x ? a = x : a > p && (a = p);
      }
      if (c) {
        var v;
        const w = u === "y" ? "width" : "height", x = Bt.has(U(n)), p = ((v = i.offset) == null ? void 0 : v[l]) || 0, A = o.reference[l] - o.floating[w] + (x ? p : h), y = o.reference[l] + o.reference[w] + (x ? -h : p);
        f < A ? f = A : f > y && (f = y);
      }
      return {
        [u]: a,
        [l]: f
      };
    }
  };
}, pe = function(t) {
  return t === void 0 && (t = {}), {
    name: "size",
    options: t,
    async fn(e) {
      const {
        placement: n,
        rects: o,
        platform: i,
        elements: s
      } = e, {
        apply: r = () => {
        },
        ...c
      } = V(t, e), l = await i.detectOverflow(e, c), u = U(n), a = J(n), f = W(n) === "y", {
        width: d,
        height: g
      } = o.floating;
      let h, v;
      f ? (h = u, v = a === (await (i.isRTL == null ? void 0 : i.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = u, h = a === "end" ? "top" : "bottom");
      const w = g - l.top - l.bottom, x = d - l.left - l.right, p = j(g - l[h], w), A = j(d - l[v], x), y = e.middlewareData.shift, O = !y;
      let b = p, R = A;
      y != null && y.enabled.x && (R = x), y != null && y.enabled.y && (b = w), O && !a && (f ? R = d - 2 * k(l.left, l.right) : b = g - 2 * k(l.top, l.bottom)), await r({
        ...e,
        availableWidth: R,
        availableHeight: b
      });
      const C = await i.getDimensions(s.floating);
      return d !== C.width || g !== C.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ft() {
  return typeof window < "u";
}
function nt(t) {
  return Nt(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function L(t) {
  var e;
  return (t == null || (e = t.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function H(t) {
  var e;
  return (e = (Nt(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : e.documentElement;
}
function Nt(t) {
  return ft() ? t instanceof Node || t instanceof L(t).Node : !1;
}
function M(t) {
  return ft() ? t instanceof Element || t instanceof L(t).Element : !1;
}
function I(t) {
  return ft() ? t instanceof HTMLElement || t instanceof L(t).HTMLElement : !1;
}
function Et(t) {
  return !ft() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof L(t).ShadowRoot;
}
function at(t) {
  const {
    overflow: e,
    overflowX: n,
    overflowY: o,
    display: i
  } = z(t);
  return /auto|scroll|overlay|hidden|clip/.test(e + o + n) && i !== "inline" && i !== "contents";
}
function we(t) {
  return /^(table|td|th)$/.test(nt(t));
}
const ht = [":popover-open", ":modal"];
function ut(t) {
  if (typeof t.matches != "function")
    return !1;
  for (let e = 0; e < ht.length; )
    try {
      if (t.matches(ht[e]))
        return !0;
      e++;
    } catch {
      ht.splice(e, 1);
    }
  return !1;
}
const ye = /transform|translate|scale|rotate|perspective|filter/, ve = /paint|layout|strict|content/, Y = (t) => !!t && t !== "none";
let mt;
function At(t) {
  const e = M(t) ? z(t) : t;
  return Y(e.transform) || Y(e.translate) || Y(e.scale) || Y(e.rotate) || Y(e.perspective) || !Ot() && (Y(e.backdropFilter) || Y(e.filter)) || ye.test(e.willChange || "") || ve.test(e.contain || "");
}
function xe(t) {
  let e = q(t);
  for (; I(e) && !K(e); ) {
    if (At(e))
      return e;
    if (ut(e))
      return null;
    e = q(e);
  }
  return null;
}
function Ot() {
  return mt == null && (mt = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), mt;
}
function K(t) {
  return /^(html|body|#document)$/.test(nt(t));
}
function z(t) {
  return L(t).getComputedStyle(t);
}
function Rt(t) {
  return M(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function q(t) {
  if (nt(t) === "html")
    return t;
  const e = (
    // Step into the shadow DOM of the parent of a slotted node.
    t.assignedSlot || // DOM Element detected.
    t.parentNode || // ShadowRoot detected.
    Et(t) && t.host || // Fallback.
    H(t)
  );
  return Et(e) ? e.host : e;
}
function Vt(t) {
  const e = q(t);
  return K(e) ? (t.ownerDocument || t).body || H(t) : I(e) && at(e) ? e : Vt(e);
}
function Z(t, e, n) {
  var o;
  e === void 0 && (e = []), n === void 0 && (n = !0);
  const i = Vt(t), s = i === ((o = t.ownerDocument) == null ? void 0 : o.body) || i === H(t), r = L(i);
  if (s) {
    const c = yt(r);
    return e.concat(
      r,
      r.visualViewport || [],
      // A template content document has neither a body nor a document element.
      i && at(i) ? i : [],
      c && n ? Z(c) : []
    );
  } else
    return e.concat(i, Z(i, [], n));
}
function yt(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
function kt(t) {
  const e = z(t);
  let n = parseFloat(e.width) || 0, o = parseFloat(e.height) || 0;
  const i = I(t), s = i ? t.offsetWidth : n, r = i ? t.offsetHeight : o, c = it(n) !== s || it(o) !== r;
  return c && (n = s, o = r), {
    width: n,
    height: o,
    $: c
  };
}
function Ct(t) {
  return M(t) ? t : t.contextElement;
}
function tt(t) {
  const e = Ct(t);
  if (!I(e))
    return _(1);
  const n = e.getBoundingClientRect(), {
    width: o,
    height: i,
    $: s
  } = kt(e), r = (s ? it(n.width) : n.width) / o, c = (s ? it(n.height) : n.height) / i;
  return {
    x: r && Number.isFinite(r) ? r : 1,
    y: c && Number.isFinite(c) ? c : 1
  };
}
const be = /* @__PURE__ */ _(0);
function _t(t) {
  const e = L(t);
  return !Ot() || !e.visualViewport ? be : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function Ae(t, e, n) {
  return e === void 0 && (e = !1), !!n && e && n === L(t);
}
function et(t, e, n, o) {
  e === void 0 && (e = !1), n === void 0 && (n = !1);
  const i = t.getBoundingClientRect(), s = Ct(t), r = e && (!o || M(o)) ? tt(o || t) : _(1), c = Ae(s, n, o) ? _t(s) : _(0);
  let l = (i.left + c.x) / r.x, u = (i.top + c.y) / r.y, a = i.width / r.x, f = i.height / r.y;
  if (s && o) {
    const d = L(s), g = M(o) ? L(o) : o;
    let h = d, v = yt(h);
    for (; v && g !== h; ) {
      const w = tt(v), x = v.getBoundingClientRect(), p = z(v), A = x.left + (v.clientLeft + parseFloat(p.paddingLeft)) * w.x, y = x.top + (v.clientTop + parseFloat(p.paddingTop)) * w.y;
      l *= w.x, u *= w.y, a *= w.x, f *= w.y, l += A, u += y, h = L(v), v = yt(h);
    }
  }
  return ct({
    width: a,
    height: f,
    x: l,
    y: u
  });
}
function lt(t) {
  return t.currentCSSZoom || 1;
}
function dt(t, e) {
  return e === void 0 && (e = t.getBoundingClientRect()), e.left + t.scrollLeft;
}
function It(t, e) {
  const n = t.getBoundingClientRect(), o = n.left + e.scrollLeft - dt(t, n), i = n.top + e.scrollTop;
  return {
    x: o,
    y: i
  };
}
function Oe(t) {
  let {
    elements: e,
    rect: n,
    offsetParent: o,
    strategy: i
  } = t;
  const s = i === "fixed", r = H(o);
  if (o === r)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = _(1), u = 0, a = 0;
  const f = I(o);
  if ((f || !s) && ((nt(o) !== "body" || at(r)) && (c = Rt(o)), f)) {
    const g = et(o);
    l = tt(o), u = g.x + o.clientLeft * l.x, a = g.y + o.clientTop * l.y;
  }
  const d = !f && !s ? It(r, c) : _(0);
  return !M(o) && e && (l = _(lt(e.floating))), {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * (f ? l.x : 1) + u + d.x,
    y: n.y * l.y - c.scrollTop * (f ? l.y : 1) + a + d.y
  };
}
function Re(t) {
  return t.getClientRects ? Array.from(t.getClientRects()) : [];
}
function Ce(t) {
  const e = Rt(t), n = t.ownerDocument.body || t, o = k(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth), i = k(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -e.scrollLeft + dt(t);
  const r = -e.scrollTop;
  return z(n).direction === "rtl" && (s += k(t.clientWidth, n.clientWidth) - o), {
    width: o,
    height: i,
    x: s,
    y: r
  };
}
const Se = 25;
function Pe(t, e, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", i = L(t), s = H(t), r = i.visualViewport;
  let c = s.clientWidth, l = s.clientHeight, u = 0, a = 0;
  if (r) {
    const h = !Ot() || e === "fixed";
    o ? h || (u = -r.offsetLeft, a = -r.offsetTop) : (c = r.width, l = r.height, h && (u = r.offsetLeft, a = r.offsetTop));
  }
  const f = s.getBoundingClientRect(), d = dt(s, f), g = i.document.compatMode === "BackCompat" ? c - s.clientWidth : s.clientWidth - s.offsetWidth * lt(s);
  if (d <= 0 && g > 0 && g / lt(s.ownerDocument.body || s) <= Se) {
    const h = z(s).scrollbarGutter;
    h && h !== "auto" && (c -= g);
  }
  return {
    width: c,
    height: l,
    x: u,
    y: a
  };
}
function Ee(t, e) {
  const n = et(t, !0, e === "fixed"), o = n.top + t.clientTop, i = n.left + t.clientLeft, s = tt(t), r = t.clientWidth * s.x, c = t.clientHeight * s.y, l = i * s.x, u = o * s.y;
  return {
    width: r,
    height: c,
    x: l,
    y: u
  };
}
function Lt(t, e, n) {
  let o;
  if (e === "viewport" || e === "layoutViewport")
    o = Pe(t, n, e);
  else if (e === "document")
    o = Ce(H(t));
  else if (M(e))
    o = Ee(e, n);
  else {
    const i = _t(t);
    o = {
      x: e.x - i.x,
      y: e.y - i.y,
      width: e.width,
      height: e.height
    };
  }
  return ct(o);
}
function Le(t, e) {
  const n = e.get(t);
  if (n)
    return n;
  let o = Z(t, [], !1).filter((c) => M(c) && !K(c)), i = null;
  const s = z(t).position === "fixed";
  let r = s ? q(t) : t;
  for (; M(r) && !K(r); ) {
    const c = z(r), l = At(r), u = i ? i.position : s ? "fixed" : "";
    if (!l && (u === "fixed" || u === "absolute" && c.position === "static") ? o = o.filter((f) => f !== r) : i = c, ut(r)) {
      const f = Z(r, [], !1);
      o = o.filter((d) => !f.includes(d));
      break;
    }
    r = q(r);
  }
  return e.set(t, o), o;
}
function Te(t) {
  let {
    element: e,
    boundary: n,
    rootBoundary: o,
    strategy: i
  } = t;
  const r = [...n === "clippingAncestors" ? ut(e) ? [] : Le(e, this._c) : [].concat(n), o], c = Lt(e, r[0], i);
  let l = c.top, u = c.right, a = c.bottom, f = c.left;
  for (let d = 1; d < r.length; d++) {
    const g = Lt(e, r[d], i);
    l = k(g.top, l), u = j(g.right, u), a = j(g.bottom, a), f = k(g.left, f);
  }
  return {
    width: u - f,
    height: a - l,
    x: f,
    y: l
  };
}
function Me(t) {
  const {
    width: e,
    height: n
  } = kt(t);
  return {
    width: e,
    height: n
  };
}
function De(t, e, n, o) {
  const i = I(e), s = H(e), r = n === "fixed", c = et(t, !0, r, e);
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = 0, a = 0;
  if ((i || !r) && ((nt(e) !== "body" || at(s)) && (l = Rt(e)), i)) {
    const g = et(e, !0, r, e);
    u = g.x + e.clientLeft, a = g.y + e.clientTop;
  }
  i || (u = dt(s));
  const f = !i && !r ? It(s, l) : _(0), d = M(e) ? 1 : lt(o);
  return {
    x: (c.left + l.scrollLeft - u - f.x) / d,
    y: (c.top + l.scrollTop - a - f.y) / d,
    width: c.width / d,
    height: c.height / d
  };
}
function pt(t) {
  return z(t).position === "static";
}
function Tt(t, e) {
  if (!I(t) || z(t).position === "fixed")
    return null;
  if (e)
    return e(t);
  let n = t.offsetParent;
  return H(t) === n && (n = n.ownerDocument.body), n;
}
function Xt(t, e) {
  const n = L(t);
  if (ut(t))
    return n;
  if (!I(t)) {
    let i = q(t);
    for (; i && !K(i); ) {
      if (M(i) && !pt(i))
        return i;
      i = q(i);
    }
    return n;
  }
  let o = Tt(t, e);
  for (; o && we(o) && pt(o); )
    o = Tt(o, e);
  return o && K(o) && pt(o) && !At(o) ? n : o || xe(t) || n;
}
const $e = async function(t) {
  const e = this.getOffsetParent || Xt, n = this.getDimensions, o = await n(t.floating);
  return {
    reference: De(t.reference, await e(t.floating), t.strategy, t.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function We(t) {
  return z(t).direction === "rtl";
}
const ze = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Oe,
  getDocumentElement: H,
  getClippingRect: Te,
  getOffsetParent: Xt,
  getElementRects: $e,
  getClientRects: Re,
  getDimensions: Me,
  getScale: tt,
  isElement: M,
  isRTL: We
};
function Yt(t, e) {
  return t.x === e.x && t.y === e.y && t.width === e.width && t.height === e.height;
}
function Fe(t, e, n) {
  let o = null, i;
  const s = H(t);
  function r() {
    var a;
    clearTimeout(i), (a = o) == null || a.disconnect(), o = null;
  }
  function c(a, f) {
    a === void 0 && (a = !1), f === void 0 && (f = 1), r();
    const d = t.getBoundingClientRect(), {
      left: g,
      top: h,
      width: v,
      height: w
    } = d;
    if (a || e(), !v || !w)
      return;
    const x = ot(h), p = ot(s.clientWidth - (g + v)), A = ot(s.clientHeight - (h + w)), y = ot(g), b = {
      rootMargin: -x + "px " + -p + "px " + -A + "px " + -y + "px",
      threshold: vt(0, f, 1) || 1
    };
    let R = !0;
    function C(E) {
      const m = E[0].intersectionRatio;
      if (!Yt(d, t.getBoundingClientRect()))
        return c();
      if (m !== f) {
        if (!R)
          return c();
        m ? c(!1, m) : i = setTimeout(() => {
          c(!1, 1e-7);
        }, 1e3);
      }
      R = !1;
    }
    try {
      o = new IntersectionObserver(C, {
        ...b,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(C, b);
    }
    o.observe(t);
  }
  const l = L(t), u = () => c(n);
  return l.addEventListener("resize", u), c(!0), () => {
    l.removeEventListener("resize", u), r();
  };
}
function He(t, e, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: i = !0,
    ancestorResize: s = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: c = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = o, u = Ct(t), a = i || s ? [...u ? Z(u) : [], ...e ? Z(e) : []] : [];
  a.forEach((O) => {
    i && O.addEventListener("scroll", n), s && O.addEventListener("resize", n);
  });
  const f = u && c ? Fe(u, n, s) : null;
  let d = -1, g = null, h = -1, v = -1, w = !1;
  r && (g = new ResizeObserver((O) => {
    let b = !1, R = !1;
    O.forEach((C) => {
      let {
        target: E,
        contentRect: m
      } = C;
      if (E !== e) {
        b = !0, R = !0;
        return;
      }
      w && (w = !1, b = !0);
      const {
        width: S,
        height: P
      } = m;
      (S !== h || P !== v) && (b = !0), h = S, v = P;
    }), b && (g && e && (g.unobserve(e), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var C;
      (C = g) == null || C.observe(e);
    }), w = R), n());
  }), u && !l && g.observe(u), e && g.observe(e));
  let x, p = null, A = !1;
  l && y();
  function y() {
    const O = et(t);
    p && !Yt(p, O) && n(), p = O, A || (x = requestAnimationFrame(y));
  }
  return n(), () => {
    var O;
    a.forEach((b) => {
      i && b.removeEventListener("scroll", n), s && b.removeEventListener("resize", n);
    }), f?.(), (O = g) == null || O.disconnect(), g = null, l && (A = !0, cancelAnimationFrame(x));
  };
}
const Be = ge, Ne = he, Ve = le, ke = pe, _e = ue, Ie = ce, Xe = me, Ye = (t, e, n) => {
  const o = /* @__PURE__ */ new Map(), i = n ?? {}, s = {
    ...ze,
    ...i.platform,
    _c: o
  };
  return se(t, e, {
    ...i,
    platform: s
  });
};
function Mt(t = 0, e = 0, n = 0, o = 0) {
  if (typeof DOMRect == "function")
    return new DOMRect(t, e, n, o);
  const i = {
    x: t,
    y: e,
    width: n,
    height: o,
    top: e,
    right: t + n,
    bottom: e + o,
    left: t
  };
  return { ...i, toJSON: () => i };
}
function je(t) {
  if (!t) return Mt();
  const { x: e, y: n, width: o, height: i } = t;
  return Mt(e, n, o, i);
}
function Ue(t, e) {
  return {
    contextElement: zt(t) ? t : t?.contextElement,
    getBoundingClientRect: () => {
      const n = t, o = e?.(n);
      return o || !n ? je(o) : n.getBoundingClientRect();
    }
  };
}
var Q = (t) => ({ variable: t, reference: `var(${t})` }), N = {
  arrowSize: Q("--arrow-size"),
  arrowSizeHalf: Q("--arrow-size-half"),
  arrowBg: Q("--arrow-background"),
  transformOrigin: Q("--transform-origin"),
  arrowOffset: Q("--arrow-offset")
}, qe = (t) => t === "top" || t === "bottom" ? "y" : "x";
function Ge(t, e) {
  return {
    name: "transformOrigin",
    fn(n) {
      const { elements: o, middlewareData: i, placement: s, rects: r, y: c } = n, l = s.split("-")[0], u = qe(l), a = i.arrow?.x || 0, f = i.arrow?.y || 0, d = e?.clientWidth || 0, g = e?.clientHeight || 0, h = a + d / 2, v = f + g / 2, w = Math.abs(i.shift?.y || 0), x = r.reference.height / 2, p = g / 2, A = t.offset?.mainAxis ?? t.gutter, y = typeof A == "number" ? A + p : A ?? p, O = w > y, b = {
        top: `${h}px calc(100% + ${y}px)`,
        bottom: `${h}px ${-y}px`,
        left: `calc(100% + ${y}px) ${v}px`,
        right: `${-y}px ${v}px`
      }[l], R = `${h}px ${r.reference.y + x - c}px`, C = !!t.overlap && u === "y" && O;
      return o.floating.style.setProperty(
        N.transformOrigin.variable,
        C ? R : b
      ), {
        data: {
          transformOrigin: C ? R : b
        }
      };
    }
  };
}
var Ke = {
  name: "rects",
  fn({ rects: t }) {
    return {
      data: t
    };
  }
}, Ze = (t) => {
  if (t)
    return {
      name: "shiftArrow",
      fn({ placement: e, middlewareData: n }) {
        if (!n.arrow) return {};
        const { x: o, y: i } = n.arrow, s = e.split("-")[0];
        return Object.assign(t.style, {
          left: o != null ? `${o}px` : "",
          top: i != null ? `${i}px` : "",
          [s]: `calc(100% + ${N.arrowOffset.reference})`
        }), {};
      }
    };
};
function Je(t) {
  const [e, n] = t.split("-");
  return { side: e, align: n, hasAlign: n != null };
}
function mn(t) {
  return t.split("-")[0];
}
var Qe = {
  strategy: "absolute",
  placement: "bottom",
  listeners: !0,
  restoreStyles: !1,
  gutter: 8,
  flip: !0,
  slide: !0,
  overlap: !1,
  sameWidth: !1,
  fitViewport: !1,
  overflowPadding: 8,
  arrowPadding: 4
};
function Dt(t, e) {
  const n = t.devicePixelRatio || 1;
  return Math.round(e * n) / n;
}
function G(t, e) {
  return t != null && Math.abs(t - e) < 0.5;
}
function gt(t) {
  return typeof t == "function" ? t() : t === "clipping-ancestors" ? "clippingAncestors" : t;
}
function tn(t, e, n) {
  const o = t || e.createElement("div");
  return Ie({ element: o, padding: n.arrowPadding });
}
function en(t, e) {
  if (!Ut(e.offset ?? e.gutter))
    return Be(({ placement: n }) => {
      const o = (t?.clientHeight || 0) / 2, i = e.offset?.mainAxis ?? e.gutter, s = typeof i == "number" ? i + o : i ?? o, { hasAlign: r } = Je(n), c = r ? void 0 : e.shift, l = e.offset?.crossAxis ?? c;
      return qt({
        crossAxis: l,
        mainAxis: s,
        alignmentAxis: e.shift
      });
    });
}
function nn(t) {
  if (t.flip)
    return Ve(() => {
      const e = gt(t.boundary);
      return {
        ...e ? { boundary: e } : void 0,
        padding: t.overflowPadding,
        fallbackPlacements: t.flip === !0 ? void 0 : t.flip
      };
    });
}
function on(t) {
  if (!(!t.slide && !t.overlap))
    return Ne(() => {
      const e = gt(t.boundary);
      return {
        ...e ? { boundary: e } : void 0,
        mainAxis: t.slide,
        crossAxis: t.overlap,
        padding: t.overflowPadding,
        limiter: Xe()
      };
    });
}
function rn(t) {
  if (t.sizeMiddleware === !1 && !t.sameWidth && !t.fitViewport) return;
  let e, n, o, i;
  return ke(() => {
    const s = gt(t.boundary);
    return {
      padding: t.overflowPadding,
      ...s ? { boundary: s } : void 0,
      apply({ elements: r, rects: c, availableHeight: l, availableWidth: u }) {
        const a = r.floating, f = Math.round(c.reference.width), d = Math.round(c.reference.height);
        u = Math.floor(u), l = Math.floor(l), G(e, f) || (a.style.setProperty("--reference-width", `${f}px`), e = f), G(n, d) || (a.style.setProperty("--reference-height", `${d}px`), n = d), G(o, u) || (a.style.setProperty("--available-width", `${u}px`), o = u), G(i, l) || (a.style.setProperty("--available-height", `${l}px`), i = l);
      }
    };
  });
}
function sn(t) {
  if (t.hideWhenDetached)
    return _e(() => ({
      strategy: "referenceHidden",
      boundary: gt(t.boundary) ?? "clippingAncestors"
    }));
}
function cn(t) {
  return t ? t === !0 ? { ancestorResize: !0, ancestorScroll: !0, elementResize: !0, layoutShift: !0 } : t : {};
}
var ln = [
  "transform",
  "visibility",
  "pointer-events",
  "--x",
  "--y",
  "--z-index",
  "--reference-width",
  "--reference-height",
  "--available-width",
  "--available-height",
  "--transform-origin"
], fn = ["top", "right", "bottom", "left"];
function $t(t, e) {
  if (!t) return Ft;
  const n = new Map(e.map((o) => [o, t.style.getPropertyValue(o)]));
  return () => {
    n.forEach((o, i) => {
      o ? t.style.setProperty(i, o) : t.style.removeProperty(i);
    }), t.style.length === 0 && t.removeAttribute("style");
  };
}
function Wt(t) {
  return t == null ? null : zt(t) ? t : typeof t == "object" && t && "contextElement" in t && t.contextElement ? t.contextElement : t;
}
function an(t, e, n = {}) {
  const o = () => (typeof e == "function" ? e() : e) ?? null, i = () => {
    const m = typeof t == "function" ? t() : t;
    return n.getAnchorElement?.() ?? m;
  }, s = () => {
    const m = i();
    return !m && !n.getAnchorRect ? null : Ue(m, n.getAnchorRect);
  }, r = Object.assign({}, Qe, n);
  let c = [], l = null, u, a;
  function f(m) {
    u?.(), a?.(), l = m, u = r.restoreStyles ? $t(m, ln) : void 0;
    const S = m.querySelector("[data-part=arrow]");
    a = r.restoreStyles ? $t(S, fn) : void 0, c = [
      en(S, r),
      nn(r),
      on(r),
      tn(S, m.ownerDocument, r),
      Ze(S),
      Ge(
        { gutter: r.gutter, offset: r.offset, overlap: r.overlap },
        S
      ),
      rn(r),
      sn(r),
      Ke
    ];
  }
  const { placement: d, strategy: g, onComplete: h, onPositioned: v } = r;
  let w, x, p = !1, A, y, O = Ft;
  const b = cn(r.listeners);
  function R() {
    if (!r.listeners) return;
    const m = i(), S = s(), P = o();
    if (!S || !P) return;
    (Wt(m) !== Wt(A) || P !== y) && (O(), A = m, y = P, O = He(S, P, E, b));
  }
  async function C() {
    R();
    const m = o();
    if (!m) return;
    m !== l && (f(m), p = !1);
    const S = s();
    if (!S) return;
    const P = await Ye(S, m, {
      placement: d,
      middleware: c,
      strategy: g
    });
    h?.(P);
    const F = jt(m), T = Dt(F, P.x), X = Dt(F, P.y);
    if (G(w, T) || (m.style.setProperty("--x", `${T}px`), w = T), G(x, X) || (m.style.setProperty("--y", `${X}px`), x = X), r.hideWhenDetached && (P.middlewareData.hide?.referenceHidden ? (m.style.setProperty("visibility", "hidden"), m.style.setProperty("pointer-events", "none")) : (m.style.removeProperty("visibility"), m.style.removeProperty("pointer-events"))), !p) {
      const B = m.firstElementChild;
      B && (m.style.setProperty("--z-index", Kt(B).zIndex), p = !0);
    }
  }
  async function E() {
    n.updatePosition ? (await n.updatePosition({ updatePosition: C, floatingElement: o() }), v?.({ placed: !0 })) : await C();
  }
  return E(), () => {
    O(), a?.(), u?.(), v?.({ placed: !1 });
  };
}
function pn(t, e, n = {}) {
  const { defer: o, ...i } = n, s = o ? Gt : (c) => c(), r = [];
  return r.push(
    s(() => {
      r.push(an(t, e, i));
    })
  ), () => {
    r.forEach((c) => c?.());
  };
}
var un = {
  bottom: "rotate(45deg)",
  left: "rotate(135deg)",
  top: "rotate(225deg)",
  right: "rotate(315deg)"
};
function wn(t = {}) {
  const { placement: e, sameWidth: n, fitViewport: o, strategy: i = "absolute" } = t;
  return {
    arrow: {
      position: "absolute",
      width: N.arrowSize.reference,
      height: N.arrowSize.reference,
      [N.arrowSizeHalf.variable]: `calc(${N.arrowSize.reference} / 2)`,
      [N.arrowOffset.variable]: `calc(${N.arrowSizeHalf.reference} * -1)`
    },
    arrowTip: {
      // @ts-expect-error - Fix this
      transform: e ? un[e.split("-")[0]] : void 0,
      background: N.arrowBg.reference,
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      position: "absolute",
      zIndex: "inherit"
    },
    floating: {
      position: i,
      isolation: "isolate",
      minWidth: n ? void 0 : "max-content",
      width: n ? "var(--reference-width)" : void 0,
      maxWidth: o ? "var(--available-width)" : void 0,
      maxHeight: o ? "var(--available-height)" : void 0,
      pointerEvents: e ? void 0 : "none",
      top: "0px",
      left: "0px",
      // move off-screen if placement is not defined
      transform: e ? "translate3d(var(--x), var(--y), 0)" : "translate3d(0, -100vh, 0)",
      zIndex: "var(--z-index)"
    }
  };
}
export {
  wn as a,
  pn as b,
  mn as g
};
