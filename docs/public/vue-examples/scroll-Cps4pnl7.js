import { b as l } from "./index-knPJES5E.js";
function n(t) {
  return t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth;
}
function c(t, r) {
  const { rootEl: o, ...i } = r || {};
  !t || !o || !l(o) || !n(o) || t.scrollIntoView(i);
}
export {
  c as s
};
