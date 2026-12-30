import { _ as h, a7 as w, a1 as T, a8 as v, a9 as N } from "./zag-BR2RhAVd.js";
var x = (t) => h(t) && t.tagName === "IFRAME", S = /^(audio|video|details)$/;
function A(t) {
  const s = t.getAttribute("tabindex");
  return s ? parseInt(s, 10) : NaN;
}
var R = (t) => !Number.isNaN(A(t)), D = (t) => A(t) < 0;
function B(t) {
  return v(t) && t.type === "radio";
}
function F(t) {
  if (!B(t) || !t.name || t.checked) return !0;
  const s = `input[type="radio"][name="${CSS.escape(t.name)}"]`, r = t.form ?? t.ownerDocument, n = Array.from(r.querySelectorAll(s)).filter(
    (a) => a.form === t.form && d(a)
  ), o = n.find((a) => a.checked);
  return o ? o === t : n[0] === t;
}
function M(t, s) {
  if (!s) return null;
  if (s === !0)
    return t.shadowRoot || null;
  const r = s(t);
  return (r === !0 ? t.shadowRoot : r) || null;
}
function I(t, s, r) {
  const n = [...t], o = [...t], a = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Map();
  t.forEach((c, b) => e.set(c, b));
  let i = 0;
  for (; i < o.length; ) {
    const c = o[i++];
    if (!c || a.has(c)) continue;
    a.add(c);
    const b = M(c, s);
    if (b) {
      const l = Array.from(b.querySelectorAll(m)).filter(r), y = e.get(c);
      if (y !== void 0) {
        const f = y + 1;
        n.splice(f, 0, ...l), l.forEach((u, p) => {
          e.set(u, f + p);
        });
        for (let u = f + l.length; u < n.length; u++)
          e.set(n[u], u);
      } else {
        const f = n.length;
        n.push(...l), l.forEach((u, p) => {
          e.set(u, f + p);
        });
      }
      o.push(...l);
    }
  }
  return n;
}
var m = "input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false']), details > summary:first-of-type", q = (t, s = {}) => {
  if (!t) return [];
  const { includeContainer: r = !1, getShadowRoot: n } = s, o = Array.from(t.querySelectorAll(m));
  (r == !0 || r == "if-empty" && o.length === 0) && h(t) && d(t) && o.unshift(t);
  const e = [];
  for (const i of o)
    if (d(i)) {
      if (x(i) && i.contentDocument) {
        const c = i.contentDocument.body;
        e.push(...q(c, { getShadowRoot: n }));
        continue;
      }
      e.push(i);
    }
  return n ? I(e, n, d) : e;
};
function d(t) {
  return !h(t) || t.closest("[inert]") ? !1 : t.matches(m) && w(t);
}
function E(t, s = {}) {
  if (!t) return [];
  const { includeContainer: r, getShadowRoot: n } = s, o = Array.from(t.querySelectorAll(m));
  r && g(t) && o.unshift(t);
  const a = [];
  for (const e of o)
    if (g(e)) {
      if (x(e) && e.contentDocument) {
        const i = e.contentDocument.body;
        a.push(...E(i, { getShadowRoot: n }));
        continue;
      }
      a.push(e);
    }
  if (n) {
    const e = I(a, n, g);
    return !e.length && r ? o : e;
  }
  return !a.length && r ? o : a;
}
function g(t) {
  return h(t) && t.tabIndex > 0 ? !0 : !d(t) || D(t) ? !1 : F(t);
}
function k(t, s = {}) {
  const r = E(t, s), n = r[0] || null, o = r[r.length - 1] || null;
  return [n, o];
}
function C(t, s = {}) {
  const { current: r, getShadowRoot: n } = s, o = E(t, { getShadowRoot: n }), a = t?.ownerDocument || document, e = r ?? N(a);
  if (!e) return null;
  const i = o.indexOf(e);
  return o[i + 1] || null;
}
function P(t) {
  return t.tabIndex < 0 && (S.test(t.localName) || T(t)) && !R(t) ? 0 : t.tabIndex;
}
export {
  q as a,
  P as b,
  g as c,
  k as d,
  C as e,
  E as g,
  d as i
};
