import { ac as d } from "./zag-BZ5afQ41.js";
import { r as u, n as f } from "./raf-BdJpLtVt.js";
var o = "default", a = "", i = /* @__PURE__ */ new WeakMap();
function m(n = {}) {
  const { target: e, doc: t } = n, r = t ?? document, s = r.documentElement;
  return d() ? (o === "default" && (a = s.style.webkitUserSelect, s.style.webkitUserSelect = "none"), o = "disabled") : e && (i.set(e, e.style.userSelect), e.style.userSelect = "none"), () => S({ target: e, doc: r });
}
function S(n = {}) {
  const { target: e, doc: t } = n, s = (t ?? document).documentElement;
  if (d()) {
    if (o !== "disabled") return;
    o = "restoring", setTimeout(() => {
      f(() => {
        o === "restoring" && (s.style.webkitUserSelect === "none" && (s.style.webkitUserSelect = a || ""), a = "", o = "default");
      });
    }, 300);
  } else if (e && i.has(e)) {
    const c = i.get(e);
    e.style.userSelect === "none" && (e.style.userSelect = c ?? ""), e.getAttribute("style") === "" && e.removeAttribute("style"), i.delete(e);
  }
}
function b(n = {}) {
  const { defer: e, target: t, ...r } = n, s = e ? u : (l) => l(), c = [];
  return c.push(
    s(() => {
      const l = typeof t == "function" ? t() : t;
      c.push(m({ ...r, target: l }));
    })
  ), () => {
    c.forEach((l) => l?.());
  };
}
export {
  b as d,
  S as r
};
