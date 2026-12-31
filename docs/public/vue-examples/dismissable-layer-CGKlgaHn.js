import { t as N } from "./index-CCJPILRA.js";
import { X as O, aa as b, h as S, e as g, _ as k, U as C, w as R, b as L } from "./zag-BFzdLU3K.js";
import { g as _ } from "./computed-style-Cnt_NKQF.js";
import { n as q, r as z } from "./raf-BdJpLtVt.js";
import { s as F } from "./overlay-BRJzSf5i.js";
function K(e, t, r) {
  const { signal: s } = t;
  return [new Promise((u, a) => {
    const d = setTimeout(() => {
      a(new Error(`Timeout of ${r}ms exceeded`));
    }, r);
    s.addEventListener("abort", () => {
      clearTimeout(d), a(new DOMException("Promise aborted", "AbortError"));
    }), e.then((l) => {
      s.aborted || (clearTimeout(d), u(l));
    }).catch((l) => {
      s.aborted || (clearTimeout(d), a(l));
    });
  }), () => t.abort()];
}
function W(e, t) {
  const { timeout: r, rootNode: s } = t, n = O(s), o = b(s), u = new n.AbortController();
  return K(
    new Promise((a) => {
      const d = e();
      if (d) {
        a(d);
        return;
      }
      const l = new n.MutationObserver(() => {
        const f = e();
        f && f.isConnected && (l.disconnect(), a(f));
      });
      l.observe(o.body, {
        childList: !0,
        subtree: !0
      });
    }),
    u,
    r
  );
}
function $(e, t) {
  const r = (s) => {
    s.key === "Escape" && (s.isComposing || t?.(s));
  };
  return S(b(e), "keydown", r, { capture: !0 });
}
var w = "layer:request-dismiss", c = {
  layers: [],
  branches: [],
  recentlyRemoved: /* @__PURE__ */ new Set(),
  count() {
    return this.layers.length;
  },
  pointerBlockingLayers() {
    return this.layers.filter((e) => e.pointerBlocking);
  },
  topMostPointerBlockingLayer() {
    return [...this.pointerBlockingLayers()].slice(-1)[0];
  },
  hasPointerBlockingLayer() {
    return this.pointerBlockingLayers().length > 0;
  },
  isBelowPointerBlockingLayer(e) {
    const t = this.indexOf(e), r = this.topMostPointerBlockingLayer() ? this.indexOf(this.topMostPointerBlockingLayer()?.node) : -1;
    return t < r;
  },
  isTopMost(e) {
    return this.layers[this.count() - 1]?.node === e;
  },
  getNestedLayers(e) {
    return Array.from(this.layers).slice(this.indexOf(e) + 1);
  },
  getLayersByType(e) {
    return this.layers.filter((t) => t.type === e);
  },
  getNestedLayersByType(e, t) {
    const r = this.indexOf(e);
    return r === -1 ? [] : this.layers.slice(r + 1).filter((s) => s.type === t);
  },
  getParentLayerOfType(e, t) {
    const r = this.indexOf(e);
    if (!(r <= 0))
      return this.layers.slice(0, r).reverse().find((s) => s.type === t);
  },
  countNestedLayersOfType(e, t) {
    return this.getNestedLayersByType(e, t).length;
  },
  isInNestedLayer(e, t) {
    return !!(this.getNestedLayers(e).some((s) => g(s.node, t)) || this.recentlyRemoved.size > 0);
  },
  isInBranch(e) {
    return Array.from(this.branches).some((t) => g(t, e));
  },
  add(e) {
    const t = this.indexOf(e.node);
    t !== -1 && this.layers.splice(t, 1), this.layers.push(e), this.syncLayers();
  },
  addBranch(e) {
    this.branches.push(e);
  },
  remove(e) {
    const t = this.indexOf(e);
    if (t < 0) return;
    this.layers[t].styleTargets?.forEach((s) => {
      const n = s();
      n && U(n);
    }), this.recentlyRemoved.add(e), q(() => this.recentlyRemoved.delete(e)), t < this.count() - 1 && this.getNestedLayers(e).forEach((n) => c.dismiss(n.node, e)), this.layers.splice(t, 1), this.syncLayers();
  },
  removeBranch(e) {
    const t = this.branches.indexOf(e);
    t >= 0 && this.branches.splice(t, 1);
  },
  syncLayers() {
    this.layers.forEach((e, t) => {
      P(e, t, e.node), e.styleTargets?.forEach((r) => {
        const s = r();
        if (!s || s === e.node) return;
        P(e, t, s);
        const { zIndex: n } = _(e.node);
        s.style.setProperty("--z-index", n);
      });
    });
  },
  indexOf(e) {
    return this.layers.findIndex((t) => t.node === e);
  },
  dismiss(e, t) {
    const r = this.indexOf(e);
    if (r === -1) return;
    const s = this.layers[r];
    H(e, w, (n) => {
      s.requestDismiss?.(n), n.defaultPrevented || s?.dismiss();
    }), V(e, w, {
      originalLayer: e,
      targetLayer: t,
      originalIndex: r,
      targetIndex: t ? this.indexOf(t) : -1
    }), this.syncLayers();
  },
  clear() {
    this.remove(this.layers[0].node);
  }
};
function P(e, t, r) {
  r.style.setProperty("--layer-index", `${t}`), r.removeAttribute("data-nested"), r.removeAttribute("data-has-nested"), c.getParentLayerOfType(e.node, e.type) && r.setAttribute("data-nested", e.type);
  const n = c.countNestedLayersOfType(e.node, e.type);
  n > 0 && r.setAttribute("data-has-nested", e.type), r.style.setProperty("--nested-layer-count", `${n}`);
}
function U(e) {
  e.style.removeProperty("--layer-index"), e.style.removeProperty("--nested-layer-count"), e.style.removeProperty("--z-index"), e.removeAttribute("data-nested"), e.removeAttribute("data-has-nested");
}
function V(e, t, r) {
  const s = e.ownerDocument.defaultView || window, n = new s.CustomEvent(t, { cancelable: !0, bubbles: !0, detail: r });
  return e.dispatchEvent(n);
}
function H(e, t, r) {
  e.addEventListener(t, r, { once: !0 });
}
var p = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap();
function Q(e) {
  return c.isBelowPointerBlockingLayer(e) ? "none" : "auto";
}
function B(e) {
  const t = Q(e);
  e.style.pointerEvents !== t && (e.style.pointerEvents = t);
}
function X(e) {
  if (h.has(e)) return;
  const t = O(e);
  if (typeof t.MutationObserver > "u") return;
  const r = new t.MutationObserver(() => {
    h.has(e) && B(e);
  });
  r.observe(e, { attributes: !0, attributeFilter: ["style"] }), h.set(e, r);
}
function x() {
  c.layers.forEach(({ node: e }) => {
    B(e), X(e);
  });
}
function Y(e) {
  const t = h.get(e);
  t && (t.disconnect(), h.delete(e)), e.style.pointerEvents = "";
}
function G(e, t) {
  const r = b(e), s = [];
  return c.hasPointerBlockingLayer() && !r.body.hasAttribute("data-inert") && (p.set(r.body, r.body.style.pointerEvents), queueMicrotask(() => {
    const n = r.body;
    n && (n.style.pointerEvents = "none", n.setAttribute("data-inert", ""));
  })), t?.forEach((n) => {
    const [o, u] = W(
      () => {
        const a = n();
        return k(a) ? a : null;
      },
      { timeout: 1e3 }
    );
    o.then((a) => s.push(F(a, { pointerEvents: "auto" }))), s.push(u);
  }), () => {
    c.hasPointerBlockingLayer() || (queueMicrotask(() => {
      const n = r.body;
      if (!n) return;
      const o = p.get(n);
      o !== void 0 && (n.style.pointerEvents = o, p.delete(n)), n.removeAttribute("data-inert"), n.style.length === 0 && n.removeAttribute("style");
    }), s.forEach((n) => n()));
  };
}
function J(e, t) {
  const { warnOnMissingNode: r = !0 } = t;
  if (r && !e) {
    R("[@zag-js/dismissable] node is `null` or `undefined`");
    return;
  }
  if (!e)
    return;
  const {
    onDismiss: s,
    onRequestDismiss: n,
    pointerBlocking: o,
    exclude: u,
    debug: a,
    type: d = "dialog",
    layerStyleTargets: l
  } = t, f = {
    dismiss: s,
    node: e,
    type: d,
    pointerBlocking: o,
    requestDismiss: n,
    styleTargets: l
  };
  c.add(f), x();
  function T(i) {
    const y = L(i.detail.originalEvent);
    c.isBelowPointerBlockingLayer(e) || c.isInBranch(y) || (t.onPointerDownOutside?.(i), t.onInteractOutside?.(i), !i.defaultPrevented && (a && console.log("onPointerDownOutside:", i.detail.originalEvent), s?.()));
  }
  function D(i) {
    const y = L(i.detail.originalEvent);
    c.isInBranch(y) || (t.onFocusOutside?.(i), t.onInteractOutside?.(i), !i.defaultPrevented && (a && console.log("onFocusOutside:", i.detail.originalEvent), s?.()));
  }
  function I(i) {
    c.isTopMost(e) && (t.onEscapeKeyDown?.(i), !i.defaultPrevented && s && (i.preventDefault(), s()));
  }
  function M(i) {
    if (!e) return !1;
    const y = typeof u == "function" ? u() : u, E = Array.isArray(y) ? y : [y], v = t.persistentElements?.map((m) => m()).filter(k);
    return v && E.push(...v), E.some((m) => g(m, i)) || c.isInNestedLayer(e, i);
  }
  const A = [
    o ? G(e, t.persistentElements) : void 0,
    $(e, I),
    N(e, { exclude: M, onFocusOutside: D, onPointerDownOutside: T, defer: t.defer })
  ];
  return () => {
    c.remove(e), x(), Y(e), A.forEach((i) => i?.());
  };
}
function se(e, t) {
  const { defer: r } = t, s = r ? z : (o) => o(), n = [];
  return n.push(
    s(() => {
      const o = C(e) ? e() : e;
      n.push(J(o, t));
    })
  ), () => {
    n.forEach((o) => o?.());
  };
}
export {
  se as t
};
