import { r as x } from "./raf-BdJpLtVt.js";
import { ae as O, af as z, ag as G, aa as q, _ as T, X as P, ah as J, h as I, ai as D, b as B, k as X, I as K, e as Q } from "./zag-BZ5afQ41.js";
import { i as F } from "./tabbable-Cb5pn3d0.js";
var N = /* @__PURE__ */ new Set(["menu", "listbox", "dialog", "grid", "tree", "region", "application"]), Z = (t) => N.has(t), H = (t) => t.getAttribute("aria-controls")?.split(" ") || [];
function tt(t, e) {
  const n = /* @__PURE__ */ new Set(), r = O(t), o = (i) => {
    const m = i.querySelectorAll("[aria-controls]");
    for (const u of m) {
      if (u.getAttribute("aria-expanded") !== "true") continue;
      const d = H(u);
      for (const a of d) {
        if (!a || n.has(a)) continue;
        n.add(a);
        const c = r.getElementById(a);
        if (c) {
          const f = c.getAttribute("role"), p = c.getAttribute("aria-modal") === "true";
          if (f && Z(f) && !p && (c === e || c.contains(e) || o(c)))
            return !0;
        }
      }
    }
    return !1;
  };
  return o(t);
}
function et(t, e) {
  const n = O(t), r = /* @__PURE__ */ new Set(), o = (i) => {
    const m = i.querySelectorAll("[aria-controls]");
    for (const u of m) {
      if (u.getAttribute("aria-expanded") !== "true") continue;
      const d = H(u);
      for (const a of d) {
        if (!a || r.has(a)) continue;
        r.add(a);
        const c = n.getElementById(a);
        if (c) {
          const f = c.getAttribute("role"), p = c.getAttribute("aria-modal") === "true";
          f && N.has(f) && !p && (e(c), o(c));
        }
      }
    }
  };
  o(t);
}
function gt(t) {
  const e = /* @__PURE__ */ new Set();
  return et(t, (n) => {
    t.contains(n) || e.add(n);
  }), Array.from(e);
}
function nt(t) {
  const e = t.getAttribute("role");
  return !!(e && N.has(e));
}
function ot(t) {
  return t.hasAttribute("aria-controls") && t.getAttribute("aria-expanded") === "true";
}
function pt(t) {
  return ot(t) ? !0 : !!t.querySelector?.('[aria-controls][aria-expanded="true"]');
}
function vt(t) {
  if (!t.id) return !1;
  const e = O(t), n = CSS.escape(t.id), r = `[aria-controls~="${n}"][aria-expanded="true"], [aria-controls="${n}"][aria-expanded="true"]`;
  return !!(e.querySelector(r) && nt(t));
}
function L(t) {
  const e = z(t);
  return G(e) ? q(e).body : T(e) && U(e) ? e : L(e);
}
function rt(t, e = []) {
  const n = L(t), r = n === t.ownerDocument.body, o = P(n);
  return r ? e.concat(o, o.visualViewport || [], U(n) ? n : []) : e.concat(n, rt(n, []));
}
var it = /auto|scroll|overlay|hidden|clip/, st = /* @__PURE__ */ new Set(["inline", "contents"]);
function U(t) {
  const e = P(t), { overflow: n, overflowX: r, overflowY: o, display: i } = e.getComputedStyle(t);
  return it.test(n + o + r) && !st.has(i);
}
function ct(t) {
  const e = {
    each(n) {
      for (let r = 0; r < t.frames?.length; r += 1) {
        const o = t.frames[r];
        o && n(o);
      }
    },
    addEventListener(n, r, o) {
      return e.each((i) => {
        try {
          i.document.addEventListener(n, r, o);
        } catch {
        }
      }), () => {
        try {
          e.removeEventListener(n, r, o);
        } catch {
        }
      };
    },
    removeEventListener(n, r, o) {
      e.each((i) => {
        try {
          i.document.removeEventListener(n, r, o);
        } catch {
        }
      });
    }
  };
  return e;
}
function at(t) {
  const e = t.frameElement != null ? t.parent : null;
  return {
    addEventListener: (n, r, o) => {
      try {
        e?.addEventListener(n, r, o);
      } catch {
      }
      return () => {
        try {
          e?.removeEventListener(n, r, o);
        } catch {
        }
      };
    },
    removeEventListener: (n, r, o) => {
      try {
        e?.removeEventListener(n, r, o);
      } catch {
      }
    }
  };
}
var Y = "pointerdown.outside", _ = "focus.outside";
function lt(t) {
  for (const e of t)
    if (T(e) && F(e)) return !0;
  return !1;
}
var $ = (t) => "clientY" in t;
function ut(t, e) {
  if (!$(e) || !t) return !1;
  const n = t.getBoundingClientRect();
  return n.width === 0 || n.height === 0 ? !1 : n.top <= e.clientY && e.clientY <= n.top + n.height && n.left <= e.clientX && e.clientX <= n.left + n.width;
}
function dt(t, e) {
  return t.y <= e.y && e.y <= t.y + t.height && t.x <= e.x && e.x <= t.x + t.width;
}
function k(t, e) {
  if (!e || !$(t)) return !1;
  const n = e.scrollHeight > e.clientHeight, r = n && t.clientX > e.offsetLeft + e.clientWidth, o = e.scrollWidth > e.clientWidth, i = o && t.clientY > e.offsetTop + e.clientHeight, m = {
    x: e.offsetLeft,
    y: e.offsetTop,
    width: e.clientWidth + (n ? 16 : 0),
    height: e.clientHeight + (o ? 16 : 0)
  }, u = {
    x: t.clientX,
    y: t.clientY
  };
  return dt(m, u) ? r || i : !1;
}
function ft(t, e) {
  const {
    exclude: n,
    onFocusOutside: r,
    onPointerDownOutside: o,
    onInteractOutside: i,
    defer: m,
    followControlledElements: u = !0
  } = e;
  if (!t) return;
  const d = q(t), a = P(t), c = ct(a), f = at(a);
  function p(s, E) {
    if (!T(E) || !E.isConnected || Q(t, E) || ut(t, s) || u && tt(t, E)) return !1;
    const l = d.querySelector(`[aria-controls="${t.id}"]`);
    if (l) {
      const w = L(l);
      if (k(s, w)) return !1;
    }
    const h = L(t);
    return k(s, h) ? !1 : !n?.(E);
  }
  const v = /* @__PURE__ */ new Set(), R = J(t?.getRootNode());
  let S = !1;
  function C(s) {
    S = !0;
    const E = () => {
      S = !1;
    };
    d.addEventListener("pointerup", E, { once: !0 }), a.addEventListener("pointerup", E, { once: !0 });
    function l(h) {
      const w = m && !D() ? x : (y) => y(), b = h ?? s, W = b?.composedPath?.() ?? [b?.target];
      w(() => {
        const y = R ? W[0] : B(s);
        if (!(!t || !p(s, y))) {
          if (o || i) {
            const j = X(o, i);
            t.addEventListener(Y, j, { once: !0 });
          }
          V(t, Y, {
            bubbles: !1,
            cancelable: !0,
            detail: {
              originalEvent: b,
              contextmenu: K(b),
              focusable: lt(W),
              target: y
            }
          });
        }
      });
    }
    s.pointerType === "touch" ? (v.forEach((h) => h()), v.add(I(d, "click", l, { once: !0 })), v.add(f.addEventListener("click", l, { once: !0 })), v.add(c.addEventListener("click", l, { once: !0 }))) : l();
  }
  const g = /* @__PURE__ */ new Set(), M = setTimeout(() => {
    g.add(I(d, "pointerdown", C, !0)), g.add(f.addEventListener("pointerdown", C, !0)), g.add(c.addEventListener("pointerdown", C, !0));
  }, 0);
  function A(s) {
    if (S) return;
    (m ? x : (l) => l())(() => {
      const l = s?.composedPath?.() ?? [s?.target], h = R ? l[0] : B(s);
      if (!(!t || !p(s, h))) {
        if (r || i) {
          const w = X(r, i);
          t.addEventListener(_, w, { once: !0 });
        }
        V(t, _, {
          bubbles: !1,
          cancelable: !0,
          detail: {
            originalEvent: s,
            contextmenu: !1,
            focusable: F(h),
            target: h
          }
        });
      }
    });
  }
  return D() || (g.add(I(d, "focusin", A, !0)), g.add(f.addEventListener("focusin", A, !0)), g.add(c.addEventListener("focusin", A, !0))), () => {
    clearTimeout(M), v.forEach((s) => s()), g.forEach((s) => s());
  };
}
function wt(t, e) {
  const { defer: n } = e, r = n ? x : (i) => i(), o = [];
  return o.push(
    r(() => {
      const i = typeof t == "function" ? t() : t;
      o.push(ft(i, e));
    })
  ), () => {
    o.forEach((i) => i?.());
  };
}
function V(t, e, n) {
  const r = t.ownerDocument.defaultView || window, o = new r.CustomEvent(e, n);
  return t.dispatchEvent(o);
}
export {
  vt as a,
  U as b,
  rt as c,
  et as f,
  gt as g,
  pt as h,
  tt as i,
  wt as t
};
