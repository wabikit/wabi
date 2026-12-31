import { ad as s } from "./zag-CGtGYbAA.js";
import { g as f, d as l } from "./tabbable-CpINKLHU.js";
function c(r) {
  const { root: e, getInitialEl: a, filter: i, enabled: o = !0 } = r;
  if (!o) return;
  let t = null;
  if (t || (t = typeof a == "function" ? a() : a), t || (t = e?.querySelector("[data-autofocus],[autofocus]")), !t) {
    const n = f(e);
    t = i ? n.filter(i)[0] : n[0];
  }
  return t || e || void 0;
}
function d(r) {
  const e = r.currentTarget;
  if (!e) return !1;
  const [a, i] = l(e);
  return !(s(a) && r.shiftKey || s(i) && !r.shiftKey || !a && !i);
}
export {
  c as g,
  d as i
};
