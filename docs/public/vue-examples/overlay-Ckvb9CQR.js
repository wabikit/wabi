import { a6 as o } from "./zag-CGtGYbAA.js";
import { p as f, m as u } from "./part-aaveuBUz.js";
import { f as l, r as y, h as i, T as b } from "./mount-C9wA9Bgj.js";
function j(t, e, r) {
  const s = t.getAttribute(e), n = s != null;
  return s === r ? o : (t.setAttribute(e, r), () => {
    n ? t.setAttribute(e, s) : t.removeAttribute(e);
  });
}
function O(t, e) {
  if (!t) return o;
  const r = Object.keys(e).reduce((s, n) => (s[n] = t.style.getPropertyValue(n), s), {});
  return v(r, e) ? o : (Object.assign(t.style, e), () => {
    Object.assign(t.style, r), t.style.length === 0 && t.removeAttribute("style");
  });
}
function x(t, e, r) {
  if (!t) return o;
  const s = t.style.getPropertyValue(e);
  return s === r ? o : (t.style.setProperty(e, r), () => {
    t.style.setProperty(e, s), t.style.length === 0 && t.removeAttribute("style");
  });
}
function v(t, e) {
  return Object.keys(t).every((r) => t[r] === e[r]);
}
function d() {
  const t = y(!1);
  return l(() => t.value = !0), t;
}
function m(t) {
  const e = d();
  return (...r) => i(b, { to: "body", disabled: !t() || !e.value }, r);
}
const g = (t) => ({ hidden: !1, inert: !t, "data-state": t ? "open" : "closed" }), E = (t, e) => u(t.getPositionerProps(), { class: e.base, style: t.open ? void 0 : { pointerEvents: "none" } });
function M(t, e, r, s) {
  return f(t, "div", {
    recipe: e,
    setup() {
      const { api: n, portal: a } = s(), p = m(() => a.value);
      return () => ({
        attrs: { ...n.value.getContentProps(), ...g(n.value.open) },
        wrap: (c) => p(i("div", u(n.value.getPositionerProps(), { class: r.base }), [c]))
      });
    }
  });
}
export {
  j as a,
  E as b,
  x as c,
  M as p,
  O as s,
  m as u,
  g as v
};
