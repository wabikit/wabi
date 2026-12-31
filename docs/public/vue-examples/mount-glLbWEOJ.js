// @__NO_SIDE_EFFECTS__
function Ks(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const z = {}, rt = [], Fe = () => {
}, Gn = () => !1, rs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), is = (e) => e.startsWith("onUpdate:"), ee = Object.assign, Bs = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, ii = Object.prototype.hasOwnProperty, L = (e, t) => ii.call(e, t), M = Array.isArray, ze = (e) => pt(e) === "[object Map]", Yt = (e) => pt(e) === "[object Set]", pn = (e) => pt(e) === "[object Date]", I = (e) => typeof e == "function", X = (e) => typeof e == "string", De = (e) => typeof e == "symbol", B = (e) => e !== null && typeof e == "object", Jn = (e) => (B(e) || I(e)) && I(e.then) && I(e.catch), zn = Object.prototype.toString, pt = (e) => zn.call(e), li = (e) => pt(e).slice(8, -1), Yn = (e) => pt(e) === "[object Object]", Vs = (e) => X(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, St = /* @__PURE__ */ Ks(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), oi = 1e4, ls = (e) => {
  let t = /* @__PURE__ */ Object.create(null), s = 0;
  return ((n) => {
    const r = t[n];
    return r !== void 0 ? r : (++s > oi && (t = /* @__PURE__ */ Object.create(null), s = 1), t[n] = e(n));
  });
}, fi = /-\w/g, xe = /* @__PURE__ */ ls((e) => e.replace(fi, (t) => t.slice(1).toUpperCase())), ci = /\B([A-Z])/g, ot = /* @__PURE__ */ ls(
  (e) => e.replace(ci, "-$1").toLowerCase()
), kn = /* @__PURE__ */ ls((e) => e.charAt(0).toUpperCase() + e.slice(1)), ps = /* @__PURE__ */ ls((e) => e ? `on${kn(e)}` : ""), Re = (e, t) => !Object.is(e, t), gs = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Xn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, ui = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let gn;
const os = () => gn || (gn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Us(e) {
  if (M(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = X(n) ? pi(n) : Us(n);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (X(e) || B(e))
    return e;
}
const ai = /;(?![^(]*\))/g, hi = /:([^]+)/, di = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function pi(e) {
  const t = {};
  return e.replace(di, (s) => s.startsWith("/*") ? "" : s).split(ai).forEach((s) => {
    if (s) {
      const n = s.split(hi);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ws(e) {
  let t = "";
  if (X(e))
    t = e;
  else if (M(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ws(e[s]);
      n && (t += n + " ");
    }
  else if (B(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const gi = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", mi = /* @__PURE__ */ Ks(gi);
function Zn(e) {
  return !!e || e === "";
}
function _i(e, t, s) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let r = 0; n && r < e.length; r++)
    n = fs(e[r], t[r], s);
  return n;
}
function mn(e, t, s) {
  if (e.size !== t.size) return !1;
  const n = Array.from(t), r = new Uint8Array(n.length);
  for (const i of e) {
    let l = -1;
    for (let o = 0; o < n.length; o++)
      if (!r[o] && fs(i, n[o], s)) {
        l = o;
        break;
      }
    if (l < 0) return !1;
    r[l] = 1;
  }
  return !0;
}
function bi(e, t, s) {
  let n = ze(e), r = ze(t);
  if (n || r || (n = Yt(e), r = Yt(t), n || r))
    return n && r ? mn(e, t, s) : !1;
  const i = Object.keys(e).length, l = Object.keys(t).length;
  if (i !== l)
    return !1;
  for (const o in e) {
    const c = L(e, o), h = L(t, o);
    if (c && !h || !c && h || !fs(e[o], t[o], s))
      return !1;
  }
  return bn(e) === bn(t);
}
function _n(e, t, s, n) {
  s || (s = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [r, i] = s;
  if (r.has(e) || i.has(t))
    return r.get(e) === t && i.get(t) === e;
  r.set(e, t), i.set(t, e);
  const l = n(e, t, s);
  return r.delete(e), i.delete(t), l;
}
function fs(e, t, s) {
  if (e === t) return !0;
  let n = pn(e), r = pn(t);
  return n || r ? n && r ? e.getTime() === t.getTime() : !1 : (n = De(e), r = De(t), n || r ? e === t : (n = M(e), r = M(t), n || r ? n && r ? _n(e, t, s, _i) : !1 : (n = B(e), r = B(t), n || r ? !n || !r ? !1 : _n(e, t, s, bi) : String(e) === String(t))));
}
function bn(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? pt(e) : String(e);
}
const Qn = (e) => !!(e && e.__v_isRef === !0), yi = (e) => X(e) ? e : e == null ? "" : M(e) || B(e) && (e.toString === zn || !I(e.toString)) ? Qn(e) ? yi(e.value) : JSON.stringify(e, er, 2) : String(e), er = (e, t) => Qn(t) ? er(e, t.value) : ze(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], i) => (s[ms(n, i) + " =>"] = r, s),
    {}
  )
} : Yt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => ms(s))
} : De(t) ? ms(t) : B(t) && !M(t) && !Yn(t) ? String(t) : t, ms = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    De(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
let Q;
class tr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Q && (Q.active ? (this.parent = Q, this.index = (Q.scopes || (Q.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes) {
        const n = this.scopes.slice();
        for (t = 0, s = n.length; t < s; t++)
          n[t].pause();
      }
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, s = r.length; t < s; t++)
          r[t].resume();
      }
      const n = this.effects.slice();
      for (t = 0, s = n.length; t < s; t++)
        n[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = Q;
      try {
        return Q = this, t();
      } finally {
        Q = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Q, Q = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Q === this)
        Q = this.prevScope;
      else {
        let t = Q;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        const r = this.scopes.slice();
        for (s = 0, n = r.length; s < n; s++)
          r[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function sr() {
  return Q;
}
function xi(e, t = !1) {
  Q && (Q.active ? Q.cleanups.push(e) : e());
}
let J;
const _s = /* @__PURE__ */ new WeakSet();
class nr {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Q && (Q.active ? Q.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, _s.has(this) && (_s.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ir(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, yn(this), lr(this);
    const t = J, s = ve;
    J = this, ve = !0;
    try {
      return this.fn();
    } finally {
      or(this), J = t, ve = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Js(t);
      this.deps = this.depsTail = void 0, yn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? _s.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Es(this) && this.run();
  }
  get dirty() {
    return Es(this);
  }
}
let rr = 0, wt, Tt;
function ir(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Tt, Tt = e;
    return;
  }
  e.next = wt, wt = e;
}
function qs() {
  rr++;
}
function Gs() {
  if (--rr > 0)
    return;
  if (Tt) {
    let t = Tt;
    for (Tt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; wt; ) {
    let t = wt;
    for (wt = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function lr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function or(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), Js(n), vi(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function Es(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (fr(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function fr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Pt) || (e.globalVersion = Pt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Es(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = J, n = ve;
  J = e, ve = !0;
  try {
    lr(e);
    const r = e.fn(e._value);
    (t.version === 0 || Re(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    J = s, ve = n, or(e), e.flags &= -3;
  }
}
function Js(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep)
      Js(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function vi(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let ve = !0;
const cr = [];
function je() {
  cr.push(ve), ve = !1;
}
function He() {
  const e = cr.pop();
  ve = e === void 0 ? !0 : e;
}
function yn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = J;
    J = void 0;
    try {
      t();
    } finally {
      J = s;
    }
  }
}
let Pt = 0;
class Si {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class zs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!J || !ve || J === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== J)
      s = this.activeLink = new Si(J, this), J.deps ? (s.prevDep = J.depsTail, J.depsTail.nextDep = s, J.depsTail = s) : J.deps = J.depsTail = s, ur(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = J.depsTail, s.nextDep = void 0, J.depsTail.nextDep = s, J.depsTail = s, J.deps === s && (J.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Pt++, this.notify(t);
  }
  notify(t) {
    qs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Gs();
    }
  }
}
function ur(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ur(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Os = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ Symbol(
  ""
), Ms = /* @__PURE__ */ Symbol(
  ""
), ht = /* @__PURE__ */ Symbol(
  ""
);
function ne(e, t, s) {
  if (ve && J) {
    let n = Os.get(e);
    n || Os.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new zs()), r.map = n, r.key = s), r.track();
  }
}
function Ve(e, t, s, n, r, i) {
  const l = Os.get(e);
  if (!l) {
    Pt++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (qs(), t === "clear")
    l.forEach(o);
  else {
    const c = M(e), h = c && Vs(s);
    if (c && s === "length") {
      const a = Number(n);
      l.forEach((d, y) => {
        (y === "length" || y === ht || !De(y) && y >= a) && o(d);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), h && o(l.get(ht)), t) {
        case "add":
          c ? h && o(l.get("length")) : (o(l.get(it)), ze(e) && o(l.get(Ms)));
          break;
        case "delete":
          c || (o(l.get(it)), ze(e) && o(l.get(Ms)));
          break;
        case "set":
          ze(e) && o(l.get(it));
          break;
      }
  }
  Gs();
}
function ct(e) {
  const t = /* @__PURE__ */ $(e);
  return t === e || (ne(t, "iterate", ht), /* @__PURE__ */ he(e)) ? t : /* @__PURE__ */ Se(e) ? /* @__PURE__ */ Ue(e) ? t.map((s) => Ye(de(s))) : t.map(Ye) : t.map(de);
}
function cs(e) {
  return ne(e = /* @__PURE__ */ $(e), "iterate", ht), e;
}
const wi = (e) => Ye(de(e));
function Ke(e) {
  return /* @__PURE__ */ Se(e) ? /* @__PURE__ */ Ue(e) ? wi : Ye : de;
}
const Ti = {
  __proto__: null,
  [Symbol.iterator]() {
    return bs(this, Symbol.iterator, Ke(this));
  },
  concat(...e) {
    return ct(this).concat(
      ...e.map((t) => M(t) ? ct(t) : t)
    );
  },
  entries() {
    const e = Ke(this);
    return bs(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Le(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Le(
      this,
      "filter",
      e,
      t,
      (s) => s.map(Ke(this)),
      arguments
    );
  },
  find(e, t) {
    return Le(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (s) => Ke(this)(s),
      arguments
    );
  },
  findIndex(e, t) {
    return Le(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Le(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (s) => Ke(this)(s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Le(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Le(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ys(this, "includes", e);
  },
  indexOf(...e) {
    return ys(this, "indexOf", e);
  },
  join(e) {
    return ct(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ys(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Le(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return _t(this, "pop");
  },
  push(...e) {
    return _t(this, "push", e);
  },
  reduce(e, ...t) {
    return vn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return vn(this, "reduceRight", e, t);
  },
  shift() {
    return _t(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Le(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return _t(this, "splice", e);
  },
  toReversed() {
    return ct(this).toReversed();
  },
  toSorted(e) {
    return ct(this).toSorted(e);
  },
  toSpliced(...e) {
    return ct(this).toSpliced(...e);
  },
  unshift(...e) {
    return _t(this, "unshift", e);
  },
  values() {
    return bs(this, "values", Ke(this));
  }
};
function bs(e, t, s) {
  const n = cs(e), r = n[t], i = r.call(n);
  if (n !== e && !/* @__PURE__ */ he(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const l = Object.create(Object.getPrototypeOf(i));
      return l.next = () => xn(i.next(), s), r !== ar[t] && Object.defineProperties(l, {
        return: {
          get() {
            const o = i.return;
            return typeof o == "function" ? o.bind(i) : o;
          }
        },
        throw: {
          get() {
            const o = i.throw;
            return typeof o == "function" ? o.bind(i) : o;
          }
        }
      }), l;
    }
    i._next = i.next, i.next = () => xn(i._next(), s);
  }
  return i;
}
function xn(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const ar = Array.prototype;
function Le(e, t, s, n, r, i) {
  const l = cs(e), o = l !== e && !/* @__PURE__ */ he(e), c = l[t];
  if (c !== ar[t]) {
    const d = c.apply(e, i);
    return o ? de(d) : d;
  }
  let h = s;
  if (l !== e)
    if (o) {
      const d = Ke(e);
      h = function(y, O) {
        return s.call(this, d(y), O, e);
      };
    } else s.length > 2 && (h = function(d, y) {
      return s.call(this, d, y, e);
    });
  const a = c.call(l, h, n);
  return o && r ? r(a) : a;
}
function vn(e, t, s, n) {
  const r = cs(e), i = r !== e && !/* @__PURE__ */ he(e);
  let l = s, o = !1;
  if (r !== e)
    if (i) {
      const h = Ke(e);
      o = n.length === 0, l = function(a, d, y) {
        return o && (o = !1, a = h(a)), s.call(this, a, h(d), y, e);
      };
    } else s.length > 3 && (l = function(h, a, d) {
      return s.call(this, h, a, d, e);
    });
  const c = r[t](l, ...n);
  return o ? Ke(e)(c) : c;
}
function ys(e, t, s) {
  const n = /* @__PURE__ */ $(e);
  ne(n, "iterate", ht);
  const r = n[t](...s);
  return (r === -1 || r === !1) && /* @__PURE__ */ Zs(s[0]) ? (s[0] = /* @__PURE__ */ $(s[0]), n[t](...s)) : r;
}
function _t(e, t, s = []) {
  je(), qs();
  const n = (/* @__PURE__ */ $(e))[t].apply(e, s);
  return Gs(), He(), n;
}
const Ci = /* @__PURE__ */ Ks("__proto__,__v_isRef,__isVue"), hr = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(De)
);
function Ai(e) {
  De(e) || (e = String(e));
  const t = /* @__PURE__ */ $(this);
  return ne(t, "has", e), t.hasOwnProperty(e);
}
class dr {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (s === "__v_isReactive")
      return !r;
    if (s === "__v_isReadonly")
      return r;
    if (s === "__v_isShallow")
      return i;
    if (s === "__v_raw")
      return n === (r ? i ? Hi : _r : i ? mr : gr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = M(t);
    if (!r) {
      let c;
      if (l && (c = Ti[s]))
        return c;
      if (s === "hasOwnProperty")
        return Ai;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ re(t) ? t : n
    );
    if ((De(s) ? hr.has(s) : Ci(s)) || (r || ne(t, "get", s), i))
      return o;
    if (/* @__PURE__ */ re(o)) {
      const c = l && Vs(s) ? o : o.value;
      return r && B(c) ? /* @__PURE__ */ Rs(c) : c;
    }
    return B(o) ? r ? /* @__PURE__ */ Rs(o) : /* @__PURE__ */ ks(o) : o;
  }
}
class pr extends dr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    const l = M(t) && Vs(s);
    if (!this._isShallow) {
      const h = /* @__PURE__ */ Se(i);
      if (!/* @__PURE__ */ he(n) && !/* @__PURE__ */ Se(n) && (i = /* @__PURE__ */ $(i), n = /* @__PURE__ */ $(n)), !l && /* @__PURE__ */ re(i) && !/* @__PURE__ */ re(n))
        return h || (i.value = n), !0;
    }
    const o = l ? Number(s) < t.length : L(t, s), c = Reflect.set(
      t,
      s,
      n,
      /* @__PURE__ */ re(t) ? t : r
    );
    return t === /* @__PURE__ */ $(r) && c && (o ? Re(n, i) && Ve(t, "set", s, n) : Ve(t, "add", s, n)), c;
  }
  deleteProperty(t, s) {
    const n = L(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Ve(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!De(s) || !hr.has(s)) && ne(t, "has", s), n;
  }
  ownKeys(t) {
    return ne(
      t,
      "iterate",
      M(t) ? "length" : it
    ), Reflect.ownKeys(t);
  }
}
class Ei extends dr {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const Oi = /* @__PURE__ */ new pr(), Mi = /* @__PURE__ */ new Ei(), Pi = /* @__PURE__ */ new pr(!0);
const Ps = (e) => e, Bt = (e) => Reflect.getPrototypeOf(e);
function Ri(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, i = /* @__PURE__ */ $(r), l = ze(i), o = e === "entries" || e === Symbol.iterator && l, c = e === "keys" && l, h = r[e](...n), a = s ? Ps : t ? Ye : de;
    return !t && ne(
      i,
      "iterate",
      c ? Ms : it
    ), ee(
      // inheriting all iterator properties
      Object.create(h),
      {
        // iterator protocol
        next() {
          const { value: d, done: y } = h.next();
          return y ? { value: d, done: y } : {
            value: o ? [a(d[0]), a(d[1])] : a(d),
            done: y
          };
        }
      }
    );
  };
}
function Vt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ii(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw, l = /* @__PURE__ */ $(i), o = /* @__PURE__ */ $(r);
      e || (Re(r, o) && ne(l, "get", r), ne(l, "get", o));
      const { has: c } = Bt(l), h = t ? Ps : e ? Ye : de;
      if (c.call(l, r))
        return h(i.get(r));
      if (c.call(l, o))
        return h(i.get(o));
      i !== l && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && ne(/* @__PURE__ */ $(r), "iterate", it), r.size;
    },
    has(r) {
      const i = this.__v_raw, l = /* @__PURE__ */ $(i), o = /* @__PURE__ */ $(r);
      return e || (Re(r, o) && ne(l, "has", r), ne(l, "has", o)), r === o ? i.has(r) : i.has(r) || i.has(o);
    },
    forEach(r, i) {
      const l = this, o = l.__v_raw, c = /* @__PURE__ */ $(o), h = t ? Ps : e ? Ye : de;
      return !e && ne(c, "iterate", it), o.forEach((a, d) => r.call(i, h(a), h(d), l));
    }
  };
  return ee(
    s,
    e ? {
      add: Vt("add"),
      set: Vt("set"),
      delete: Vt("delete"),
      clear: Vt("clear")
    } : {
      add(r) {
        const i = /* @__PURE__ */ $(this), l = Bt(i), o = /* @__PURE__ */ $(r), c = !t && !/* @__PURE__ */ he(r) && !/* @__PURE__ */ Se(r) ? o : r;
        return l.has.call(i, c) || Re(r, c) && l.has.call(i, r) || Re(o, c) && l.has.call(i, o) || (i.add(c), Ve(i, "add", c, c)), this;
      },
      set(r, i) {
        !t && !/* @__PURE__ */ he(i) && !/* @__PURE__ */ Se(i) && (i = /* @__PURE__ */ $(i));
        const l = /* @__PURE__ */ $(this), { has: o, get: c } = Bt(l);
        let h = o.call(l, r);
        h || (r = /* @__PURE__ */ $(r), h = o.call(l, r));
        const a = c.call(l, r);
        return l.set(r, i), h ? Re(i, a) && Ve(l, "set", r, i) : Ve(l, "add", r, i), this;
      },
      delete(r) {
        const i = /* @__PURE__ */ $(this), { has: l, get: o } = Bt(i);
        let c = l.call(i, r);
        c || (r = /* @__PURE__ */ $(r), c = l.call(i, r)), o && o.call(i, r);
        const h = i.delete(r);
        return c && Ve(i, "delete", r, void 0), h;
      },
      clear() {
        const r = /* @__PURE__ */ $(this), i = r.size !== 0, l = r.clear();
        return i && Ve(
          r,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    s[r] = Ri(r, e, t);
  }), s;
}
function Ys(e, t) {
  const s = Ii(e, t);
  return (n, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_isShallow" ? t : r === "__v_raw" ? n : Reflect.get(
    L(s, r) && r in n ? s : n,
    r,
    i
  );
}
const Fi = {
  get: /* @__PURE__ */ Ys(!1, !1)
}, Di = {
  get: /* @__PURE__ */ Ys(!1, !0)
}, ji = {
  get: /* @__PURE__ */ Ys(!0, !1)
};
const gr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap();
function Ni(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function ks(e) {
  return /* @__PURE__ */ Se(e) ? e : Xs(
    e,
    !1,
    Oi,
    Fi,
    gr
  );
}
// @__NO_SIDE_EFFECTS__
function Li(e) {
  return Xs(
    e,
    !1,
    Pi,
    Di,
    mr
  );
}
// @__NO_SIDE_EFFECTS__
function Rs(e) {
  return Xs(
    e,
    !0,
    Mi,
    ji,
    _r
  );
}
function Xs(e, t, s, n, r) {
  if (!B(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = r.get(e);
  if (i)
    return i;
  const l = Ni(li(e));
  if (l === 0)
    return e;
  const o = new Proxy(
    e,
    l === 2 ? n : s
  );
  return r.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return /* @__PURE__ */ Se(e) ? /* @__PURE__ */ Ue(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Se(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function he(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function $(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ $(t) : e;
}
function $i(e) {
  return !L(e, "__v_skip") && Object.isExtensible(e) && Xn(e, "__v_skip", !0), e;
}
const de = (e) => B(e) ? /* @__PURE__ */ ks(e) : e, Ye = (e) => B(e) ? /* @__PURE__ */ Rs(e) : e;
// @__NO_SIDE_EFFECTS__
function re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Ko(e) {
  return br(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Bo(e) {
  return br(e, !0);
}
function br(e, t) {
  return /* @__PURE__ */ re(e) ? e : new Ki(e, t);
}
class Ki {
  constructor(t, s) {
    this.dep = new zs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : /* @__PURE__ */ $(t), this._value = s ? t : de(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ he(t) || /* @__PURE__ */ Se(t);
    t = n ? t : /* @__PURE__ */ $(t), Re(t, s) && (this._rawValue = t, this._value = n ? t : de(t), this.dep.trigger());
  }
}
function yr(e) {
  return /* @__PURE__ */ re(e) ? e.value : e;
}
function Vo(e) {
  return I(e) ? e() : yr(e);
}
const Bi = {
  get: (e, t, s) => t === "__v_raw" ? e : yr(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return /* @__PURE__ */ re(r) && !/* @__PURE__ */ re(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function xr(e) {
  return /* @__PURE__ */ Ue(e) ? e : new Proxy(e, Bi);
}
class Vi {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new zs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Pt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    J !== this)
      return ir(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return fr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Ui(e, t, s = !1) {
  let n, r;
  return I(e) ? n = e : (n = e.get, r = e.set), new Vi(n, r, s);
}
const Ut = {}, kt = /* @__PURE__ */ new WeakMap();
let st;
function Wi(e, t = !1, s = st) {
  if (s) {
    let n = kt.get(s);
    n || kt.set(s, n = []), n.push(e);
  }
}
function qi(e, t, s = z) {
  const { immediate: n, deep: r, once: i, scheduler: l, augmentJob: o, call: c, onStop: h } = s, a = (j) => r ? j : /* @__PURE__ */ he(j) || r === !1 || r === 0 ? Be(j, 1) : Be(j);
  let d, y, O, T, C = !1, D = !1;
  if (/* @__PURE__ */ re(e) ? (y = () => e.value, C = /* @__PURE__ */ he(e)) : /* @__PURE__ */ Ue(e) ? (y = () => a(e), C = !0) : M(e) ? (D = !0, C = e.some((j) => /* @__PURE__ */ Ue(j) || /* @__PURE__ */ he(j)), y = () => e.map((j) => {
    if (/* @__PURE__ */ re(j))
      return j.value;
    if (/* @__PURE__ */ Ue(j))
      return a(j);
    if (I(j))
      return c ? c(j, 2) : j();
  })) : I(e) ? t ? y = c ? () => c(e, 2) : e : y = () => {
    if (O) {
      je();
      try {
        O();
      } finally {
        He();
      }
    }
    const j = st;
    st = d;
    try {
      return c ? c(e, 3, [T]) : e(T);
    } finally {
      st = j;
    }
  } : y = Fe, t && r) {
    const j = y, F = r === !0 ? 1 / 0 : r;
    y = () => Be(j(), D ? F + 1 : F);
  }
  const H = sr(), R = () => {
    d.stop(), H && H.active && Bs(H.effects, d);
  };
  let V = !1;
  if (i && t) {
    const j = t;
    t = (...F) => {
      V = !0;
      try {
        return j(...F);
      } finally {
        R();
      }
    };
  }
  let K = D ? new Array(e.length).fill(Ut) : Ut;
  const te = (j) => {
    if (!(V || !(d.flags & 1) || !d.dirty && !j))
      if (t) {
        const F = d.run();
        if (j || r || C || (D ? F.some((q, Y) => Re(q, K[Y])) : Re(F, K))) {
          const q = st;
          je();
          try {
            O && O(), st = d;
            const Y = [
              F,
              // pass undefined as the old value when it's changed for the first time
              K === Ut ? void 0 : D && K[0] === Ut ? [] : K,
              T
            ];
            K = F, c ? c(t, 3, Y) : (
              // @ts-expect-error
              t(...Y)
            );
          } finally {
            st = q, He();
          }
        }
      } else
        d.run();
  };
  return o && o(te), d = new nr(y), d.scheduler = l ? () => l(te, !1) : te, T = (j) => Wi(j, !1, d), O = d.onStop = () => {
    const j = kt.get(d);
    if (j) {
      if (c)
        c(j, 4);
      else
        for (const F of j) F();
      kt.delete(d);
    }
  }, h && (d.onStop = () => {
    O(), h();
  }), t ? n ? te(!0) : K = d.run() : l ? l(te.bind(null, !0), !0) : d.run(), R.pause = d.pause.bind(d), R.resume = d.resume.bind(d), R.stop = R, R;
}
function Be(e, t = 1 / 0, s) {
  if (t <= 0 || !B(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ re(e))
    Be(e.value, t, s);
  else if (M(e))
    if (/* @__PURE__ */ Ue(e) && !/* @__PURE__ */ Se(e) && !/* @__PURE__ */ he(e)) {
      const n = /* @__PURE__ */ $(e);
      ne(n, "iterate", ht);
      for (let r = 0; r < n.length; r++) {
        const i = n[r];
        Be(/* @__PURE__ */ re(i) ? i : de(i), t, s);
      }
    } else
      for (let n = 0; n < e.length; n++)
        Be(e[n], t, s);
  else if (Yt(e) || ze(e))
    e.forEach((n) => {
      Be(n, t, s);
    });
  else if (Yn(e)) {
    for (const r in e)
      Be(e[r], t, s);
    const n = /* @__PURE__ */ $(e);
    for (const r of Object.getOwnPropertySymbols(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && Be(e[r], t, s);
  }
  return e;
}
function Nt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    us(r, t, s);
  }
}
function we(e, t, s, n) {
  if (I(e)) {
    const r = Nt(e, t, s, n);
    return r && Jn(r) && r.catch((i) => {
      us(i, t, s, void 0, !0);
    }), r;
  }
  if (M(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(we(e[i], t, s, n));
    return r;
  }
}
function us(e, t, s, n = !0, r = !1) {
  const i = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: o } = t && t.appContext.config || z;
  if (t) {
    let c = t.parent;
    const h = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; c; ) {
      const d = c.ec;
      if (d && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!r || c.scope.active)) {
        for (let y = 0; y < d.length; y++)
          if (d[y](e, h, a) === !1)
            return;
      }
      c = c.parent;
    }
    if (l) {
      je(), Nt(l, null, 10, [
        e,
        h,
        a
      ]), He();
      return;
    }
  }
  Gi(e, s, i, n, o);
}
function Gi(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const fe = [];
let be = -1;
const Oe = [];
let Je = null, ut = 0;
const vr = /* @__PURE__ */ Promise.resolve();
let Xt = null;
function Ji(e) {
  const t = Xt || vr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function zi(e) {
  let t = be + 1, s = fe.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = fe[n], i = Rt(r);
    i < e || i === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Qs(e) {
  if (!(e.flags & 1)) {
    const t = Rt(e), s = fe[fe.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Rt(s) ? fe.push(e) : fe.splice(zi(t), 0, e), e.flags |= 1, Sr();
  }
}
function Sr() {
  Xt || (Xt = vr.then(Cr));
}
function Yi(e) {
  if (!M(e))
    Je && e.id === -1 ? Je.splice(ut + 1, 0, e) : e.flags & 1 || (Oe.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Oe.push(e[t]);
  Sr();
}
function wr(e, t, s, n = be + 1) {
  for (; n < fe.length; n++) {
    const r = fe[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid || t !== void 0 && !(r.id >= t))
        continue;
      fe.splice(n, 1), n = e ? n - 1 : be, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function Tr(e, t, s = 0) {
  if (Oe.length) {
    let n = Oe, r = 0;
    if (t) {
      n = [];
      for (let l = 0; l < Oe.length; l++) {
        const o = Oe[l];
        (o.i !== void 0 ? !o.i || o.i.uid < s : t.has(o)) ? Oe[r++] = o : n.push(o);
      }
    }
    const i = [...new Set(n)].sort((l, o) => Rt(l) - Rt(o));
    if (Oe.length = r, Je) {
      for (let l = 0; l < i.length; l++)
        Je.push(i[l]);
      return;
    }
    for (Je = i, ut = 0; ut < Je.length; ut++) {
      const l = Je[ut];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Je = null, ut = 0;
  }
}
let xs = !1;
function ki(e, t) {
  if (xs) {
    e();
    return;
  }
  const s = t === void 0 ? void 0 : new Set(Oe);
  e(), xs = !0;
  try {
    wr(void 0, t), Tr(void 0, s, t);
  } finally {
    xs = !1;
  }
}
const Rt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Cr(e) {
  try {
    for (be = 0; be < fe.length; be++) {
      const t = fe[be];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Nt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; be < fe.length; be++) {
      const t = fe[be];
      t && (t.flags &= -2);
    }
    be = -1, fe.length = 0, Tr(), Xt = null, (fe.length || Oe.length) && Cr();
  }
}
let Ie = null, Ar = null;
function Zt(e) {
  const t = Ie;
  return Ie = e, Ar = e && e.type.__scopeId || null, t;
}
function Xi(e, t = Ie, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && ts(-1);
    const i = Zt(t), l = lt.length;
    let o;
    try {
      o = e(...r);
    } finally {
      for (let c = lt.length; c > l; c--) zr();
      Zt(i), n._d && ts(1);
    }
    return o;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function et(e, t, s, n) {
  let r = e;
  if (n === "beforeMount")
    e._mount = e;
  else if (n === "beforeUpdate") {
    const o = t && t._mount;
    o && (o._latest = e, e._mount = o);
  } else if (n === "mounted") {
    const o = e._latest;
    e._mount = e._latest = void 0, o && (r = o, o._mount = void 0);
  }
  const i = r.dirs, l = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    let c = i[o];
    l ? c.oldValue = l[o].value : n === "mounted" && c.oldValue !== void 0 && (c = ee({}, c, { oldValue: void 0 }));
    let h = c.dir[n];
    h && (je(), we(h, s, 8, [
      e.el,
      c,
      r,
      t
    ]), He());
  }
}
function Zi(e, t) {
  if (ce) {
    let s = ce.provides;
    const n = ce.parent && ce.parent.provides;
    n === s && (s = ce.provides = Object.create(n)), s[e] = t;
  }
}
function Gt(e, t, s = !1) {
  const n = Qr();
  if (n || at) {
    let r = at ? at._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return s && I(t) ? t.call(n && n.proxy) : t;
  }
}
const Qi = /* @__PURE__ */ Symbol.for("v-scx"), el = () => Gt(Qi);
function Uo(e, t) {
  return en(e, null, t);
}
function vs(e, t, s) {
  return en(e, t, s);
}
function en(e, t, s = z) {
  const { immediate: n, deep: r, flush: i, once: l } = s, o = ee({}, s), c = t && n || !t && i !== "post";
  let h;
  if (Ht) {
    if (i === "sync") {
      const T = el();
      h = T.__watcherHandles || (T.__watcherHandles = []);
    } else if (!c) {
      const T = () => {
      };
      return T.stop = Fe, T.resume = Fe, T.pause = Fe, T;
    }
  }
  let a = ce, d;
  if (a && sr() !== a.scope)
    if (a.scope.active) {
      const T = a.scope.run(() => new tr());
      T.run(
        () => xi(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              a = null, d && (d.i = null);
            })
          )
        )
      ), o.onStop = () => T.stop();
    } else
      a = null;
  o.call = (T, C, D) => we(T, a, C, D);
  let y = !1;
  i === "post" ? o.scheduler = (T) => {
    T.i = a, ie(T, a && a.suspense);
  } : i !== "sync" && (y = !0, o.scheduler = (T, C) => {
    C ? T() : Qs(T);
  }), o.augmentJob = (T) => {
    d = T, t && (T.flags |= 4), y && (T.flags |= 2, a && (T.id = a.uid, T.i = a));
  };
  const O = qi(e, t, o);
  return Ht && (h ? h.push(O) : c && O()), O;
}
function tl(e, t, s) {
  const n = this.proxy, r = X(e) ? e.includes(".") ? Er(n, e) : () => n[e] : e.bind(n, n);
  let i;
  I(t) ? i = t : (i = t.handler, s = t);
  const l = Lt(this), o = en(r, i.bind(n), s);
  return l(), o;
}
function Er(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let r = 0; r < s.length && n; r++)
      n = n[s[r]];
    return n;
  };
}
const Ge = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ Symbol("_vte"), as = (e) => e.__isTeleport, nt = (e) => e && (e.disabled || e.disabled === ""), sl = (e) => e && (e.defer || e.defer === ""), Sn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, wn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Is = (e, t) => {
  const s = e && e.to;
  return X(s) ? t ? t(s) : null : s;
}, nl = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, s, n, r, i, l, o, c, h) {
    const {
      mc: a,
      pc: d,
      pbc: y,
      o: { insert: O, querySelector: T, createText: C, createComment: D, parentNode: H }
    } = h, R = nt(t.props);
    let { dynamicChildren: V } = t;
    const K = (F, q, Y) => {
      F.shapeFlag & 16 && a(
        F.children,
        q,
        Y,
        r,
        i,
        l,
        o,
        c
      );
    }, te = (F = t) => {
      const q = nt(F.props), Y = F.target = Is(F.props, T), pe = Fs(Y, F, C, O);
      Y && (l !== "svg" && Sn(Y) ? l = "svg" : l !== "mathml" && wn(Y) && (l = "mathml"), r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = /* @__PURE__ */ new Set())).add(Y), q || (K(F, Y, pe), yt(F, !1)));
    }, j = (F) => {
      const q = () => {
        if (Ge.get(F) === q) {
          if (Ge.delete(F), nt(F.props)) {
            const Y = H(F.el) || s;
            K(F, Y, F.anchor), yt(F, !0);
          }
          te(F);
        }
      };
      Ge.set(F, q), ie(q, i);
    };
    if (e == null) {
      const F = t.el = C(""), q = t.anchor = C("");
      if (O(F, s, n), O(q, s, n), sl(t.props) || i && i.pendingBranch) {
        j(t);
        return;
      }
      R && (K(t, s, q), yt(t, !0)), te();
    } else {
      t.el = e.el;
      const F = t.anchor = e.anchor, q = Ge.get(e);
      if (q) {
        q.flags |= 8, Ge.delete(e), j(t);
        return;
      }
      t.targetStart = e.targetStart;
      const Y = t.target = e.target, pe = t.targetAnchor = e.targetAnchor, Te = nt(e.props), ke = Te ? s : Y, ft = Te ? F : pe;
      if (l === "svg" || Sn(Y) ? l = "svg" : (l === "mathml" || wn(Y)) && (l = "mathml"), V ? (y(
        e.dynamicChildren,
        V,
        ke,
        r,
        i,
        l,
        o
      ), rn(e, t, !0)) : c || d(
        e,
        t,
        ke,
        ft,
        r,
        i,
        l,
        o,
        !1
      ), R)
        Te ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Wt(
          t,
          s,
          F,
          h,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const Xe = Is(t.props, T);
        Xe && (t.target = Xe, Wt(
          t,
          Xe,
          null,
          h,
          0
        ));
      } else Te && Wt(
        t,
        Y,
        pe,
        h,
        1
      );
      yt(t, R);
    }
  },
  remove(e, t, s, { um: n, o: { remove: r } }, i) {
    const {
      shapeFlag: l,
      children: o,
      anchor: c,
      targetStart: h,
      targetAnchor: a,
      target: d,
      props: y
    } = e, O = nt(y), T = i || !O, C = Ge.get(e);
    if (C && (C.flags |= 8, Ge.delete(e)), d && (r(h), r(a)), i && r(c), !C && (O || d) && l & 16)
      for (let D = 0; D < o.length; D++) {
        const H = o[D];
        n(
          H,
          t,
          s,
          T,
          !!H.dynamicChildren
        );
      }
  },
  move: Wt,
  hydrate: rl
};
function Wt(e, t, s, { o: { insert: n }, m: r }, i = 2) {
  i === 0 && (e.targetStart && n(e.targetStart, t, s), n(e.targetAnchor, t, s), s = e.targetAnchor);
  const { el: l, anchor: o, shapeFlag: c, children: h, props: a } = e, d = i === 2;
  if (d && n(l, t, s), !Ge.has(e) && (!d || nt(a)) && c & 16)
    for (let y = 0; y < h.length; y++)
      r(
        h[y],
        t,
        s,
        2
      );
  d && n(o, t, s);
}
function rl(e, t, s, n, r, i, {
  o: { nextSibling: l, parentNode: o, querySelector: c, insert: h, createText: a }
}, d) {
  function y(D, H) {
    let R = H;
    for (; R; ) {
      if (R && R.nodeType === 8) {
        if (R.data === "teleport start anchor")
          t.targetStart = R;
        else if (R.data === "teleport anchor") {
          t.targetAnchor = R, D._lpa = t.targetAnchor && l(t.targetAnchor);
          break;
        }
      }
      R = l(R);
    }
  }
  function O(D, H) {
    H.anchor = d(
      l(D),
      H,
      o(D),
      s,
      n,
      r,
      i
    );
  }
  const T = t.target = Is(
    t.props,
    c
  ), C = nt(t.props);
  if (T) {
    const D = T._lpa || T.firstChild;
    if (t.shapeFlag & 16)
      if (C)
        y(T, D), O(e, t), t.targetAnchor || Fs(
          T,
          t,
          a,
          h,
          // if target is the same as the main view, insert anchors before current node
          // to avoid hydrating mismatch
          o(e) === T ? e : null
        );
      else {
        t.anchor = l(e), y(T, D);
        const H = !!t.targetAnchor;
        H || Fs(T, t, a, h), d(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          H ? D && l(D) : null,
          t,
          T,
          s,
          n,
          r,
          i,
          t.targetAnchor
        );
      }
    yt(t, C);
  } else C && t.shapeFlag & 16 && (O(e, t), t.targetStart = e, t.targetAnchor = l(e));
  return t.anchor && l(t.anchor);
}
const Wo = nl;
function yt(e, t) {
  const s = e.ctx;
  s && s.ut && (t ? s.ut(e.el, e.anchor) : s.ut(e.targetStart, e.targetAnchor));
}
function Fs(e, t, s, n, r = null) {
  const i = t.targetStart = s(""), l = t.targetAnchor = s("");
  return i[Or] = l, e && (n(i, e, r), n(l, e, r)), l;
}
const Ss = /* @__PURE__ */ Symbol("_leaveCb");
function il(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== We) {
        t = s;
        break;
      }
  }
  return t;
}
function Mr(e) {
  if (!tn(e))
    return as(e.type) && e.children ? il(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16)
      return s[0];
    if (t & 32 && I(s.default))
      return s.default();
  }
}
function Ct(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    Ct(
      as(s.type) && Mr(s) || s,
      t
    );
  } else if (e.shapeFlag & 128) {
    const s = e.suspense;
    if (s) {
      const n = s.isHydrating ? s.pendingBranch : s.activeBranch;
      n && Ct(n, t.clone(n));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ye && M(e.children)) {
    const s = Hr(e.children, !1);
    s && Ct(s, t);
  }
}
function Ds(e) {
  if (e.component)
    return Ds(e.component.subTree);
  if (e.type === ye) {
    const t = M(e.children) && Hr(e.children, !1);
    return t ? Ds(t) : void 0;
  }
  if (e.type !== We)
    return e;
}
// @__NO_SIDE_EFFECTS__
function qo(e, t) {
  return I(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ee({ name: e.name }, t, { setup: e })
  ) : e;
}
function Go() {
  const e = Qr();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Pr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Tn(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const Qt = /* @__PURE__ */ new WeakMap();
function At(e, t, s, n, r = !1) {
  if (M(e)) {
    e.forEach(
      (C, D) => At(
        C,
        t && (M(t) ? t[D] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (Et(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && At(e, t, s, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? ln(n.component) : n.el, l = r ? null : i, { i: o, r: c } = e, h = t && t.r, a = o.refs === z ? o.refs = {} : o.refs, d = o.setupState, y = /* @__PURE__ */ $(d), O = d === z ? Gn : (C) => Tn(a, C) ? !1 : L(y, C), T = (C, D) => !(D && Tn(a, D));
  if (h != null && h !== c) {
    if (Cn(t), X(h))
      a[h] = null, O(h) && (d[h] = null);
    else if (/* @__PURE__ */ re(h)) {
      const C = t;
      T(h, C.k) && (h.value = null), C.k && (a[C.k] = null);
    }
  }
  if (I(c))
    Nt(c, o, 12, [l, a]);
  else {
    const C = X(c), D = /* @__PURE__ */ re(c);
    if (C || D) {
      const H = () => {
        if (e.f) {
          const R = C ? O(c) ? d[c] : a[c] : T() || !e.k ? c.value : a[e.k];
          if (r)
            M(R) && Bs(R, i);
          else if (M(R))
            R.includes(i) || R.push(i);
          else if (C)
            a[c] = [i], O(c) && (d[c] = a[c]);
          else {
            const V = [i];
            T(c, e.k) && (c.value = V), e.k && (a[e.k] = V);
          }
        } else C ? (a[c] = l, O(c) && (d[c] = l)) : D && (T(c, e.k) && (c.value = l), e.k && (a[e.k] = l));
      };
      if (l) {
        const R = () => {
          H(), Qt.delete(e);
        };
        R.id = -1, Qt.set(e, R), ie(R, s);
      } else
        Cn(e), H();
    }
  }
}
function Cn(e) {
  const t = Qt.get(e);
  t && (t.flags |= 8, Qt.delete(e));
}
os().requestIdleCallback;
os().cancelIdleCallback;
const Et = (e) => !!e.type.__asyncLoader, tn = (e) => e.type.__isKeepAlive;
function ll(e, t) {
  Rr(e, "a", t);
}
function ol(e, t) {
  Rr(e, "da", t);
}
function Rr(e, t, s = ce) {
  const n = e.__wdc || (e.__wdc = () => {
    let r = s;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (It(t, n, s), s) {
    let r = s.parent;
    for (; r && r.parent; )
      tn(r.parent.vnode) && fl(n, t, s, r), r = r.parent;
  }
}
function fl(e, t, s, n) {
  const r = It(
    t,
    e,
    n,
    !0
    /* prepend */
  ), i = It(
    "um",
    () => Bs(n[t], r),
    s
  );
  i.flags = 16;
}
function It(e, t, s = ce, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []), i = t.__weh || (t.__weh = (...l) => {
      je();
      const o = Lt(s), c = we(t, s, e, l);
      return o(), He(), c;
    });
    return n ? r.unshift(i) : r.push(i), i;
  }
}
const qe = (e) => (t, s = ce) => {
  (!Ht || e === "sp") && It(e, (...n) => t(...n), s);
}, cl = qe("bm"), ul = qe("m"), al = qe(
  "bu"
), hl = qe("u"), dl = qe(
  "bum"
), pl = qe("um"), gl = qe(
  "sp"
), ml = qe("rtg"), _l = qe("rtc");
function bl(e, t = ce) {
  It("ec", e, t);
}
const yl = /* @__PURE__ */ Symbol.for("v-ndc");
function Jo(e, t, s, n) {
  let r;
  const i = s, l = M(e);
  if (l || X(e)) {
    const o = l && /* @__PURE__ */ Ue(e);
    let c = !1, h = !1;
    o && (c = !/* @__PURE__ */ he(e), h = /* @__PURE__ */ Se(e), e = cs(e)), r = new Array(e.length);
    for (let a = 0, d = e.length; a < d; a++)
      r[a] = t(
        c ? h ? Ye(de(e[a])) : de(e[a]) : e[a],
        a,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      r = [];
    else {
      r = new Array(e);
      for (let o = 0; o < e; o++)
        r[o] = t(o + 1, o, void 0, i);
    }
  else if (B(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (o, c) => t(o, c, void 0, i)
      );
    else {
      const o = Object.keys(e);
      r = new Array(o.length);
      for (let c = 0, h = o.length; c < h; c++) {
        const a = o[c];
        r[c] = t(e[a], a, c, i);
      }
    }
  else
    r = [];
  return r;
}
const js = (e) => e ? ei(e) ? ln(e) : js(e.parent) : null, Ot = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ee(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => js(e.parent),
    $root: (e) => js(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Fr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Qs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ji.bind(e.proxy)),
    $watch: (e) => tl.bind(e)
  })
), ws = (e, t) => e !== z && !e.__isScriptSetup && L(e, t), xl = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: i, accessCache: l, type: o, appContext: c } = e;
    if (t[0] !== "$") {
      const y = l[t];
      if (y !== void 0)
        switch (y) {
          case 1:
            return n[t];
          case 2:
            return r[t];
          case 4:
            return s[t];
          case 3:
            return i[t];
        }
      else {
        if (ws(n, t))
          return l[t] = 1, n[t];
        if (r !== z && L(r, t))
          return l[t] = 2, r[t];
        if (L(i, t))
          return l[t] = 3, i[t];
        if (s !== z && L(s, t))
          return l[t] = 4, s[t];
        Hs && (l[t] = 0);
      }
    }
    const h = Ot[t];
    let a, d;
    if (h)
      return t === "$attrs" && ne(e.attrs, "get", ""), h(e);
    if (
      // css module (injected by vue-loader)
      (a = o.__cssModules) && (a = a[t])
    )
      return a;
    if (s !== z && L(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      d = c.config.globalProperties, L(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: i } = e;
    return ws(r, t) ? (r[t] = s, !0) : n !== z && L(n, t) ? (n[t] = s, !0) : L(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, props: i, type: l }
  }, o) {
    let c;
    return !!(s[o] || e !== z && o[0] !== "$" && L(e, o) || ws(t, o) || L(i, o) || L(n, o) || L(Ot, o) || L(r.config.globalProperties, o) || (c = l.__cssModules) && c[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : L(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function An(e) {
  return M(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Hs = !0;
function vl(e) {
  const t = Fr(e), s = e.proxy, n = e.ctx;
  Hs = !1, t.beforeCreate && En(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: i,
    methods: l,
    watch: o,
    provide: c,
    inject: h,
    // lifecycle
    created: a,
    beforeMount: d,
    mounted: y,
    beforeUpdate: O,
    updated: T,
    activated: C,
    deactivated: D,
    beforeDestroy: H,
    beforeUnmount: R,
    destroyed: V,
    unmounted: K,
    render: te,
    renderTracked: j,
    renderTriggered: F,
    errorCaptured: q,
    serverPrefetch: Y,
    // public API
    expose: pe,
    inheritAttrs: Te,
    // assets
    components: ke,
    directives: ft,
    filters: Xe
  } = t;
  if (h && Sl(h, n, null), l)
    for (const k in l) {
      const G = l[k];
      I(G) && (n[k] = G.bind(s));
    }
  if (r) {
    const k = r.call(s, s);
    B(k) && (e.data = /* @__PURE__ */ ks(k));
  }
  if (Hs = !0, i)
    for (const k in i) {
      const G = i[k], Ze = I(G) ? G.bind(s, s) : I(G.get) ? G.get.bind(s, s) : Fe, $t = !I(G) && I(G.set) ? G.set.bind(s) : Fe, Qe = io({
        get: Ze,
        set: $t
      });
      Object.defineProperty(n, k, {
        enumerable: !0,
        configurable: !0,
        get: () => Qe.value,
        set: (me) => Qe.value = me
      });
    }
  if (o)
    for (const k in o)
      Ir(o[k], n, s, k);
  if (c) {
    const k = I(c) ? c.call(s) : c;
    Reflect.ownKeys(k).forEach((G) => {
      Zi(G, k[G]);
    });
  }
  a && En(a, e, "c");
  function le(k, G) {
    M(G) ? G.forEach((Ze) => k(Ze.bind(s))) : G && k(G.bind(s));
  }
  if (le(cl, d), le(ul, y), le(al, O), le(hl, T), le(ll, C), le(ol, D), le(bl, q), le(_l, j), le(ml, F), le(dl, R), le(pl, K), le(gl, Y), M(pe))
    if (pe.length) {
      const k = e.exposed || (e.exposed = {});
      pe.forEach((G) => {
        Object.defineProperty(k, G, {
          get: () => s[G],
          set: (Ze) => s[G] = Ze,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  te && e.render === Fe && (e.render = te), Te != null && (e.inheritAttrs = Te), ke && (e.components = ke), ft && (e.directives = ft), Y && Pr(e);
}
function Sl(e, t, s = Fe) {
  M(e) && (e = Ns(e));
  for (const n in e) {
    const r = e[n];
    let i;
    B(r) ? "default" in r ? i = Gt(
      r.from || n,
      r.default,
      !0
    ) : i = Gt(r.from || n) : i = Gt(r), /* @__PURE__ */ re(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (l) => i.value = l
    }) : t[n] = i;
  }
}
function En(e, t, s) {
  we(
    M(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Ir(e, t, s, n) {
  let r = n.includes(".") ? Er(s, n) : () => s[n];
  if (X(e)) {
    const i = t[e];
    I(i) && vs(r, i);
  } else if (I(e))
    vs(r, e.bind(s));
  else if (B(e))
    if (M(e))
      e.forEach((i) => Ir(i, t, s, n));
    else {
      const i = I(e.handler) ? e.handler.bind(s) : t[e.handler];
      I(i) && vs(r, i, e);
    }
}
function Fr(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = i.get(t);
  let c;
  return o ? c = o : !r.length && !s && !n ? c = t : (c = {}, r.length && r.forEach(
    (h) => es(c, h, l, !0)
  ), es(c, t, l)), B(t) && i.set(t, c), c;
}
function es(e, t, s, n = !1) {
  const { mixins: r, extends: i } = t;
  i && es(e, i, s, !0), r && r.forEach(
    (l) => es(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = wl[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const wl = {
  data: On,
  props: Mn,
  emits: Mn,
  // objects
  methods: xt,
  computed: xt,
  // lifecycle
  beforeCreate: oe,
  created: oe,
  beforeMount: oe,
  mounted: oe,
  beforeUpdate: oe,
  updated: oe,
  beforeDestroy: oe,
  beforeUnmount: oe,
  destroyed: oe,
  unmounted: oe,
  activated: oe,
  deactivated: oe,
  errorCaptured: oe,
  serverPrefetch: oe,
  // assets
  components: xt,
  directives: xt,
  // watch
  watch: Cl,
  // provide / inject
  provide: On,
  inject: Tl
};
function On(e, t) {
  return t ? e ? function() {
    return ee(
      I(e) ? e.call(this, this) : e,
      I(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Tl(e, t) {
  return xt(Ns(e), Ns(t));
}
function Ns(e) {
  if (M(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function oe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function xt(e, t) {
  return e ? ee(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Mn(e, t) {
  return e ? M(e) && M(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ee(
    /* @__PURE__ */ Object.create(null),
    An(e),
    An(t ?? {})
  ) : t;
}
function Cl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = ee(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = oe(e[n], t[n]);
  return s;
}
function Dr() {
  return {
    app: null,
    config: {
      isNativeTag: Gn,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Al = 0;
function El(e, t) {
  return function(n, r = null) {
    I(n) || (n = ee({}, n)), r != null && !B(r) && (r = null);
    const i = Dr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
    const h = i.app = {
      _uid: Al++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: lo,
      get config() {
        return i.config;
      },
      set config(a) {
      },
      use(a, ...d) {
        return l.has(a) || (a && I(a.install) ? (l.add(a), a.install(h, ...d)) : I(a) && (l.add(a), a(h, ...d))), h;
      },
      mixin(a) {
        return i.mixins.includes(a) || i.mixins.push(a), h;
      },
      component(a, d) {
        return d ? (i.components[a] = d, h) : i.components[a];
      },
      directive(a, d) {
        return d ? (i.directives[a] = d, h) : i.directives[a];
      },
      mount(a, d, y) {
        if (!c) {
          const O = h._ceVNode || ge(n, r);
          return O.appContext = i, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(O, a, y), c = !0, h._container = a, a.__vue_app__ = h, ln(O.component);
        }
      },
      onUnmount(a) {
        o.push(a);
      },
      unmount() {
        c && (we(
          o,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(a, d) {
        return i.provides[a] = d, h;
      },
      runWithContext(a) {
        const d = at;
        at = h;
        try {
          return a();
        } finally {
          at = d;
        }
      }
    };
    return h;
  };
}
let at = null;
const Ol = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xe(t)}Modifiers`] || e[`${ot(t)}Modifiers`];
function Ml(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || z;
  let r = s;
  const i = t.startsWith("update:"), l = i && Ol(n, t.slice(7));
  l && (l.trim && (r = s.map((a) => X(a) ? a.trim() : a)), l.number && (r = r.map(ui)));
  let o, c = n[o = ps(t)] || // also try camelCase event handler (#2249)
  n[o = ps(xe(t))];
  !c && i && (c = n[o = ps(ot(t))]), c && we(
    c,
    e,
    6,
    r
  );
  const h = n[o + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, we(
      h,
      e,
      6,
      r
    );
  }
}
const Pl = /* @__PURE__ */ new WeakMap();
function jr(e, t, s = !1) {
  const n = s ? Pl : t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let l = {}, o = !1;
  if (!I(e)) {
    const c = (h) => {
      const a = jr(h, t, !0);
      a && (o = !0, ee(l, a));
    };
    !s && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !o ? (B(e) && n.set(e, null), null) : (M(i) ? i.forEach((c) => l[c] = null) : ee(l, i), B(e) && n.set(e, l), l);
}
function hs(e, t) {
  return !e || !rs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), L(e, t[0].toLowerCase() + t.slice(1)) || L(e, ot(t)) || L(e, t));
}
function Pn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [i],
    slots: l,
    attrs: o,
    emit: c,
    render: h,
    renderCache: a,
    props: d,
    data: y,
    setupState: O,
    ctx: T,
    inheritAttrs: C
  } = e, D = Zt(e);
  let H, R;
  try {
    if (s.shapeFlag & 4) {
      const K = r || n, te = K;
      H = Me(
        h.call(
          te,
          K,
          a,
          d,
          O,
          y,
          T
        )
      ), R = o;
    } else {
      const K = t;
      H = Me(
        K.length > 1 ? K(
          d,
          { attrs: o, slots: l, emit: c }
        ) : K(
          d,
          null
        )
      ), R = t.props ? o : Rl(o);
    }
  } catch (K) {
    lt.length = 0, us(K, e, 1), H = ge(We);
  }
  let V = H;
  if (R && C !== !1) {
    const K = Object.keys(R), { shapeFlag: te } = V;
    K.length && te & 7 && (i && K.some(is) && (R = Il(
      R,
      i
    )), V = dt(V, R, !1, !0));
  }
  if (s.dirs && (V = dt(V, null, !1, !0), V.dirs = V.dirs ? V.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const K = as(V.type) && Mr(V) || V;
    Ct(K, s.transition);
  }
  return H = V, Zt(D), H;
}
function Hr(e, t = !0) {
  let s;
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (Dt(r)) {
      if (r.type !== We || r.children === "v-if") {
        if (s)
          return;
        s = r;
      }
    } else
      return;
  }
  return s;
}
const Rl = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || rs(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Il = (e, t) => {
  const s = {};
  for (const n in e)
    (!is(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function Fl(e, t, s) {
  const { props: n, children: r, component: i } = e, { props: l, children: o, patchFlag: c } = t, h = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? Rn(n, l, h) : !!l;
    if (c & 8) {
      const a = t.dynamicProps;
      for (let d = 0; d < a.length; d++) {
        const y = a[d];
        if (Nr(l, n, y) && !hs(h, y))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? Rn(n, l, h) : !0 : !!l;
  return !1;
}
function Rn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (!L(e, i) || Nr(t, e, i) && !hs(s, i))
      return !0;
  }
  return !1;
}
function Nr(e, t, s) {
  const n = e[s], r = t[s];
  return s === "style" && B(n) && B(r) ? !fs(n, r) : n !== r;
}
function Dl({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = n, e = r), r === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const Lr = {}, $r = () => Object.create(Lr), Kr = (e) => Object.getPrototypeOf(e) === Lr;
function jl(e, t, s, n = !1) {
  const r = {}, i = $r();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Br(e, t, r, i);
  for (const l in e.propsOptions[0])
    l in r || (r[l] = void 0);
  s ? e.props = n ? r : /* @__PURE__ */ Li(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function Hl(e, t, s, n) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: l }
  } = e, o = /* @__PURE__ */ $(r), [c] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const a = e.vnode.dynamicProps;
      for (let d = 0; d < a.length; d++) {
        let y = a[d];
        if (hs(e.emitsOptions, y))
          continue;
        const O = t[y];
        if (c)
          if (L(i, y))
            O !== i[y] && (i[y] = O, h = !0);
          else {
            const T = xe(y);
            r[T] = Ls(
              c,
              o,
              T,
              O,
              e,
              !1
            );
          }
        else
          O !== i[y] && (i[y] = O, h = !0);
      }
    }
  } else {
    Br(e, t, r, i) && (h = !0);
    let a;
    for (const d in o)
      (!t || // for camelCase
      !L(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = ot(d)) === d || !L(t, a))) && (c ? s && // for camelCase
      (s[d] !== void 0 || // for kebab-case
      s[a] !== void 0) && (r[d] = Ls(
        c,
        o,
        d,
        void 0,
        e,
        !0
      )) : delete r[d]);
    if (i !== o)
      for (const d in i)
        (!t || !L(t, d)) && (delete i[d], h = !0);
  }
  h && Ve(e.attrs, "set", "");
}
function Br(e, t, s, n) {
  const [r, i] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let c in t) {
      if (St(c))
        continue;
      const h = t[c];
      let a;
      r && L(r, a = xe(c)) ? !i || !i.includes(a) ? s[a] = h : (o || (o = {}))[a] = h : hs(e.emitsOptions, c) || (!(c in n) || h !== n[c]) && (n[c] = h, l = !0);
    }
  if (i) {
    const c = /* @__PURE__ */ $(s), h = o || z;
    for (let a = 0; a < i.length; a++) {
      const d = i[a];
      s[d] = Ls(
        r,
        c,
        d,
        h[d],
        e,
        !L(h, d)
      );
    }
  }
  return l;
}
function Ls(e, t, s, n, r, i) {
  const l = e[s];
  if (l != null) {
    const o = L(l, "default");
    if (o && n === void 0) {
      const c = l.default;
      if (l.type !== Function && !l.skipFactory && I(c)) {
        const { propsDefaults: h } = r;
        if (s in h)
          n = h[s];
        else {
          const a = Lt(r);
          n = h[s] = c.call(
            null,
            t
          ), a();
        }
      } else
        n = c;
      r.ce && r.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === ot(s)) && (n = !0));
  }
  return n;
}
const Nl = /* @__PURE__ */ new WeakMap();
function Vr(e, t, s = !1) {
  const n = s ? Nl : t.propsCache, r = n.get(e);
  if (r)
    return r;
  const i = e.props, l = {}, o = [];
  let c = !1;
  if (!I(e)) {
    const a = (d) => {
      c = !0;
      const [y, O] = Vr(d, t, !0);
      ee(l, y), O && o.push(...O);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!i && !c)
    return B(e) && n.set(e, rt), rt;
  if (M(i))
    for (let a = 0; a < i.length; a++) {
      const d = xe(i[a]);
      In(d) && (l[d] = z);
    }
  else if (i)
    for (const a in i) {
      const d = xe(a);
      if (In(d)) {
        const y = i[a], O = l[d] = M(y) || I(y) ? { type: y } : ee({}, y), T = O.type;
        let C = !1, D = !0;
        if (M(T))
          for (let H = 0; H < T.length; ++H) {
            const R = T[H], V = I(R) && R.name;
            if (V === "Boolean") {
              C = !0;
              break;
            } else V === "String" && (D = !1);
          }
        else
          C = I(T) && T.name === "Boolean";
        O[
          0
          /* shouldCast */
        ] = C, O[
          1
          /* shouldCastTrue */
        ] = D, (C || L(O, "default")) && o.push(d);
      }
    }
  const h = [l, o];
  return B(e) && n.set(e, h), h;
}
function In(e) {
  return e[0] !== "$" && !St(e);
}
const sn = (e) => e === "_" || e === "_ctx" || e === "$stable", nn = (e) => M(e) ? e.map(Me) : [Me(e)], Ll = (e, t, s) => {
  if (t._n)
    return t;
  const n = Xi((...r) => nn(t(...r)), s);
  return n._c = !1, n;
}, Ur = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (sn(r)) continue;
    const i = e[r];
    if (I(i))
      t[r] = Ll(r, i, n);
    else if (i != null) {
      const l = nn(i);
      t[r] = () => l;
    }
  }
}, Wr = (e, t) => {
  const s = nn(t);
  e.slots.default = () => s;
}, qr = (e, t, s) => {
  for (const n in t)
    (s || !sn(n)) && (e[n] = t[n]);
}, $l = (e, t, s) => {
  const n = e.slots = $r();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (qr(n, t, s), s && Xn(n, "_", r, !0)) : Ur(t, n);
  } else t && Wr(e, t);
}, Kl = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let i = !0, l = z;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? i = !1 : qr(r, t, s) : (i = !t.$stable, Ur(t, r)), l = t;
  } else t && (Wr(e, t), l = { default: 1 });
  if (i)
    for (const o in r)
      !sn(o) && l[o] == null && delete r[o];
}, ie = Gl;
function Bl(e) {
  return Vl(e);
}
function Vl(e, t) {
  const s = os();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: i,
    createElement: l,
    createText: o,
    createComment: c,
    setText: h,
    setElementText: a,
    parentNode: d,
    nextSibling: y,
    setScopeId: O = Fe,
    insertStaticContent: T
  } = e, C = (f, u, p, b = null, g = null, _ = null, S = void 0, v = null, x = !!u.dynamicChildren) => {
    if (f === u)
      return;
    f && !bt(f, u) && (b = Kt(f), me(f, g, _, !0), f = null), u.patchFlag === -2 && (x = !1, u.dynamicChildren = null), u.dynamicChildren && f && f.dynamicChildren && f.dynamicChildren.hasOnce && (u.dynamicChildren === rt && (u.dynamicChildren = []), u.dynamicChildren.hasOnce = !0);
    const { type: m, ref: A, shapeFlag: w } = u;
    switch (m) {
      case ds:
        D(f, u, p, b);
        break;
      case We:
        H(f, u, p, b);
        break;
      case Jt:
        f == null && R(u, p, b, S);
        break;
      case ye:
        ke(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          v,
          x
        );
        break;
      default:
        w & 1 ? te(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          v,
          x
        ) : w & 6 ? ft(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          v,
          x
        ) : (w & 64 || w & 128) && m.process(
          f,
          u,
          p,
          b,
          g,
          _,
          S,
          v,
          x,
          mt
        );
    }
    A != null && g ? At(A, f && f.ref, _, u || f, !u) : A == null && f && f.ref != null && At(f.ref, null, _, f, !0);
  }, D = (f, u, p, b) => {
    if (f == null)
      n(
        u.el = o(u.children),
        p,
        b
      );
    else {
      const g = u.el = f.el;
      u.children !== f.children && h(g, u.children);
    }
  }, H = (f, u, p, b) => {
    f == null ? n(
      u.el = c(u.children || ""),
      p,
      b
    ) : u.el = f.el;
  }, R = (f, u, p, b) => {
    [f.el, f.anchor] = T(
      f.children,
      u,
      p,
      b,
      f.el,
      f.anchor
    );
  }, V = ({ el: f, anchor: u }, p, b) => {
    let g;
    for (; f && f !== u; )
      g = y(f), n(f, p, b), f = g;
    n(u, p, b);
  }, K = ({ el: f, anchor: u }) => {
    let p;
    for (; f && f !== u; )
      p = y(f), r(f), f = p;
    r(u);
  }, te = (f, u, p, b, g, _, S, v, x) => {
    if (u.type === "svg" ? S = "svg" : u.type === "math" && (S = "mathml"), f == null)
      j(
        u,
        p,
        b,
        g,
        _,
        S,
        v,
        x
      );
    else {
      const m = f.el && f.el._isVueCE ? f.el : null;
      try {
        m && m._beginPatch(), Y(
          f,
          u,
          g,
          _,
          S,
          v,
          x
        );
      } finally {
        m && m._endPatch();
      }
    }
  }, j = (f, u, p, b, g, _, S, v) => {
    let x, m;
    const { props: A, shapeFlag: w, transition: E, dirs: P } = f;
    if (x = f.el = l(
      f.type,
      _,
      A && A.is,
      A
    ), w & 8 ? a(x, f.children) : w & 16 && q(
      f.children,
      x,
      null,
      b,
      g,
      Ts(f, _),
      S,
      v
    ), P && et(f, null, b, "created"), F(x, f, f.scopeId, S, b), A) {
      for (const W in A)
        W !== "value" && !St(W) && i(x, W, null, A[W], _, b);
      "value" in A && i(x, "value", null, A.value, _), (m = A.onVnodeBeforeMount) && Ee(m, b, f);
    }
    P && et(f, null, b, "beforeMount");
    const N = Ul(g, E);
    N ? E.beforeEnter(x) : E && !E.persisted && (x[ql] = !0), n(x, u, p), ((m = A && A.onVnodeMounted) || N || P) && ie(() => {
      m && Ee(m, b, f), N && E.enter(x), P && et(f, null, b, "mounted");
    }, g);
  }, F = (f, u, p, b, g) => {
    if (p && O(f, p), b)
      for (let _ = 0; _ < b.length; _++)
        O(f, b[_]);
    if (g) {
      let _ = g.subTree;
      if (u === _ || Jr(_.type) && (_.ssContent === u || _.ssFallback === u)) {
        const S = g.vnode;
        F(
          f,
          S,
          S.scopeId,
          S.slotScopeIds,
          g.parent
        );
      }
    }
  }, q = (f, u, p, b, g, _, S, v, x = 0) => {
    for (let m = x; m < f.length; m++) {
      const A = f[m] = v ? Pe(f[m]) : Me(f[m]);
      C(
        null,
        A,
        u,
        p,
        b,
        g,
        _,
        S,
        v
      );
    }
  }, Y = (f, u, p, b, g, _, S) => {
    const v = u.el = f.el;
    let { patchFlag: x, dynamicChildren: m, dirs: A } = u;
    x |= f.patchFlag & 16;
    const w = f.props || z, E = u.props || z;
    let P;
    if (p && tt(p, !1), (P = E.onVnodeBeforeUpdate) && Ee(P, p, u, f), A && et(u, f, p, "beforeUpdate"), p && tt(p, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    m && (!f.dynamicChildren || f.dynamicChildren.length !== m.length) && (x = 0, S = !1, m = null), (w.innerHTML && E.innerHTML == null || w.textContent && E.textContent == null) && a(v, ""), m ? pe(
      f.dynamicChildren,
      m,
      v,
      p,
      b,
      Ts(u, g),
      _
    ) : S || G(
      f,
      u,
      v,
      null,
      p,
      b,
      Ts(u, g),
      _,
      !1
    ), x > 0) {
      if (x & 16)
        Te(v, w, E, p, g);
      else if (x & 2 && w.class !== E.class && i(v, "class", null, E.class, g), x & 4 && i(v, "style", w.style, E.style, g), x & 8) {
        const N = u.dynamicProps;
        for (let W = 0; W < N.length; W++) {
          const U = N[W], Z = w[U], se = E[U];
          (se !== Z || U === "value") && i(v, U, Z, se, g, p);
        }
      }
      x & 1 && f.children !== u.children && a(v, u.children);
    } else !S && m == null && Te(v, w, E, p, g);
    ((P = E.onVnodeUpdated) || A) && ie(() => {
      P && Ee(P, p, u, f), A && et(u, f, p, "updated");
    }, b);
  }, pe = (f, u, p, b, g, _, S) => {
    for (let v = 0; v < u.length; v++) {
      const x = f[v], m = u[v], A = x.el || Mt(x), w = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        A && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === ye || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !bt(x, m) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? d(A) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      C(
        x,
        m,
        w,
        null,
        b,
        g,
        _,
        S,
        !0
      );
    }
  }, Te = (f, u, p, b, g) => {
    if (u !== p) {
      if (u !== z)
        for (const _ in u)
          !St(_) && !(_ in p) && i(
            f,
            _,
            u[_],
            null,
            g,
            b
          );
      for (const _ in p) {
        if (St(_)) continue;
        const S = p[_], v = u[_];
        S !== v && _ !== "value" && i(f, _, v, S, g, b);
      }
      "value" in p && i(f, "value", u.value, p.value, g);
    }
  }, ke = (f, u, p, b, g, _, S, v, x) => {
    const m = u.el = f ? f.el : o(""), A = u.anchor = f ? f.anchor : o("");
    let { patchFlag: w, dynamicChildren: E, slotScopeIds: P } = u;
    P && (v = v ? v.concat(P) : P), f == null ? (n(m, p, b), n(A, p, b), q(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      p,
      A,
      g,
      _,
      S,
      v,
      x
    )) : w > 0 && w & 64 && E && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === E.length ? (pe(
      f.dynamicChildren,
      E,
      p,
      g,
      _,
      S,
      v
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && rn(
      f,
      u,
      !0
      /* shallow */
    )) : G(
      f,
      u,
      p,
      A,
      g,
      _,
      S,
      v,
      x
    );
  }, ft = (f, u, p, b, g, _, S, v, x) => {
    u.slotScopeIds = v, f == null ? u.shapeFlag & 512 ? g.ctx.activate(
      u,
      p,
      b,
      S,
      x
    ) : Xe(
      u,
      p,
      b,
      g,
      _,
      S,
      x
    ) : on(f, u, x);
  }, Xe = (f, u, p, b, g, _, S) => {
    const v = f.component = Ql(
      f,
      b,
      g
    );
    if (tn(f) && (v.ctx.renderer = mt), eo(v, !1, S), v.asyncDep) {
      if (g && g.registerDep(
        v,
        le,
        S,
        _
      ), !f.el) {
        const x = v.subTree = ge(We);
        H(null, x, u, p), f.placeholder = x.el;
      }
    } else
      le(
        v,
        f,
        u,
        p,
        g,
        _,
        S
      );
  }, on = (f, u, p) => {
    const b = u.component = f.component;
    if (Fl(f, u, p))
      if (b.asyncDep && !b.asyncResolved) {
        u.el = f.el, u.placeholder = f.placeholder, k(b, u, p);
        return;
      } else
        b.next = u, b.update();
    else
      u.el = f.el, u.placeholder = f.placeholder, b.vnode = u;
  }, le = (f, u, p, b, g, _, S) => {
    const v = () => {
      if (f.isMounted) {
        let { next: w, bu: E, u: P, parent: N, vnode: W } = f;
        {
          const Ce = Gr(f);
          if (Ce) {
            w && (w.el = W.el, k(f, w, S)), Ce.asyncDep.then(() => {
              const Ne = () => {
                f.job.flags & 8 || (g && g.pendingBranch ? ie(Ne, g) : m());
              };
              Ne.flags = 48, ie(Ne, g);
            });
            return;
          }
        }
        let U = w, Z;
        tt(f, !1), w ? (w.el = W.el, k(f, w, S)) : w = W, E && gs(E), (Z = w.props && w.props.onVnodeBeforeUpdate) && Ee(Z, N, w, W), tt(f, !0);
        const se = Pn(f), _e = f.subTree;
        f.subTree = se, C(
          _e,
          se,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          d(
            _e.el || Mt(_e)
          ),
          // anchor may have changed if it's in a fragment
          Kt(_e),
          f,
          g,
          _
        ), w.el = se.el, U === null && Dl(f, se.el), P && ie(P, g), (Z = w.props && w.props.onVnodeUpdated) && ie(
          () => Ee(Z, N, w, W),
          g
        );
      } else {
        let w;
        const { el: E, props: P } = u, { bm: N, m: W, parent: U, root: Z, type: se } = f, _e = Et(u);
        tt(f, !1), N && gs(N), !_e && (w = P && P.onVnodeBeforeMount) && Ee(w, U, u), tt(f, !0);
        {
          Z.ce && Z.ce._hasShadowRoot() && Z.ce._injectChildStyle(
            se,
            f.parent ? f.parent.type : void 0
          );
          const Ce = f.subTree = Pn(f);
          C(
            null,
            Ce,
            p,
            b,
            f,
            g,
            _
          ), u.el = Ce.el;
        }
        if (W && ie(W, g), !_e && (w = P && P.onVnodeMounted)) {
          const Ce = u;
          ie(
            () => Ee(w, U, Ce),
            g
          );
        }
        (u.shapeFlag & 256 || U && Et(U.vnode) && U.vnode.shapeFlag & 256) && f.a && ie(f.a, g), f.isMounted = !0, u = p = b = null;
      }
    };
    f.scope.on();
    const x = f.effect = new nr(v);
    f.scope.off();
    const m = f.update = x.run.bind(x), A = f.job = x.runIfDirty.bind(x);
    A.i = f, A.id = f.uid, x.scheduler = () => Qs(A), tt(f, !0), m();
  }, k = (f, u, p) => {
    u.component = f;
    const b = f.vnode.props;
    f.vnode = u, f.next = null, Hl(f, u.props, b, p), Kl(f, u.children, p), je(), wr(f), He();
  }, G = (f, u, p, b, g, _, S, v, x = !1) => {
    const m = f && f.children, A = f ? f.shapeFlag : 0, w = u.children, { patchFlag: E, shapeFlag: P } = u;
    if (E > 0) {
      if (E & 128) {
        $t(
          m,
          w,
          p,
          b,
          g,
          _,
          S,
          v,
          x
        );
        return;
      } else if (E & 256) {
        Ze(
          m,
          w,
          p,
          b,
          g,
          _,
          S,
          v,
          x
        );
        return;
      }
    }
    P & 8 ? (A & 16 && gt(m, g, _), w !== m && a(p, w)) : A & 16 ? P & 16 ? $t(
      m,
      w,
      p,
      b,
      g,
      _,
      S,
      v,
      x
    ) : gt(m, g, _, !0) : (A & 8 && a(p, ""), P & 16 && q(
      w,
      p,
      b,
      g,
      _,
      S,
      v,
      x
    ));
  }, Ze = (f, u, p, b, g, _, S, v, x) => {
    f = f || rt, u = u || rt;
    const m = f.length, A = u.length, w = Math.min(m, A);
    let E;
    for (E = 0; E < w; E++) {
      const P = u[E] = x ? Pe(u[E]) : Me(u[E]);
      C(
        f[E],
        P,
        p,
        null,
        g,
        _,
        S,
        v,
        x
      );
    }
    m > A ? gt(
      f,
      g,
      _,
      !0,
      !1,
      w
    ) : q(
      u,
      p,
      b,
      g,
      _,
      S,
      v,
      x,
      w
    );
  }, $t = (f, u, p, b, g, _, S, v, x) => {
    let m = 0;
    const A = u.length;
    let w = f.length - 1, E = A - 1;
    for (; m <= w && m <= E; ) {
      const P = f[m], N = u[m] = x ? Pe(u[m]) : Me(u[m]);
      if (bt(P, N))
        C(
          P,
          N,
          p,
          null,
          g,
          _,
          S,
          v,
          x
        );
      else
        break;
      m++;
    }
    for (; m <= w && m <= E; ) {
      const P = f[w], N = u[E] = x ? Pe(u[E]) : Me(u[E]);
      if (bt(P, N))
        C(
          P,
          N,
          p,
          null,
          g,
          _,
          S,
          v,
          x
        );
      else
        break;
      w--, E--;
    }
    if (m > w) {
      if (m <= E) {
        const P = E + 1, N = P < A ? u[P].el : b;
        for (; m <= E; )
          C(
            null,
            u[m] = x ? Pe(u[m]) : Me(u[m]),
            p,
            N,
            g,
            _,
            S,
            v,
            x
          ), m++;
      }
    } else if (m > E)
      for (; m <= w; )
        me(f[m], g, _, !0), m++;
    else {
      const P = m, N = m, W = /* @__PURE__ */ new Map();
      for (m = N; m <= E; m++) {
        const ue = u[m] = x ? Pe(u[m]) : Me(u[m]);
        ue.key != null && W.set(ue.key, m);
      }
      let U, Z = 0;
      const se = E - N + 1;
      let _e = !1, Ce = 0;
      const Ne = new Array(se);
      for (m = 0; m < se; m++) Ne[m] = 0;
      for (m = P; m <= w; m++) {
        const ue = f[m];
        if (Z >= se) {
          me(ue, g, _, !0);
          continue;
        }
        let Ae;
        if (ue.key != null)
          Ae = W.get(ue.key);
        else
          for (U = N; U <= E; U++)
            if (Ne[U - N] === 0 && bt(ue, u[U])) {
              Ae = U;
              break;
            }
        Ae === void 0 ? me(ue, g, _, !0) : (Ne[Ae - N] = m + 1, Ae >= Ce ? Ce = Ae : _e = !0, C(
          ue,
          u[Ae],
          p,
          null,
          g,
          _,
          S,
          v,
          x
        ), Z++);
      }
      const an = _e ? Wl(Ne) : rt;
      for (U = an.length - 1, m = se - 1; m >= 0; m--) {
        const ue = N + m, Ae = u[ue], hn = u[ue + 1], dn = ue + 1 < A ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          hn.el || Mt(hn)
        ) : b;
        Ne[m] === 0 ? C(
          null,
          Ae,
          p,
          dn,
          g,
          _,
          S,
          v,
          x
        ) : _e && (U < 0 || m !== an[U] ? Qe(Ae, p, dn, 2) : U--);
      }
    }
  }, Qe = (f, u, p, b, g = null) => {
    const { el: _, type: S, transition: v, children: x, shapeFlag: m } = f;
    if (m & 6) {
      Qe(f.component.subTree, u, p, b);
      return;
    }
    if (m & 128) {
      f.suspense.move(u, p, b);
      return;
    }
    if (m & 64) {
      S.move(f, u, p, mt);
      return;
    }
    if (S === ye) {
      n(_, u, p);
      for (let w = 0; w < x.length; w++)
        Qe(x[w], u, p, b);
      n(f.anchor, u, p);
      return;
    }
    if (S === Jt) {
      V(f, u, p);
      return;
    }
    if (b !== 2 && m & 1 && v)
      if (b === 0)
        v.persisted && !_[Ss] ? n(_, u, p) : (v.beforeEnter(_), n(_, u, p), ie(() => v.enter(_), g));
      else {
        const { leave: w, delayLeave: E, afterLeave: P } = v, N = () => {
          f.ctx.isUnmounted ? r(_) : n(_, u, p);
        }, W = () => {
          const U = _._isLeaving || !!_[Ss];
          _._isLeaving && _[Ss](
            !0
            /* cancelled */
          ), v.persisted && !U ? N() : w(_, () => {
            N(), P && P();
          });
        };
        E ? E(_, N, W) : W();
      }
    else
      n(_, u, p);
  }, me = (f, u, p, b = !1, g = !1) => {
    const {
      type: _,
      props: S,
      ref: v,
      children: x,
      dynamicChildren: m,
      shapeFlag: A,
      patchFlag: w,
      dirs: E,
      cacheIndex: P,
      memo: N
    } = f;
    if ((w === -2 || m && m.hasOnce) && (g = !1), v != null && (je(), At(v, null, p, f, !0), He()), P != null && (!f.ctx || f.ctx === u) && (u.renderCache[P] = void 0), A & 256 && u.ctx.deactivate(f))
      return;
    const W = A & 1 && E, U = !Et(f);
    let Z;
    if (U && (Z = S && S.onVnodeBeforeUnmount) && Ee(Z, u, f), A & 6)
      ri(f.component, p, b);
    else {
      if (A & 128) {
        f.suspense.unmount(p, b);
        return;
      }
      W && et(f, null, u, "beforeUnmount"), A & 64 ? f.type.remove(
        f,
        u,
        p,
        mt,
        b
      ) : m && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !m.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== ye || w > 0 && w & 64) ? gt(
        m,
        u,
        p,
        !1,
        !0
      ) : (_ === ye && w & 384 || !g && A & 16) && gt(x, u, p), b && fn(f);
    }
    const se = N != null && P == null;
    (U && (Z = S && S.onVnodeUnmounted) || W || se) && ie(() => {
      Z && Ee(Z, u, f), W && et(f, null, u, "unmounted"), se && (f.el = null);
    }, p);
  }, fn = (f) => {
    const { type: u, el: p, anchor: b, transition: g } = f, _ = u === ye;
    if (_ && !g) {
      cn(p, b);
      return;
    }
    if (u === Jt) {
      K(f), g && !g.persisted && g.afterLeave && g.afterLeave();
      return;
    }
    const S = _ ? Ds(f) : f, v = () => {
      _ ? d(p) && cn(p, b) : r(p), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (S && S.shapeFlag & 1 && g && !g.persisted) {
      const { leave: x, delayLeave: m } = g, A = S.el, w = () => x(A, v);
      m ? m(A, v, w) : w();
    } else
      v();
  }, cn = (f, u) => {
    let p;
    for (; f !== u; )
      p = y(f), r(f), f = p;
    r(u);
  }, ri = (f, u, p) => {
    const { bum: b, scope: g, job: _, subTree: S, um: v, m: x, a: m } = f;
    Fn(x), Fn(m), b && gs(b), g.stop(), _ ? (_.flags |= 8, me(S, f, u, p)) : S && (S.transition = f.vnode.transition, me(S, f, u, p)), v && ie(v, u);
    const A = () => {
      f.isUnmounted = !0;
    };
    A.flags = 16, ie(A, u);
  }, gt = (f, u, p, b = !1, g = !1, _ = 0) => {
    for (let S = _; S < f.length; S++)
      me(f[S], u, p, b, g);
  }, Kt = (f) => {
    if (f.shapeFlag & 6)
      return Kt(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const u = y(f.anchor || f.el), p = u && u[Or];
    return p ? y(p) : u;
  }, un = (f, u, p) => {
    const b = f && u._vnode ? void 0 : f && f.component ? f.component.uid : Zl();
    ki(() => {
      f == null ? u._vnode && me(u._vnode, null, null, !0) : C(
        u._vnode || null,
        f,
        u,
        null,
        null,
        null,
        p
      ), u._vnode = f;
    }, b);
  }, mt = {
    p: C,
    um: me,
    m: Qe,
    r: fn,
    mt: Xe,
    mc: q,
    pc: G,
    pbc: pe,
    n: Kt,
    o: e
  };
  return {
    render: un,
    hydrate: void 0,
    createApp: El(un)
  };
}
function Ts({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function tt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ul(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function rn(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (M(n) && M(r))
    for (let i = 0; i < n.length; i++) {
      const l = n[i];
      let o = r[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[i] = Pe(r[i]), o.el = l.el), !s && o.patchFlag !== -2 && rn(l, o)), o.type === ds && (o.patchFlag === -1 && (o = r[i] = Pe(o)), o.el = l.el), o.type === Jt && (o = r[i] = Pe(o), o.el = l.el, o.anchor = l.anchor), o.type === We && !o.el && (o.el = l.el);
    }
}
function Wl(e) {
  const t = e.slice(), s = [0];
  let n, r, i, l, o;
  const c = e.length;
  for (n = 0; n < c; n++) {
    const h = e[n];
    if (h !== 0) {
      if (r = s[s.length - 1], e[r] < h) {
        t[n] = r, s.push(n);
        continue;
      }
      for (i = 0, l = s.length - 1; i < l; )
        o = i + l >> 1, e[s[o]] < h ? i = o + 1 : l = o;
      h < e[s[i]] && (i > 0 && (t[n] = s[i - 1]), s[i] = n);
    }
  }
  for (i = s.length, l = s[i - 1]; i-- > 0; )
    s[i] = l, l = t[l];
  return s;
}
function Gr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Gr(t);
}
function Fn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Mt(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Mt(t.subTree);
  const s = e.suspense;
  return s && s.activeBranch ? Mt(s.activeBranch) : null;
}
const Jr = (e) => e.__isSuspense, ql = /* @__PURE__ */ Symbol("_deferredEnter");
function Gl(e, t) {
  t && t.pendingBranch ? M(e) ? t.effects.push(...e) : t.effects.push(e) : Yi(e);
}
const ye = /* @__PURE__ */ Symbol.for("v-fgt"), ds = /* @__PURE__ */ Symbol.for("v-txt"), We = /* @__PURE__ */ Symbol.for("v-cmt"), Jt = /* @__PURE__ */ Symbol.for("v-stc"), lt = [];
let ae = null;
function zo(e = !1) {
  lt.push(ae = e ? null : []);
}
function zr() {
  lt.pop(), ae = lt[lt.length - 1] || null;
}
let Ft = 1;
function ts(e, t = !1) {
  Ft += e, e < 0 && ae && t && (ae.hasOnce = !0);
}
function Yr(e) {
  return e.dynamicChildren = Ft > 0 ? ae || rt : null, zr(), Ft > 0 && ae && ae.push(e), e;
}
function Yo(e, t, s, n, r, i) {
  return Yr(
    Xr(
      e,
      t,
      s,
      n,
      r,
      i,
      !0
    )
  );
}
function ko(e, t, s, n, r) {
  return Yr(
    ge(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function Dt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function bt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const kr = ({ key: e }) => e ?? null, zt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? X(e) || /* @__PURE__ */ re(e) || I(e) ? { i: Ie, r: e, k: t, f: !!s } : e : null);
function Xr(e, t = null, s = null, n = 0, r = null, i = e === ye ? 0 : 1, l = !1, o = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && kr(t),
    ref: t && zt(t),
    scopeId: Ar,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: Ie
  };
  return o ? (ss(c, s), i & 128 && e.normalize(c)) : s && (c.shapeFlag |= X(s) ? 8 : 16), Ft > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  ae && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && ae.push(c), c;
}
const ge = Jl;
function Jl(e, t = null, s = null, n = 0, r = null, i = !1) {
  if ((!e || e === yl) && (e = We), Dt(e)) {
    const o = dt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    if (s && ss(o, s), Ft > 0 && !i && ae) {
      const c = o.shapeFlag & 6 ? ae.indexOf(e) : -1;
      c > -1 ? ae[c] = o : ae.push(o);
    }
    return o.patchFlag = -2, o;
  }
  if (ro(e) && (e = e.__vccOpts), t) {
    t = zl(t);
    let { class: o, style: c } = t;
    o && !X(o) && (t.class = Ws(o)), B(c) && (/* @__PURE__ */ Zs(c) && !M(c) && (c = ee({}, c)), t.style = Us(c));
  }
  const l = X(e) ? 1 : Jr(e) ? 128 : as(e) ? 64 : B(e) ? 4 : I(e) ? 2 : 0;
  return Xr(
    e,
    t,
    s,
    n,
    r,
    l,
    i,
    !0
  );
}
function zl(e) {
  return e ? /* @__PURE__ */ Zs(e) ? ee({}, e) : Kr(e) ? ee({}, e[si] || e) : e : null;
}
function dt(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: l, children: o, transition: c } = e, h = t ? kl(r || {}, t) : r, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && kr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && i ? M(i) ? i.concat(zt(t)) : [i, zt(t)] : zt(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ye ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && dt(e.ssContent),
    ssFallback: e.ssFallback && dt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return c && n && Ct(
    a,
    c.clone(a)
  ), a;
}
function Yl(e = " ", t = 0) {
  return ge(ds, null, e, t);
}
function Me(e) {
  return e == null || typeof e == "boolean" ? ge(We) : M(e) ? ge(
    ye,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Dt(e) ? Pe(e) : ge(ds, null, String(e));
}
function Pe(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : dt(e);
}
function ss(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (M(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), ss(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Kr(t) ? t._ctx = Ie : r === 3 && Ie && (Ie.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (I(t)) {
    if (n & 65) {
      ss(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ie }, s = 32;
  } else
    t = String(t), n & 64 ? (s = 16, t = [Yl(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function kl(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Ws([t.class, n.class]));
      else if (r === "style")
        t.style = Us([t.style, n.style]);
      else if (rs(r)) {
        const i = t[r], l = n[r];
        l && i !== l && !(M(i) && i.includes(l)) ? t[r] = i ? [].concat(i, l) : l : l == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !is(r) && (t[r] = l);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Ee(e, t, s, n = null) {
  we(e, t, 7, [
    s,
    n
  ]);
}
const Xl = /* @__PURE__ */ Dr();
let Zr = 0;
function Zl() {
  return Zr;
}
function Ql(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || Xl, i = {
    uid: Zr++,
    vnode: e,
    type: n,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new tr(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Vr(n, r),
    emitsOptions: jr(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: z,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: z,
    data: z,
    props: z,
    attrs: z,
    slots: z,
    refs: z,
    setupState: z,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Ml.bind(null, i), e.ce && e.ce(i), i;
}
let ce = null;
const Qr = () => ce || Ie;
let ns, jt;
{
  const e = os(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (i) => {
      r.length > 1 ? r.forEach((l) => l(i)) : r[0](i);
    };
  };
  ns = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => ce = s
  ), jt = t(
    "__VUE_SSR_SETTERS__",
    (s) => Ht = s
  );
}
const Lt = (e) => {
  const t = ce;
  return ns(e), e.scope.on(), () => {
    e.scope.off(), ns(t);
  };
}, Dn = () => {
  ce && ce.scope.off(), ns(null);
};
function ei(e) {
  return e.vnode.shapeFlag & 4;
}
let Ht = !1;
function eo(e, t = !1, s = !1) {
  t && jt(t);
  const { props: n, children: r } = e.vnode, i = ei(e);
  jl(e, n, i, t), $l(e, r, s || t);
  const l = i ? to(e, t) : void 0;
  return t && jt(!1), l;
}
function to(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, xl);
  const { setup: n } = s;
  if (n) {
    je();
    const r = e.setupContext = n.length > 1 ? no(e) : null, i = Lt(e), l = Nt(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = Jn(l);
    if (He(), i(), (o || e.sp) && !Et(e) && Pr(e), o) {
      if (l.then(Dn, Dn), t)
        return l.then((c) => {
          jt(!0);
          try {
            jn(e, c, t);
          } finally {
            jt(!1);
          }
        }).catch((c) => {
          us(c, e, 0, void 0, !0), e.ssrRender = (h, a) => a("<!---->");
        });
      e.asyncDep = l;
    } else
      jn(e, l);
  } else
    ti(e);
}
function jn(e, t, s) {
  I(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : B(t) && (e.setupState = xr(t)), ti(e);
}
function ti(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Fe);
  {
    const r = Lt(e);
    je();
    try {
      vl(e);
    } finally {
      He(), r();
    }
  }
}
const si = /* @__PURE__ */ Symbol(), so = {
  get(e, t) {
    return ne(e, "get", ""), t === si ? e : e[t];
  }
};
function no(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, so),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ln(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(xr($i(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Ot)
        return Ot[s](e);
    },
    has(t, s) {
      return s in t || s in Ot;
    }
  })) : e.proxy;
}
function ro(e) {
  return I(e) && "__vccOpts" in e;
}
const io = (e, t) => /* @__PURE__ */ Ui(e, t, Ht);
function Xo(e, t, s) {
  try {
    ts(-1);
    const n = arguments.length;
    return n === 2 ? B(t) && !M(t) ? Dt(t) ? ge(e, null, [t]) : ge(e, t) : ge(e, null, t) : (n > 3 ? s = Array.prototype.slice.call(arguments, 2) : n === 3 && Dt(s) && (s = [s]), ge(e, t, s));
  } finally {
    ts(1);
  }
}
const lo = "3.5.48";
let $s;
const Hn = typeof window < "u" && window.trustedTypes;
if (Hn)
  try {
    $s = /* @__PURE__ */ Hn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const ni = $s ? (e) => $s.createHTML(e) : (e) => e, oo = "http://www.w3.org/2000/svg", fo = "http://www.w3.org/1998/Math/MathML", $e = typeof document < "u" ? document : null, Nn = $e && /* @__PURE__ */ $e.createElement("template"), co = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? $e.createElementNS(oo, e) : t === "mathml" ? $e.createElementNS(fo, e) : s ? $e.createElement(e, { is: s }) : $e.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => $e.createTextNode(e),
  createComment: (e) => $e.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => $e.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, r, i) {
    const l = s ? s.previousSibling : t.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), s), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      Nn.innerHTML = ni(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Nn.content;
      if (n === "svg" || n === "mathml") {
        const c = o.firstChild;
        for (; c.firstChild; )
          o.appendChild(c.firstChild);
        o.removeChild(c);
      }
      t.insertBefore(o, s);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, uo = /* @__PURE__ */ Symbol("_vtc");
function ao(e, t, s) {
  const n = e[uo];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Ln = /* @__PURE__ */ Symbol("_vod"), ho = /* @__PURE__ */ Symbol("_vsh"), po = /* @__PURE__ */ Symbol(""), go = /(?:^|;)\s*display\s*:/;
function mo(e, t, s) {
  const n = e.style, r = X(s);
  let i = !1;
  if (s && !r) {
    if (t)
      if (X(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && vt(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && vt(n, l, "");
    for (const l in s) {
      l === "display" && (i = !0);
      const o = s[l];
      o != null ? bo(
        e,
        l,
        !X(t) && t ? t[l] : void 0,
        o
      ) || vt(n, l, o) : vt(n, l, "");
    }
  } else if (r) {
    if (t !== s) {
      const l = n[po];
      l && (s += ";" + l), n.cssText = s, i = go.test(s);
    }
  } else t && e.removeAttribute("style");
  Ln in e && ((!r || t !== s) && (e[Ln] = i ? n.display : ""), e[ho] && (n.display = "none"));
}
const qt = /\s*!important$/;
function vt(e, t, s) {
  if (M(s))
    s.forEach((n) => vt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    qt.test(s) ? e.setProperty(t, s.replace(qt, ""), "important") : e.setProperty(t, s);
  else {
    const n = _o(e, t);
    qt.test(s) ? e.setProperty(
      ot(n),
      s.replace(qt, ""),
      "important"
    ) : e[n] = s;
  }
}
const $n = ["Webkit", "Moz", "ms"], Cs = {};
function _o(e, t) {
  const s = Cs[t];
  if (s)
    return s;
  let n = xe(t);
  if (n !== "filter" && n in e)
    return Cs[t] = n;
  n = kn(n);
  for (let r = 0; r < $n.length; r++) {
    const i = $n[r] + n;
    if (i in e)
      return Cs[t] = i;
  }
  return t;
}
function bo(e, t, s, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && X(n) && s === n;
}
const Kn = "http://www.w3.org/1999/xlink";
function Bn(e, t, s, n, r, i = mi(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Kn, t.slice(6, t.length)) : e.setAttributeNS(Kn, t, s) : s == null || i && !Zn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : De(s) ? String(s) : s
  );
}
function Vn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? ni(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (o !== c || !("_value" in e)) && (e.value = c), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const o = typeof e[t];
    o === "boolean" ? s = Zn(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(r || t);
}
function yo(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function xo(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Un = /* @__PURE__ */ Symbol("_vei");
function vo(e, t, s, n, r = null) {
  const i = e[Un] || (e[Un] = {}), l = i[t];
  if (n && l)
    l.value = n;
  else {
    const [o, c] = To(t);
    if (n) {
      const h = i[t] = Eo(
        n,
        r
      );
      yo(e, o, h, c);
    } else l && (xo(e, o, l, c), i[t] = void 0);
  }
}
const So = /(Once|Passive|Capture)$/, wo = /^on:?(?:Once|Passive|Capture)$/;
function To(e) {
  let t, s;
  for (; (s = e.match(So)) && !wo.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : ot(e.slice(2)), t];
}
let As = 0;
const Co = /* @__PURE__ */ Promise.resolve(), Ao = () => As || (Co.then(() => As = 0), As = Date.now());
function Eo(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    const r = s.value;
    if (M(r)) {
      const i = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        i.call(n), n._stopped = !0;
      };
      const l = r.slice(), o = [n];
      for (let c = 0; c < l.length && !n._stopped; c++) {
        const h = l[c];
        h && we(
          h,
          t,
          5,
          o
        );
      }
    } else
      we(
        r,
        t,
        5,
        [n]
      );
  };
  return s.value = e, s.attached = Ao(), s;
}
const Wn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Oo = (e, t, s, n, r, i) => {
  const l = r === "svg";
  t === "class" ? ao(e, n, l) : t === "style" ? mo(e, s, n) : rs(t) ? is(t) || vo(e, t, s, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Mo(e, t, n, l)) ? (Vn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Bn(e, t, n, l, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Po(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !X(n))) ? Vn(e, xe(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Bn(e, t, n, l));
};
function Mo(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Wn(t) && I(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Wn(t) && X(s) ? !1 : t in e;
}
function Po(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const n = xe(t);
  return Array.isArray(s) ? s.some((r) => xe(r) === n) : Object.keys(s).some((r) => xe(r) === n);
}
const Ro = ["ctrl", "shift", "alt", "meta"], Io = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Ro.some((s) => e[`${s}Key`] && !t.includes(s))
}, Zo = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), n = t.join(".");
  return s[n] || (s[n] = ((r, ...i) => {
    for (let l = 0; l < t.length; l++) {
      const o = Io[t[l]];
      if (o && o(r, t)) return;
    }
    return e(r, ...i);
  }));
}, Fo = /* @__PURE__ */ ee({ patchProp: Oo }, co);
let qn;
function Do() {
  return qn || (qn = Bl(Fo));
}
const jo = ((...e) => {
  const t = Do().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = No(n);
    if (!r) return;
    const i = t._component;
    !I(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const l = s(r, !1, Ho(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), l;
  }, t;
});
function Ho(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function No(e) {
  return X(e) ? document.querySelector(e) : e;
}
const Lo = /* @__PURE__ */ Object.assign({ "./accordion/basic.vue": () => import("./basic-B_YWgT0d.js").then((e) => e.default), "./alert/basic.vue": () => import("./basic-C_u0Gzfx.js").then((e) => e.default), "./alert_dialog/basic.vue": () => import("./basic-U1z6btQc.js").then((e) => e.default), "./avatar/basic.vue": () => import("./basic-jGwduxq1.js").then((e) => e.default), "./badge/basic.vue": () => import("./basic-BJVeMS_2.js").then((e) => e.default), "./breadcrumb/basic.vue": () => import("./basic-UHfbV1Q-.js").then((e) => e.default), "./button/basic.vue": () => import("./basic-k0p-k5a4.js").then((e) => e.default), "./button/sizes.vue": () => import("./sizes-gpM-o7TC.js").then((e) => e.default), "./card/basic.vue": () => import("./basic-Dlo7N0gm.js").then((e) => e.default), "./card/invite.vue": () => import("./invite-EHLeBkFo.js").then((e) => e.default), "./carousel/basic.vue": () => import("./basic-BO2NBuAP.js").then((e) => e.default), "./checkbox/basic.vue": () => import("./basic-Bh8Wp7P6.js").then((e) => e.default), "./collapsible/basic.vue": () => import("./basic-BtOQfmb0.js").then((e) => e.default), "./color_picker/basic.vue": () => import("./basic-C0JA_vuz.js").then((e) => e.default), "./combobox/basic.vue": () => import("./basic-D0kCqevC.js").then((e) => e.default), "./combobox/remote.vue": () => import("./remote-Ct0Y7bfV.js").then((e) => e.default), "./command/basic.vue": () => import("./basic-CZdpkFNw.js").then((e) => e.default), "./context_menu/basic.vue": () => import("./basic-DoDfpoPx.js").then((e) => e.default), "./data_table/basic.vue": () => import("./basic-D8yxy3GS.js").then((e) => e.default), "./date_picker/basic.vue": () => import("./basic-AhmiCwGF.js").then((e) => e.default), "./date_picker/calendar.vue": () => import("./calendar-CZiOKyMT.js").then((e) => e.default), "./date_picker/range.vue": () => import("./range-DwnH9ge7.js").then((e) => e.default), "./dialog/basic.vue": () => import("./basic-BHkE7E7p.js").then((e) => e.default), "./dialog/controlled.vue": () => import("./controlled-scMwgzhQ.js").then((e) => e.default), "./drawer/basic.vue": () => import("./basic-CoxjdgsH.js").then((e) => e.default), "./dropdown_menu/basic.vue": () => import("./basic-BSD4JkKB.js").then((e) => e.default), "./dropdown_menu/checkbox_and_radio.vue": () => import("./checkbox_and_radio-CbT2SzHQ.js").then((e) => e.default), "./file_upload/basic.vue": () => import("./basic-B3iDw4Bq.js").then((e) => e.default), "./form/basic.vue": () => import("./basic-DSoKtFkm.js").then((e) => e.default), "./hover_card/basic.vue": () => import("./basic-CHaskNJk.js").then((e) => e.default), "./input/basic.vue": () => import("./basic-Bn4r7C6Z.js").then((e) => e.default), "./input/invalid.vue": () => import("./invalid-BzYyOXnW.js").then((e) => e.default), "./input_otp/basic.vue": () => import("./basic-D68cvXZR.js").then((e) => e.default), "./label/basic.vue": () => import("./basic-BdHFmARu.js").then((e) => e.default), "./navigation_menu/basic.vue": () => import("./basic-VKu8RgM2.js").then((e) => e.default), "./number_input/basic.vue": () => import("./basic-v_F6QyAr.js").then((e) => e.default), "./number_input/currency.vue": () => import("./currency-24_JITsA.js").then((e) => e.default), "./pagination/basic.vue": () => import("./basic-4E83N4pf.js").then((e) => e.default), "./popover/basic.vue": () => import("./basic-0ZqaH5AN.js").then((e) => e.default), "./progress/basic.vue": () => import("./basic-CrfGZ4ld.js").then((e) => e.default), "./radio_group/basic.vue": () => import("./basic-vbUj5KUW.js").then((e) => e.default), "./rating_group/basic.vue": () => import("./basic-CiT7NRLY.js").then((e) => e.default), "./select/basic.vue": () => import("./basic-Wq4gNNvd.js").then((e) => e.default), "./separator/basic.vue": () => import("./basic-Zo2Xl9_3.js").then((e) => e.default), "./sidebar/basic.vue": () => import("./basic-C4WfgOw0.js").then((e) => e.default), "./skeleton/basic.vue": () => import("./basic-Dcz3gQwz.js").then((e) => e.default), "./slider/basic.vue": () => import("./basic-I_GAFLcQ.js").then((e) => e.default), "./slider/range.vue": () => import("./range-1idmAt0C.js").then((e) => e.default), "./splitter/basic.vue": () => import("./basic-DPCwqj7U.js").then((e) => e.default), "./switch/basic.vue": () => import("./basic-CAmWbZ4N.js").then((e) => e.default), "./table/basic.vue": () => import("./basic-Dk5Y3BSo.js").then((e) => e.default), "./tabs/basic.vue": () => import("./basic-BDbeQlCX.js").then((e) => e.default), "./tabs/variants.vue": () => import("./variants-gXPANxCG.js").then((e) => e.default), "./tags_input/basic.vue": () => import("./basic-BK2-3Rsv.js").then((e) => e.default), "./textarea/basic.vue": () => import("./basic-CISiNuO5.js").then((e) => e.default), "./toast/basic.vue": () => import("./basic-BJHnFK5I.js").then((e) => e.default), "./toggle/basic.vue": () => import("./basic-DP0H_8ep.js").then((e) => e.default), "./toggle_group/basic.vue": () => import("./basic-DXF43czb.js").then((e) => e.default), "./tooltip/basic.vue": () => import("./basic-DZ_UhY-k.js").then((e) => e.default), "./tree_view/basic.vue": () => import("./basic-BKa3bUpP.js").then((e) => e.default), "./tree_view/checkboxes.vue": () => import("./checkboxes-eBOCPS_g.js").then((e) => e.default) });
async function Qo(e, t) {
  const s = Lo[`./${t}.vue`];
  if (!s) throw new Error(`[wabi] There is no example "${t}"`);
  const n = jo(await s());
  return n.config.idPrefix = t.replace("/", "-"), n.mount(e), n;
}
export {
  Ji as A,
  Go as B,
  We as C,
  Uo as D,
  ks as E,
  ye as F,
  Qo as G,
  Wo as T,
  ge as a,
  Yl as b,
  ko as c,
  qo as d,
  Yo as e,
  ul as f,
  dl as g,
  Xo as h,
  Jo as i,
  Xr as j,
  vs as k,
  io as l,
  Li as m,
  Zo as n,
  zo as o,
  Ws as p,
  kl as q,
  Ko as r,
  Bo as s,
  yi as t,
  yr as u,
  Gt as v,
  Xi as w,
  Zi as x,
  pl as y,
  Vo as z
};
