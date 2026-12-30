import { X as c } from "./zag-BR2RhAVd.js";
function i(t, n) {
  const { type: e = "HTMLInputElement", property: r = "value" } = n, s = c(t)[e].prototype;
  return Object.getOwnPropertyDescriptor(s, r) ?? {};
}
function f(t) {
  if (t.localName === "input") return "HTMLInputElement";
  if (t.localName === "textarea") return "HTMLTextAreaElement";
  if (t.localName === "select") return "HTMLSelectElement";
}
function p(t, n, e = "value") {
  if (!t) return;
  const r = f(t);
  r && i(t, { type: r, property: e }).set?.call(t, n), t.setAttribute(e, n);
}
function d(t, n) {
  if (!t) return;
  i(t, { type: "HTMLInputElement", property: "checked" }).set?.call(t, n), n ? t.setAttribute("checked", "") : t.removeAttribute("checked");
}
function h(t, n) {
  const { value: e, bubbles: r = !0 } = n;
  if (!t) return;
  const s = c(t);
  if (!(t instanceof s.HTMLInputElement)) return;
  p(t, `${e}`);
  const o = new s.Event("input", { bubbles: r });
  t.dispatchEvent(a(o));
}
function y(t, n) {
  const { checked: e, bubbles: r = !0 } = n;
  if (!t) return;
  const s = c(t);
  if (!(t instanceof s.HTMLInputElement)) return;
  d(t, e);
  const o = new s.Event("click", { bubbles: r });
  t.dispatchEvent(a(o));
}
function m(t) {
  return t.matches("textarea, input, select, button");
}
function l(t, n) {
  if (!t) return;
  const e = m(t) ? t.form : t.closest("form"), r = (s) => {
    s.defaultPrevented || n();
  };
  return e?.addEventListener("reset", r, { passive: !0 }), () => e?.removeEventListener("reset", r);
}
function E(t, n) {
  const e = t?.closest("fieldset");
  if (!e) return;
  n(e.disabled);
  const r = c(e), s = new r.MutationObserver(() => n(e.disabled));
  return s.observe(e, {
    attributes: !0,
    attributeFilter: ["disabled"]
  }), () => s.disconnect();
}
function T(t, n) {
  if (!t) return;
  const { onFieldsetDisabledChange: e, onFormReset: r } = n, s = [l(t, r), E(t, e)];
  return () => s.forEach((o) => o?.());
}
var u = /* @__PURE__ */ Symbol.for("zag.changeEvent");
function b(t) {
  return Object.prototype.hasOwnProperty.call(t, u);
}
function a(t) {
  return b(t) || Object.defineProperty(t, u, { value: !0 }), t;
}
export {
  y as a,
  d as b,
  h as d,
  b as i,
  a as m,
  p as s,
  T as t
};
