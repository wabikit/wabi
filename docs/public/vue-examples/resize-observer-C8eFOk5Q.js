import { X as c } from "./zag-CGtGYbAA.js";
function f(v) {
  const s = /* @__PURE__ */ new WeakMap();
  let t;
  const a = /* @__PURE__ */ new WeakMap(), b = (e) => t || (t = new e.ResizeObserver((i) => {
    for (const r of i) {
      a.set(r.target, r);
      const o = s.get(r.target);
      if (o)
        for (const n of o)
          n(r);
    }
  }), t);
  return {
    observe: (e, i) => {
      let r = s.get(e) || /* @__PURE__ */ new Set();
      r.add(i), s.set(e, r);
      const o = c(e);
      return b(o).observe(e, v), () => {
        const n = s.get(e);
        n && (n.delete(i), n.size === 0 && (s.delete(e), b(o).unobserve(e)));
      };
    },
    unobserve: (e) => {
      s.delete(e), t?.unobserve(e);
    }
  };
}
var w = /* @__PURE__ */ f({
  box: "border-box"
});
export {
  w as r
};
