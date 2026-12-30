import { s as rt, l as k, y as Nt, k as Ct, z as K, f as Pt, g as $t, A as jt, B as Rt } from "./mount-DUhP2Rd4.js";
var I = (t, e = []) => ({
  parts: (...n) => {
    if (Mt(e))
      return I(t, n);
    throw new Error("createAnatomy().parts(...) should only be called once. Did you mean to use .extendWith(...) ?");
  },
  extendWith: (...n) => I(t, [...e, ...n]),
  omit: (...n) => I(t, e.filter((r) => !n.includes(r))),
  rename: (n) => I(n, e),
  keys: () => e,
  build: () => [...new Set(e)].reduce(
    (n, r) => Object.assign(n, {
      [r]: {
        selector: [
          `&[data-scope="${S(t)}"][data-part="${S(r)}"]`,
          `& [data-scope="${S(t)}"][data-part="${S(r)}"]`
        ].join(", "),
        attrs: { "data-scope": S(t), "data-part": S(r) }
      }
    }),
    {}
  )
}), S = (t) => t.replace(/([A-Z])([A-Z])/g, "$1-$2").replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase(), Mt = (t) => t.length === 0, Ge = (t) => Math.max(0, Math.min(1, t)), Xe = (t, e) => t.map((n, r) => t[(Math.max(e, 0) + r) % t.length]), Je = (...t) => (e) => t.reduce((n, r) => r(n), e), Ze = () => {
}, z = (t) => typeof t == "object" && t !== null, He = 2147483647, Ye = (t) => t ? "" : void 0, Qe = (t) => t ? "true" : void 0, Ot = 1, It = 9, Dt = 11, w = (t) => z(t) && t.nodeType === Ot && typeof t.nodeName == "string", X = (t) => z(t) && t.nodeType === It, Kt = (t) => z(t) && t === t.window, pt = (t) => w(t) ? t.localName || "" : "#document";
function tn(t) {
  return ["html", "body", "#document"].includes(pt(t));
}
var ht = (t) => z(t) && t.nodeType !== void 0, N = (t) => ht(t) && t.nodeType === Dt && "host" in t, Lt = (t) => w(t) && t.localName === "input", en = (t) => !!t?.matches("a[href]"), nn = (t) => w(t) ? t.offsetWidth > 0 || t.offsetHeight > 0 || t.getClientRects().length > 0 : !1;
function _t(t) {
  if (!t) return !1;
  const e = t.getRootNode();
  return yt(e) === t;
}
var zt = /(textarea|select)/;
function rn(t) {
  if (t == null || !w(t)) return !1;
  try {
    return Lt(t) && t.selectionStart != null || zt.test(t.localName) || t.isContentEditable || t.getAttribute("contenteditable") === "true" || t.getAttribute("contenteditable") === "";
  } catch {
    return !1;
  }
}
function on(t, e) {
  if (!t || !e || !w(t) || !ht(e)) return !1;
  if (w(e) && t === e || t.contains(e)) return !0;
  const n = e.getRootNode?.();
  if (n && N(n)) {
    let r = e;
    for (; r; ) {
      if (t === r) return !0;
      r = r.parentNode || r.host;
    }
  }
  return !1;
}
function vt(t) {
  return X(t) ? t : Kt(t) ? t.document : t?.ownerDocument ?? document;
}
function Vt(t) {
  return vt(t).documentElement;
}
function Bt(t) {
  return N(t) ? Bt(t.host) : X(t) ? t.defaultView ?? window : w(t) ? t.ownerDocument?.defaultView ?? window : window;
}
function yt(t) {
  let e = t.activeElement;
  for (; e?.shadowRoot; ) {
    const n = e.shadowRoot.activeElement;
    if (!n || n === e) break;
    e = n;
  }
  return e;
}
function an(t) {
  if (pt(t) === "html") return t;
  const e = t.assignedSlot || t.parentNode || N(t) && t.host || Vt(t);
  return N(e) ? e.host : e;
}
function sn(t) {
  let e;
  try {
    if (e = t.getRootNode({ composed: !0 }), X(e) || N(e)) return e;
  } catch {
  }
  return t.ownerDocument ?? document;
}
var V = () => typeof document < "u";
function Ft() {
  return navigator.userAgentData?.platform ?? navigator.platform;
}
function Wt() {
  const t = navigator.userAgentData;
  return t && Array.isArray(t.brands) ? t.brands.map(({ brand: e, version: n }) => `${e}/${n}`).join(" ") : navigator.userAgent;
}
var J = (t) => V() && t.test(Ft()), mt = (t) => V() && t.test(Wt()), Ut = (t) => V() && t.test(navigator.vendor), un = () => V() && !!navigator.maxTouchPoints, qt = () => J(/^iPhone/i), Gt = () => J(/^iPad/i) || B() && navigator.maxTouchPoints > 1, Xt = () => qt() || Gt(), Jt = () => B() || Xt(), B = () => J(/^Mac/i), cn = () => Jt() && Ut(/apple/i), fn = () => mt(/Firefox/i), Zt = () => mt(/Android/i);
function ln(t) {
  const { selectionStart: e, selectionEnd: n, value: r } = t.currentTarget, o = t.data;
  return r.slice(0, e) + (o ?? "") + r.slice(n);
}
function Et(t) {
  return t.composedPath?.() ?? t.nativeEvent?.composedPath?.();
}
function dn(t) {
  return Et(t)?.[0] ?? t.target;
}
function gn(t) {
  const e = t.currentTarget;
  if (!e || !e.matches("a[href], button[type='submit'], input[type='submit']")) return !1;
  const r = t.button === 1, o = Ht(t);
  return r || o;
}
function pn(t) {
  const e = t.currentTarget;
  if (!e) return !1;
  const n = e.localName;
  return t.altKey ? n === "a" || n === "button" && e.type === "submit" || n === "input" && e.type === "submit" : !1;
}
function hn(t) {
  return te(t).isComposing || t.keyCode === 229;
}
function Ht(t) {
  return B() ? t.metaKey : t.ctrlKey;
}
function vn(t) {
  return t.key.length === 1 && !t.ctrlKey && !t.metaKey;
}
function yn(t) {
  return t.pointerType === "" && t.isTrusted ? !0 : Zt() && t.pointerType ? t.type === "click" && t.buttons === 1 : t.detail === 0 && !t.pointerType;
}
var mn = (t) => t.button === 0, En = (t) => t.button === 2 || B() && t.ctrlKey && t.button === 0, wn = (t) => t.ctrlKey || t.altKey || t.metaKey, Yt = (t) => "touches" in t && t.touches.length > 0, Qt = {
  Up: "ArrowUp",
  Down: "ArrowDown",
  Esc: "Escape",
  " ": "Space",
  ",": "Comma",
  Left: "ArrowLeft",
  Right: "ArrowRight"
}, ot = {
  ArrowLeft: "ArrowRight",
  ArrowRight: "ArrowLeft"
};
function Sn(t, e = {}) {
  const { dir: n = "ltr", orientation: r = "horizontal" } = e;
  let o = t.key;
  return o = Qt[o] ?? o, n === "rtl" && r === "horizontal" && o in ot && (o = ot[o]), o;
}
function te(t) {
  return t.nativeEvent ?? t;
}
var ee = /* @__PURE__ */ new Set(["PageUp", "PageDown"]), ne = /* @__PURE__ */ new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
function An(t) {
  return t.ctrlKey || t.metaKey ? 0.1 : ee.has(t.key) || t.shiftKey && ne.has(t.key) ? 10 : 1;
}
function bn(t, e = "client") {
  const n = Yt(t) ? t.touches[0] || t.changedTouches[0] : t;
  return { x: n[`${e}X`], y: n[`${e}Y`] };
}
var xn = (t, e, n, r) => {
  const o = typeof t == "function" ? t() : t;
  return o?.addEventListener(e, n, r), () => {
    o?.removeEventListener(e, n, r);
  };
}, Tn = (t) => {
  const n = Et(t)?.[0] ?? t.target;
  return t.currentTarget === n;
};
function re(t) {
  return t == null ? [] : Array.isArray(t) ? t : [t];
}
var kn = (t) => t[0], oe = (t) => t[t.length - 1], ae = (t, e) => t.indexOf(e) !== -1, se = (t, ...e) => t.concat(e), ie = (t, ...e) => t.filter((n) => !e.includes(n)), Nn = (t, e) => t.filter((n, r) => r !== e), Cn = (t) => Array.from(new Set(t)), Pn = (t, e) => {
  const n = new Set(e);
  return t.filter((r) => !n.has(r));
}, $n = (t, e) => ae(t, e) ? ie(t, e) : se(t, e);
function wt(t, e, n = {}) {
  const { step: r = 1, loop: o = !0 } = n, a = e + r, s = t.length, c = s - 1;
  return e === -1 ? r > 0 ? 0 : c : a < 0 ? o ? c : 0 : a >= s ? o ? 0 : e > s ? s : e : a;
}
function jn(t, e, n = {}) {
  return t[wt(t, e, n)];
}
function ue(t, e, n = {}) {
  const { step: r = 1, loop: o = !0 } = n;
  return wt(t, e, { step: -r, loop: o });
}
function Rn(t, e, n = {}) {
  return t[ue(t, e, n)];
}
function Mn(t, e) {
  return t.reduce((n, r, o) => (o % e === 0 ? n.push([r]) : oe(n)?.push(r), n), []);
}
function ce(t) {
  return t.reduce((e, n) => Array.isArray(n) ? e.concat(ce(n)) : e.concat(n), []);
}
function On(t, e) {
  return t.reduce(
    ([n, r], o) => (e(o) ? n.push(o) : r.push(o), [n, r]),
    [[], []]
  );
}
var at = (t) => t?.constructor.name === "Array", fe = (t, e) => {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++)
    if (!Z(t[n], e[n])) return !1;
  return !0;
}, Z = (t, e) => {
  if (Object.is(t, e)) return !0;
  if (t == null && e != null || t != null && e == null) return !1;
  if (typeof t?.isEqual == "function" && typeof e?.isEqual == "function")
    return t.isEqual(e);
  if (typeof t == "function" && typeof e == "function")
    return t.toString() === e.toString();
  if (at(t) && at(e))
    return fe(Array.from(t), Array.from(e));
  if (typeof t != "object" || typeof e != "object") return !1;
  const n = Object.keys(e ?? /* @__PURE__ */ Object.create(null)), r = n.length;
  for (let o = 0; o < r; o++)
    if (!Reflect.has(t, n[o])) return !1;
  for (let o = 0; o < r; o++) {
    const a = n[o];
    if (!Z(t[a], e[a])) return !1;
  }
  return !0;
}, le = (t) => Array.isArray(t), In = (t) => t === !0 || t === !1, St = (t) => t != null && typeof t == "object", Dn = (t) => St(t) && !le(t), de = (t) => typeof t == "string", b = (t) => typeof t == "function", Kn = (t) => t == null, ge = (t, e) => Object.prototype.hasOwnProperty.call(t, e), pe = (t) => Object.prototype.toString.call(t), At = Function.prototype.toString, he = At.call(Object), ve = (t) => {
  if (!St(t) || pe(t) != "[object Object]" || Ee(t)) return !1;
  const e = Object.getPrototypeOf(t);
  if (e === null) return !0;
  const n = ge(e, "constructor") && e.constructor;
  return typeof n == "function" && n instanceof n && At.call(n) == he;
}, ye = (t) => typeof t == "object" && t !== null && "$$typeof" in t && "props" in t, me = (t) => typeof t == "object" && t !== null && "__v_isVNode" in t, Ee = (t) => ye(t) || me(t), Ln = (t) => t, _n = () => {
}, st = (...t) => (...e) => {
  t.forEach(function(n) {
    n?.(...e);
  });
};
function we(t, e, ...n) {
  if (t in e) {
    const o = e[t];
    return b(o) ? o(...n) : o;
  }
  const r = new Error(`No matching key: ${JSON.stringify(t)} in ${JSON.stringify(Object.keys(e))}`);
  throw Error.captureStackTrace?.(r, we), r;
}
var Se = (t, e) => {
  try {
    return t();
  } catch (n) {
    return n instanceof Error && Error.captureStackTrace?.(n, Se), e?.();
  }
};
function zn(t, e = 0) {
  let n = 0, r = null;
  return ((...o) => {
    const a = Date.now(), s = a - n;
    s >= e ? (r && (clearTimeout(r), r = null), t(...o), n = a) : r || (r = setTimeout(() => {
      t(...o), n = Date.now(), r = null;
    }, e - s));
  });
}
var it = (t) => String.fromCharCode(t + (t > 25 ? 39 : 97));
function Ae(t) {
  let e = "", n;
  for (n = Math.abs(t); n > 52; n = n / 52 | 0) e = it(n % 52) + e;
  return it(n % 52) + e;
}
function be(t, e) {
  let n = e.length;
  for (; n; ) t = t * 33 ^ e.charCodeAt(--n);
  return t;
}
var Vn = (t) => Ae(be(5381, t) >>> 0);
function bt(t) {
  if (!ve(t) || t === void 0) return t;
  const e = Reflect.ownKeys(t).filter((r) => typeof r == "string"), n = {};
  for (const r of e) {
    const o = t[r];
    o !== void 0 && (n[r] = bt(o));
  }
  return n;
}
function Bn(t, e) {
  const n = {};
  for (const r of e) {
    const o = t[r];
    o !== void 0 && (n[r] = o);
  }
  return n;
}
function U(...t) {
  t.length === 1 ? t[0] : t[1], t.length === 2 && t[0];
}
function ut(...t) {
  t.length === 1 ? t[0] : t[1], t.length === 2 && t[0];
}
function H(t, e) {
  if (t == null) throw new Error(e());
}
function Fn(t, e, n) {
  let r = [];
  for (const o of e)
    t[o] == null && r.push(o);
  if (r.length > 0)
    throw new Error(`[zag-js${n ? ` > ${n}` : ""}] missing required props: ${r.join(", ")}`);
}
var m = ".", xt = "#", ct = /* @__PURE__ */ new WeakMap(), Tt = /* @__PURE__ */ new WeakMap();
function q(t) {
  return t.join(m);
}
function xe(t) {
  return t.includes(m);
}
function kt(t) {
  return t.startsWith(xt);
}
function Te(t) {
  return t.startsWith(m);
}
function ke(t) {
  return kt(t) ? t.slice(xt.length) : t;
}
function G(t, e) {
  return t ? `${t}${m}${e}` : e;
}
function Ne(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (o, a) => {
    e.set(o, a);
    const s = a.id;
    s && (n.has(s) && ut(`[zag-js] Duplicate state id: "${s}"`), n.set(s, o));
    const c = a.states;
    if (c) {
      H(a.initial, () => `[zag-js] Compound state "${o}" has child states but no "initial" property`), a.initial in c || ut(
        `[zag-js] Compound state "${o}" has initial "${String(a.initial)}" which is not a child state`
      );
      for (const [l, h] of Object.entries(c)) {
        if (!h) continue;
        const P = G(o, l);
        r(P, h);
      }
    }
  };
  for (const [o, a] of Object.entries(t.states))
    a && r(o, a);
  return { index: e, idIndex: n };
}
function C(t) {
  const e = ct.get(t);
  if (e) return e;
  const { index: n, idIndex: r } = Ne(t);
  return ct.set(t, n), Tt.set(t, r), n;
}
function Ce(t, e) {
  return C(t), Tt.get(t)?.get(e);
}
function Y(t) {
  return t ? String(t).split(m).filter(Boolean) : [];
}
function L(t, e) {
  if (!e) return [];
  const n = C(t), r = Y(e), o = [], a = [];
  for (const s of r) {
    a.push(s);
    const c = q(a), l = n.get(c);
    if (!l) break;
    o.push({ path: c, state: l });
  }
  return o;
}
function T(t, e) {
  const n = C(t), r = Y(e);
  if (!r.length) return e;
  const o = [];
  for (const c of r) {
    o.push(c);
    const l = q(o);
    if (!n.has(l)) return e;
  }
  let a = q(o), s = n.get(a);
  for (; s?.initial; ) {
    const c = `${a}${m}${s.initial}`, l = n.get(c);
    if (!l) break;
    a = c, s = l;
  }
  return a;
}
function ft(t, e) {
  return C(t).has(e);
}
function lt(t, e, n) {
  const r = String(e);
  if (kt(r)) {
    const o = ke(r), a = Ce(t, o);
    return H(a, () => `[zag-js] Unknown state id: "${o}"`), T(t, a);
  }
  if (Te(r) && n) {
    const o = G(n, r.slice(1));
    return T(t, o);
  }
  if (!xe(r) && n) {
    const o = Y(n);
    for (let a = o.length - 1; a >= 1; a--) {
      const s = o.slice(0, a).join(m), c = G(s, r);
      if (ft(t, c)) return T(t, c);
    }
    if (ft(t, r)) return T(t, r);
  }
  return T(t, r);
}
function Pe(t, e, n) {
  const r = L(t, e);
  for (let a = r.length - 1; a >= 0; a--) {
    const c = r[a]?.state.on?.[n];
    if (c) return { transitions: c, source: r[a]?.path };
  }
  return { transitions: t.on?.[n], source: void 0 };
}
function $e(t, e, n, r) {
  const o = e ? L(t, e) : [], a = L(t, n);
  let s = 0;
  for (; s < o.length && s < a.length && o[s]?.path === a[s]?.path; )
    s += 1;
  let c = o.slice(s).reverse(), l = a.slice(s);
  const h = o.at(-1)?.path === a.at(-1)?.path;
  return r && h && (c = o.slice().reverse(), l = a), { exiting: c, entering: l };
}
function je(t, e) {
  return t ? t === e || t.startsWith(`${e}${m}`) : !1;
}
function Re(t, e, n) {
  return L(t, e).some((r) => r.state.tags?.includes(n));
}
function Me() {
  return {
    and: (...t) => function(n) {
      return t.every((r) => n.guard(r));
    },
    or: (...t) => function(n) {
      return t.some((r) => n.guard(r));
    },
    not: (t) => function(n) {
      return !n.guard(t);
    }
  };
}
function Oe(t) {
  return C(t), t;
}
function Wn() {
  return {
    guards: Me(),
    createMachine: (t) => Oe(t),
    choose: (t) => function({ choose: n }) {
      return n(t)?.actions;
    }
  };
}
var A = /* @__PURE__ */ ((t) => (t.NotStarted = "Not Started", t.Started = "Started", t.Stopped = "Stopped", t))(A || {}), D = "__init__";
function Ie(t) {
  const e = () => t.getRootNode?.() ?? document, n = () => vt(e());
  return {
    ...t,
    getRootNode: e,
    getDoc: n,
    getWin: () => n().defaultView ?? window,
    getActiveElement: () => yt(e()),
    isActiveElement: _t,
    getById: (s) => e().getElementById(s)
  };
}
function De(t) {
  return new Proxy({}, {
    get(e, n) {
      return n === "style" ? (r) => t({ style: r }).style : t;
    }
  });
}
function Ke(t) {
  return t.charAt(0).toUpperCase() + t.substr(1).toLowerCase();
}
var dt = {
  htmlFor: "for",
  className: "class",
  onDoubleClick: "onDblclick",
  onChange: "onInput",
  onFocus: "onFocusin",
  onBlur: "onFocusout",
  defaultValue: "value",
  defaultChecked: "checked"
}, Le = "viewBox,className,preserveAspectRatio,fillRule,clipPath,clipRule,strokeWidth,strokeLinecap,strokeLinejoin,strokeDasharray,strokeDashoffset,strokeMiterlimit".split(
  ","
);
function _e(t) {
  return t in dt ? dt[t] : t.startsWith("on") ? `on${Ke(t.substr(2))}` : Le.includes(t) ? t : t.toLowerCase();
}
var ze = De((t) => {
  const e = {};
  for (const n in t) {
    const r = t[n];
    n === "children" ? typeof r == "string" && (e.innerHTML = r) : e[_e(n)] = t[n];
  }
  return e;
});
function _(t) {
  const e = t().defaultValue ?? t().value, n = t().isEqual ?? Object.is, r = rt(e), o = k(() => t().value !== void 0), a = rt(o.value ? t().value : r.value);
  return {
    initial: e,
    ref: a,
    get() {
      return o.value ? t().value : r.value;
    },
    set(s) {
      const c = o.value ? t().value : r.value, l = b(s) ? s(c) : s;
      t().debug && console.log(`[bindable > ${t().debug}] setValue`, { next: l, prev: c }), o.value || (r.value = l), n(l, c) || t().onChange?.(l, c);
    },
    invoke(s, c) {
      t().onChange?.(s, c);
    },
    hash(s) {
      return t().hash?.(s) ?? String(s);
    }
  };
}
_.cleanup = (t) => {
  Nt(() => t());
};
_.ref = (t) => {
  let e = t;
  return {
    get: () => e,
    set: (n) => {
      e = n;
    }
  };
};
function Ve(t) {
  const e = { current: t };
  return {
    get(n) {
      return e.current[n];
    },
    set(n, r) {
      e.current[n] = r;
    }
  };
}
var Be = (t, e) => {
  Ct(
    () => [...t.map((n) => n())],
    (n, r) => {
      let o = !1;
      for (let a = 0; a < n.length; a++)
        if (!Z(r[a], K(n[a]))) {
          o = !0;
          break;
        }
      o && e();
    }
  );
};
function Fe(t, e = {}) {
  const n = k(() => {
    const { id: i, ids: u, getRootNode: d } = K(e);
    return Ie({ id: i, ids: u, getRootNode: d });
  }), r = (...i) => {
    t.debug && console.log(...i);
  }, o = k(
    () => t.props?.({
      props: bt(K(e)),
      get scope() {
        return n.value;
      }
    }) ?? K(e)
  ), a = We(o), s = t.context?.({
    prop: a,
    bindable: _,
    get scope() {
      return n.value;
    },
    flush: gt,
    getContext() {
      return c;
    },
    getComputed() {
      return M;
    },
    getRefs() {
      return R;
    },
    getEvent() {
      return j();
    }
  }), c = {
    get(i) {
      return s[i]?.get();
    },
    set(i, u) {
      s[i]?.set(u);
    },
    initial(i) {
      return s[i]?.initial;
    },
    hash(i) {
      const u = s[i]?.get();
      return s[i]?.hash(u);
    }
  };
  let l = /* @__PURE__ */ new Map(), h = null, P = { current: null }, $ = { current: { type: "" } };
  const j = () => ({
    ...$.current,
    current() {
      return $.current;
    },
    previous() {
      return P.current;
    }
  }), Q = () => ({
    ...y,
    matches(...i) {
      const u = y.get();
      return i.some((d) => je(u, d));
    },
    hasTag(i) {
      const u = y.get();
      return Re(t, u, i);
    }
  }), R = Ve(t.refs?.({ prop: a, context: c }) ?? {}), v = () => ({
    state: Q(),
    context: c,
    event: j(),
    prop: a,
    send: F,
    action: E,
    guard: tt,
    track: Be,
    refs: R,
    computed: M,
    flush: gt,
    get scope() {
      return n.value;
    },
    choose: nt
  }), E = (i) => {
    const u = b(i) ? i(v()) : i;
    if (!u) return;
    const d = u.map((p) => {
      const f = t.implementations?.actions?.[p];
      return f || U(`[zag-js] No implementation found for action "${JSON.stringify(p)}"`), f;
    });
    for (const p of d)
      p?.(v());
  }, tt = (i) => {
    if (b(i)) return i(v());
    const u = t.implementations?.guards?.[i];
    return u || U(`[zag-js] No implementation found for guard "${JSON.stringify(i)}"`), u?.(v());
  }, et = (i) => {
    const u = b(i) ? i(v()) : i;
    if (!u) return;
    const d = u.map((f) => {
      const g = t.implementations?.effects?.[f];
      return g || U(`[zag-js] No implementation found for effect "${JSON.stringify(f)}"`), g;
    }), p = [];
    for (const f of d) {
      const g = f?.(v());
      g && p.push(g);
    }
    return () => p.forEach((f) => f?.());
  }, nt = (i) => re(i).find((u) => {
    let d = !u.guard;
    return de(u.guard) ? d = !!tt(u.guard) : b(u.guard) && (d = u.guard(v())), d;
  }), M = (i) => {
    H(t.computed, () => "[zag-js] No computed object found on machine");
    const u = t.computed[i];
    return u({
      context: c,
      event: j(),
      prop: a,
      refs: R,
      get scope() {
        return n.value;
      },
      computed: M
    });
  }, y = _(() => ({
    defaultValue: lt(t, t.initialState({ prop: a })),
    onChange(i, u) {
      const { exiting: d, entering: p } = $e(t, u, i, h?.reenter);
      if (d.forEach((f) => {
        l.get(f.path)?.(), l.delete(f.path);
      }), d.forEach((f) => {
        E(f.state?.exit);
      }), E(h?.actions), p.forEach((f) => {
        const g = et(f.state?.effects);
        if (g) {
          const W = l.get(f.path);
          l.set(f.path, W ? st(W, g) : g);
        }
      }), u === D) {
        E(t.entry);
        const f = et(t.effects);
        if (f) {
          const g = l.get(D);
          l.set(D, g ? st(g, f) : f);
        }
      }
      p.forEach((f) => {
        E(f.state?.entry);
      });
    }
  }));
  let x = A.NotStarted, O = [];
  Pt(() => {
    const i = x === A.Started;
    x = A.Started, r(i ? "rehydrating..." : "initializing..."), y.invoke(y.initial, D);
    const u = O;
    O = [];
    for (const d of u)
      F(d);
  }), $t(() => {
    x = A.Stopped, O = [], r("unmounting...");
    const i = l.values();
    for (const u of i) u?.();
    l = /* @__PURE__ */ new Map(), E(t.exit);
  });
  const F = (i) => {
    if (x !== A.Started) {
      O.push(i);
      return;
    }
    P.current = $.current, $.current = i;
    let u = y.get();
    const { transitions: d, source: p } = Pe(t, u, i.type), f = nt(d);
    if (!f) return;
    h = f;
    const g = lt(t, f.target ?? u, p);
    r("transition", i.type, f.target || u, `(${f.actions})`), g !== u ? y.set(g) : f.reenter ? y.invoke(u, u) : E(f.actions);
  };
  return t.watch?.(v()), {
    state: Q(),
    send: F,
    context: c,
    prop: a,
    get scope() {
      return n.value;
    },
    refs: R,
    computed: M,
    event: j(),
    getStatus: () => x
  };
}
function We(t) {
  return function(n) {
    return t.value[n];
  };
}
var gt = (t) => {
  jt().then(() => {
    t();
  });
};
function Un(t, e, n) {
  const r = Rt(), o = Fe(
    t,
    k(() => {
      const a = n();
      return { ...a, id: a.id ?? r };
    })
  );
  return { service: o, api: k(() => e(o, ze)) };
}
const Ue = { type: Boolean, default: void 0 }, qn = { id: String, open: Ue, defaultOpen: Boolean }, Gn = { portal: { type: Boolean, default: !0 } }, Xn = { "update:open": (t) => !0 };
function Jn() {
  let t = null;
  const e = (n) => {
    t = n;
  };
  return (n) => ({ ...n, ref: e, value: t ? t.value : n.value });
}
export {
  ge as $,
  An as A,
  wn as B,
  bn as C,
  Se as D,
  Gn as E,
  Jn as F,
  pn as G,
  gn as H,
  En as I,
  hn as J,
  H as K,
  en as L,
  Wn as M,
  Jt as N,
  we as O,
  $n as P,
  In as Q,
  Z as R,
  te as S,
  Mn as T,
  b as U,
  bt as V,
  de as W,
  Bt as X,
  Rn as Y,
  jn as Z,
  w as _,
  Qe as a,
  vn as a0,
  rn as a1,
  Ln as a2,
  Ue as a3,
  Vn as a4,
  ce as a5,
  Ze as a6,
  nn as a7,
  Lt as a8,
  yt as a9,
  re as aA,
  vt as aa,
  X as ab,
  Xt as ac,
  _t as ad,
  sn as ae,
  an as af,
  tn as ag,
  N as ah,
  un as ai,
  Je as aj,
  yn as ak,
  B as al,
  _n as am,
  Kn as an,
  Ge as ao,
  fn as ap,
  Xe as aq,
  He as ar,
  ln as as,
  ut as at,
  Tn as au,
  Bn as av,
  Nn as aw,
  le as ax,
  On as ay,
  Pn as az,
  dn as b,
  I as c,
  Ye as d,
  on as e,
  Oe as f,
  Sn as g,
  xn as h,
  mn as i,
  se as j,
  st as k,
  Dn as l,
  Fn as m,
  wt as n,
  Un as o,
  ue as p,
  oe as q,
  ie as r,
  kn as s,
  zn as t,
  Cn as u,
  cn as v,
  U as w,
  Me as x,
  qn as y,
  Xn as z
};
