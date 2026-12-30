import { _ as V, aa as _, h as m, a9 as k, b as C, ab as $, ac as H } from "./zag-BR2RhAVd.js";
import { f as U, g as Y, i as X, h as q, a as z } from "./index-u7Z6bz2Z.js";
import { g as j, a as J, b as N, c as T, i as O } from "./tabbable-BUqO-96A.js";
import { r as Q } from "./raf-BdJpLtVt.js";
import { g as Z } from "./computed-style-DCZBjMBA.js";
import { b as tt, s as S } from "./overlay-myq9mmi2.js";
var y = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap(), E = {}, I = 0, W = (e) => e && (e.host || W(e.parentNode)), et = (e, s) => s.map((o) => {
  if (e.contains(o)) return o;
  const t = W(o);
  return t && e.contains(t) ? t : (console.error("[zag-js > ariaHidden] target", o, "in not contained inside", e, ". Doing nothing"), null);
}).filter((o) => !!o), st = /* @__PURE__ */ new Set(["script", "output", "status", "next-route-announcer"]), at = (e) => st.has(e.localName) || e.role === "status" || e.hasAttribute("aria-live") ? !0 : e.matches("[data-live-announcer]"), ot = (e, s) => {
  const { parentNode: o, markerName: t, controlAttribute: a, explicitBooleanValue: n, followControlledElements: i = !0 } = s, r = et(o, Array.isArray(e) ? e : [e]);
  E[t] || (E[t] = /* @__PURE__ */ new WeakMap());
  const u = E[t], c = [], l = /* @__PURE__ */ new Set(), f = new Set(r), p = (h) => {
    !h || l.has(h) || (l.add(h), p(h.parentNode));
  };
  r.forEach((h) => {
    p(h), i && V(h) && U(h, (b) => {
      p(b);
    });
  });
  const v = (h) => {
    !h || f.has(h) || Array.prototype.forEach.call(h.children, (b) => {
      if (l.has(b))
        v(b);
      else
        try {
          if (at(b)) return;
          const g = b.getAttribute(a), w = n ? g === "true" : g !== null && g !== "false", G = (y.get(b) || 0) + 1, R = (u.get(b) || 0) + 1;
          y.set(b, G), u.set(b, R), c.push(b), G === 1 && w && x.set(b, !0), R === 1 && b.setAttribute(t, ""), w || b.setAttribute(a, n ? "true" : "");
        } catch (g) {
          console.error("[zag-js > ariaHidden] cannot operate on ", b, g);
        }
    });
  };
  return v(o), l.clear(), I++, () => {
    c.forEach((h) => {
      const b = y.get(h) - 1, g = u.get(h) - 1;
      y.set(h, b), u.set(h, g), b || (x.has(h) || h.removeAttribute(a), x.delete(h)), g || h.removeAttribute(t);
    }), I--, I || (y = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap(), E = {});
  };
}, it = (e) => (Array.isArray(e) ? e[0] : e).ownerDocument.body, rt = (e, s = it(e), o = "data-aria-hidden", t = !0) => {
  if (s)
    return ot(e, {
      parentNode: s,
      markerName: o,
      controlAttribute: "aria-hidden",
      explicitBooleanValue: !0,
      followControlledElements: t
    });
}, nt = (e) => {
  const s = requestAnimationFrame(() => e());
  return () => cancelAnimationFrame(s);
};
function Tt(e, s = {}) {
  const { defer: o = !0 } = s, t = o ? nt : (n) => n(), a = [];
  return a.push(
    t(() => {
      const i = (typeof e == "function" ? e() : e).filter(Boolean);
      i.length !== 0 && a.push(rt(i));
    })
  ), () => {
    a.forEach((n) => n?.());
  };
}
var ct = Object.defineProperty, lt = (e, s, o) => s in e ? ct(e, s, { enumerable: !0, configurable: !0, writable: !0, value: o }) : e[s] = o, d = (e, s, o) => lt(e, typeof s != "symbol" ? s + "" : s, o), B = {
  activateTrap(e, s) {
    if (e.length > 0) {
      const t = e[e.length - 1];
      t !== s && t.pause();
    }
    const o = e.indexOf(s);
    o === -1 || e.splice(o, 1), e.push(s);
  },
  deactivateTrap(e, s) {
    const o = e.indexOf(s);
    o !== -1 && e.splice(o, 1), e.length > 0 && e[e.length - 1].unpause();
  }
}, ut = [], dt = class {
  constructor(e, s) {
    d(this, "trapStack"), d(this, "config"), d(this, "doc"), d(this, "state", {
      containers: [],
      containerGroups: [],
      tabbableGroups: [],
      nodeFocusedBeforeActivation: null,
      mostRecentlyFocusedNode: null,
      active: !1,
      paused: !1,
      delayInitialFocusTimer: void 0,
      recentNavEvent: void 0
    }), d(this, "portalContainers", /* @__PURE__ */ new Set()), d(this, "listenerCleanups", []), d(this, "handleFocus", (t) => {
      const a = C(t), n = this.findContainerIndex(a, t) >= 0;
      if (n || $(a))
        n && (this.state.mostRecentlyFocusedNode = a);
      else {
        t.stopImmediatePropagation();
        let i, r = !0;
        if (this.state.mostRecentlyFocusedNode)
          if (N(this.state.mostRecentlyFocusedNode) > 0) {
            const u = this.findContainerIndex(this.state.mostRecentlyFocusedNode), { tabbableNodes: c } = this.state.containerGroups[u];
            if (c.length > 0) {
              const l = c.findIndex((f) => f === this.state.mostRecentlyFocusedNode);
              l >= 0 && (this.config.isKeyForward(this.state.recentNavEvent) ? l + 1 < c.length && (i = c[l + 1], r = !1) : l - 1 >= 0 && (i = c[l - 1], r = !1));
            }
          } else
            this.state.containerGroups.some((u) => u.tabbableNodes.some((c) => N(c) > 0)) || (r = !1);
        else
          r = !1;
        r && (i = this.findNextNavNode({
          // move FROM the MRU node, not event-related node (which will be the node that is
          //  outside the trap causing the focus escape we're trying to fix)
          target: this.state.mostRecentlyFocusedNode,
          isBackward: this.config.isKeyBackward(this.state.recentNavEvent)
        })), i ? this.tryFocus(i) : this.tryFocus(this.state.mostRecentlyFocusedNode || this.getInitialFocusNode());
      }
      this.state.recentNavEvent = void 0;
    }), d(this, "handlePointerDown", (t) => {
      const a = C(t);
      if (!(this.findContainerIndex(a, t) >= 0)) {
        if (F(this.config.clickOutsideDeactivates, t)) {
          this.deactivate({ returnFocus: this.config.returnFocusOnDeactivate });
          return;
        }
        F(this.config.allowOutsideClick, t) || t.preventDefault();
      }
    }), d(this, "handleClick", (t) => {
      const a = C(t);
      this.findContainerIndex(a, t) >= 0 || F(this.config.clickOutsideDeactivates, t) || F(this.config.allowOutsideClick, t) || (t.preventDefault(), t.stopImmediatePropagation());
    }), d(this, "handleTabKey", (t) => {
      if (this.config.isKeyForward(t) || this.config.isKeyBackward(t)) {
        this.state.recentNavEvent = t;
        const a = this.config.isKeyBackward(t), n = this.findNextNavNode({ event: t, isBackward: a });
        if (!n) return;
        P(t) && t.preventDefault(), this.tryFocus(n);
      }
    }), d(this, "handleEscapeKey", (t) => {
      bt(t) && F(this.config.escapeDeactivates, t) !== !1 && (t.preventDefault(), this.deactivate());
    }), d(this, "_mutationObserver"), d(this, "setupMutationObserver", () => {
      const t = this.doc.defaultView || window;
      this._mutationObserver = new t.MutationObserver((a) => {
        a.some((r) => Array.from(r.removedNodes).some((c) => c === this.state.mostRecentlyFocusedNode)) && this.tryFocus(this.getInitialFocusNode()), a.some((r) => r.type === "attributes" && (r.attributeName === "aria-controls" || r.attributeName === "aria-expanded") ? !0 : r.type === "childList" && r.addedNodes.length > 0 ? Array.from(r.addedNodes).some((u) => {
          if (u.nodeType !== Node.ELEMENT_NODE) return !1;
          const c = u;
          return q(c) ? !0 : c.id && !this.state.containers.some((l) => l.contains(c)) ? z(c) : !1;
        }) : !1) && this.state.active && !this.state.paused && (this.updateTabbableNodes(), this.updatePortalContainers());
      });
    }), d(this, "updateObservedNodes", () => {
      this._mutationObserver?.disconnect(), this.state.active && !this.state.paused && (this.state.containers.map((t) => {
        this._mutationObserver?.observe(t, {
          subtree: !0,
          childList: !0,
          attributes: !0,
          attributeFilter: ["aria-controls", "aria-expanded"]
        });
      }), this.portalContainers.forEach((t) => {
        this.observePortalContainer(t);
      }));
    }), d(this, "getInitialFocusNode", () => {
      let t = this.getNodeForOption("initialFocus", { hasFallback: !0 });
      if (t === !1)
        return !1;
      if (t === void 0 || t && !O(t)) {
        const a = k(this.doc);
        if (a && this.findContainerIndex(a) >= 0)
          t = a;
        else {
          const n = this.state.tabbableGroups[0];
          t = n && n.firstTabbableNode || this.getNodeForOption("fallbackFocus");
        }
      } else t === null && (t = this.getNodeForOption("fallbackFocus"));
      if (!t)
        throw new Error("Your focus-trap needs to have at least one focusable element");
      if (t.isConnected || (t = this.getNodeForOption("fallbackFocus")), !t || !t.isConnected)
        throw new Error("Your focus-trap needs to have at least one focusable element");
      return t;
    }), d(this, "tryFocus", (t) => {
      if (t !== !1 && t !== k(this.doc)) {
        if (!t || !t.focus) {
          this.tryFocus(this.getInitialFocusNode());
          return;
        }
        t.focus({ preventScroll: !!this.config.preventScroll }), this.state.mostRecentlyFocusedNode = t, pt(t) && t.select();
      }
    }), d(this, "deactivate", (t) => {
      if (!this.state.active) return this;
      const a = {
        onDeactivate: this.config.onDeactivate,
        onPostDeactivate: this.config.onPostDeactivate,
        checkCanReturnFocus: this.config.checkCanReturnFocus,
        ...t
      };
      clearTimeout(this.state.delayInitialFocusTimer), this.state.delayInitialFocusTimer = void 0, this.removeListeners(), this.state.active = !1, this.state.paused = !1, this.updateObservedNodes(), B.deactivateTrap(this.trapStack, this), this.portalContainers.clear();
      const n = this.getOption(a, "onDeactivate"), i = this.getOption(a, "onPostDeactivate"), r = this.getOption(a, "checkCanReturnFocus"), u = this.getOption(a, "returnFocus", "returnFocusOnDeactivate");
      n?.();
      const c = () => {
        L(() => {
          if (u) {
            const l = this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation);
            this.tryFocus(l);
          }
          i?.();
        });
      };
      if (u && r) {
        const l = this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation);
        return r(l).then(c, c), this;
      }
      return c(), this;
    }), d(this, "pause", (t) => {
      if (this.state.paused || !this.state.active)
        return this;
      const a = this.getOption(t, "onPause"), n = this.getOption(t, "onPostPause");
      return this.state.paused = !0, a?.(), this.removeListeners(), this.updateObservedNodes(), n?.(), this;
    }), d(this, "unpause", (t) => {
      if (!this.state.paused || !this.state.active)
        return this;
      const a = this.getOption(t, "onUnpause"), n = this.getOption(t, "onPostUnpause");
      return this.state.paused = !1, a?.(), this.updateTabbableNodes(), this.addListeners(), this.updateObservedNodes(), n?.(), this;
    }), d(this, "updateContainerElements", (t) => (this.state.containers = Array.isArray(t) ? t.filter(Boolean) : [t].filter(Boolean), this.state.active && this.updateTabbableNodes(), this.updateObservedNodes(), this)), d(this, "getReturnFocusNode", (t) => {
      const a = this.getNodeForOption("setReturnFocus", {
        params: [t]
      });
      return a || (a === !1 ? !1 : t);
    }), d(this, "getOption", (t, a, n) => t && t[a] !== void 0 ? t[a] : (
      // @ts-expect-error
      this.config[n || a]
    )), d(this, "getNodeForOption", (t, { hasFallback: a = !1, params: n = [] } = {}) => {
      let i = this.config[t];
      if (typeof i == "function" && (i = i(...n)), i === !0 && (i = void 0), !i) {
        if (i === void 0 || i === !1)
          return i;
        throw new Error(`\`${t}\` was specified but was not a node, or did not return a node`);
      }
      let r = i;
      if (typeof i == "string") {
        try {
          r = this.doc.querySelector(i);
        } catch (u) {
          throw new Error(`\`${t}\` appears to be an invalid selector; error="${u.message}"`);
        }
        if (!r && !a)
          throw new Error(`\`${t}\` as selector refers to no known node`);
      }
      return r;
    }), d(this, "findNextNavNode", (t) => {
      const { event: a, isBackward: n = !1 } = t, i = t.target || C(a);
      this.updateTabbableNodes();
      let r = null;
      if (this.state.tabbableGroups.length > 0) {
        const u = this.findContainerIndex(i, a), c = u >= 0 ? this.state.containerGroups[u] : void 0;
        if (u < 0)
          n ? r = this.state.tabbableGroups[this.state.tabbableGroups.length - 1].lastTabbableNode : r = this.state.tabbableGroups[0].firstTabbableNode;
        else if (n) {
          let l = this.state.tabbableGroups.findIndex(
            ({ firstTabbableNode: f }) => i === f
          );
          if (l < 0 && (c?.container === i || O(i) && !T(i) && !c?.nextTabbableNode(i, !1)) && (l = u), l >= 0) {
            const f = l === 0 ? this.state.tabbableGroups.length - 1 : l - 1, p = this.state.tabbableGroups[f];
            r = N(i) >= 0 ? p.lastTabbableNode : p.lastDomTabbableNode;
          } else P(a) || (r = c?.nextTabbableNode(i, !1));
        } else {
          let l = this.state.tabbableGroups.findIndex(
            ({ lastTabbableNode: f }) => i === f
          );
          if (l < 0 && (c?.container === i || O(i) && !T(i) && !c?.nextTabbableNode(i)) && (l = u), l >= 0) {
            const f = l === this.state.tabbableGroups.length - 1 ? 0 : l + 1, p = this.state.tabbableGroups[f];
            r = N(i) >= 0 ? p.firstTabbableNode : p.firstDomTabbableNode;
          } else P(a) || (r = c?.nextTabbableNode(i));
        }
      } else
        r = this.getNodeForOption("fallbackFocus");
      return r;
    }), this.trapStack = s.trapStack || ut;
    const o = {
      returnFocusOnDeactivate: !0,
      escapeDeactivates: !0,
      delayInitialFocus: !0,
      followControlledElements: !0,
      isKeyForward: ht,
      isKeyBackward: ft,
      ...s
    };
    this.doc = o.document || _(Array.isArray(e) ? e[0] : e), this.config = o, this.updateContainerElements(e), this.setupMutationObserver();
  }
  addPortalContainer(e) {
    const s = e.parentElement;
    s && !this.portalContainers.has(s) && (this.portalContainers.add(s), this.state.active && !this.state.paused && this.observePortalContainer(s));
  }
  observePortalContainer(e) {
    this._mutationObserver?.observe(e, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["aria-controls", "aria-expanded"]
    });
  }
  updatePortalContainers() {
    this.config.followControlledElements && this.state.containers.forEach((e) => {
      Y(e).forEach((o) => {
        this.addPortalContainer(o);
      });
    });
  }
  get active() {
    return this.state.active;
  }
  get paused() {
    return this.state.paused;
  }
  findContainerIndex(e, s) {
    const o = typeof s?.composedPath == "function" ? s.composedPath() : void 0;
    return this.state.containerGroups.findIndex(
      ({ container: t, tabbableNodes: a }) => t.contains(e) || o?.includes(t) || a.find((n) => n === e) || this.isControlledElement(t, e)
    );
  }
  isControlledElement(e, s) {
    return this.config.followControlledElements ? X(e, s) : !1;
  }
  updateTabbableNodes() {
    if (this.state.containerGroups = this.state.containers.map((e) => {
      const s = j(e, { getShadowRoot: this.config.getShadowRoot }), o = J(e, { getShadowRoot: this.config.getShadowRoot }), t = s[0], a = s[s.length - 1], n = t, i = a;
      let r = !1;
      for (let c = 0; c < s.length; c++)
        if (N(s[c]) > 0) {
          r = !0;
          break;
        }
      function u(c, l = !0) {
        const f = s.indexOf(c);
        if (f >= 0)
          return s[f + (l ? 1 : -1)];
        const p = o.indexOf(c);
        if (!(p < 0)) {
          if (l) {
            for (let v = p + 1; v < o.length; v++)
              if (T(o[v])) return o[v];
          } else
            for (let v = p - 1; v >= 0; v--)
              if (T(o[v])) return o[v];
        }
      }
      return {
        container: e,
        tabbableNodes: s,
        focusableNodes: o,
        posTabIndexesFound: r,
        firstTabbableNode: t,
        lastTabbableNode: a,
        firstDomTabbableNode: n,
        lastDomTabbableNode: i,
        nextTabbableNode: u
      };
    }), this.state.tabbableGroups = this.state.containerGroups.filter((e) => e.tabbableNodes.length > 0), this.state.tabbableGroups.length <= 0 && !this.getNodeForOption("fallbackFocus"))
      throw new Error(
        "Your focus-trap must have at least one container with at least one tabbable node in it at all times"
      );
    if (this.state.containerGroups.find((e) => e.posTabIndexesFound) && this.state.containerGroups.length > 1)
      throw new Error(
        "At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps."
      );
  }
  addListeners() {
    if (this.state.active)
      return B.activateTrap(this.trapStack, this), this.state.delayInitialFocusTimer = this.config.delayInitialFocus ? L(() => {
        this.tryFocus(this.getInitialFocusNode());
      }) : this.tryFocus(this.getInitialFocusNode()), this.listenerCleanups.push(
        m(this.doc, "focusin", this.handleFocus, !0),
        m(this.doc, "mousedown", this.handlePointerDown, { capture: !0, passive: !1 }),
        m(this.doc, "touchstart", this.handlePointerDown, { capture: !0, passive: !1 }),
        m(this.doc, "click", this.handleClick, { capture: !0, passive: !1 }),
        m(this.doc, "keydown", this.handleTabKey, { capture: !0, passive: !1 }),
        m(this.doc, "keydown", this.handleEscapeKey)
      ), this;
  }
  removeListeners() {
    if (this.state.active)
      return this.listenerCleanups.forEach((e) => e()), this.listenerCleanups = [], this;
  }
  activate(e) {
    if (this.state.active)
      return this;
    const s = this.getOption(e, "onActivate"), o = this.getOption(e, "onPostActivate"), t = this.getOption(e, "checkCanFocusTrap");
    t || this.updateTabbableNodes(), this.state.active = !0, this.state.paused = !1, this.state.nodeFocusedBeforeActivation = k(this.doc), s?.();
    const a = () => {
      t && this.updateTabbableNodes(), this.addListeners(), this.updateObservedNodes(), o?.();
    };
    return t ? (t(this.state.containers.concat()).then(a, a), this) : (a(), this);
  }
}, D = (e) => e?.type === "keydown", P = (e) => D(e) && e?.key === "Tab", ht = (e) => D(e) && e.key === "Tab" && !e?.shiftKey, ft = (e) => D(e) && e.key === "Tab" && e?.shiftKey, F = (e, ...s) => typeof e == "function" ? e(...s) : e, bt = (e) => !e.isComposing && e.key === "Escape", L = (e) => setTimeout(e, 0), pt = (e) => e.localName === "input" && "select" in e && typeof e.select == "function";
function xt(e, s = {}) {
  let o;
  const t = Q(() => {
    const n = (Array.isArray(e) ? e : [e]).map((r) => typeof r == "function" ? r() : r).filter((r) => r != null);
    if (n.length === 0) return;
    const i = n[0];
    o = new dt(n, {
      escapeDeactivates: !1,
      allowOutsideClick: !0,
      preventScroll: !0,
      returnFocusOnDeactivate: !0,
      delayInitialFocus: !1,
      fallbackFocus: i,
      ...s,
      document: _(i)
    });
    try {
      o.activate();
    } catch {
    }
  });
  return function() {
    o?.deactivate(), t();
  };
}
var M = "data-scroll-lock", A = /* @__PURE__ */ new WeakMap();
function vt(e) {
  const s = e.getBoundingClientRect().left;
  return Math.round(s) + e.scrollLeft ? "paddingLeft" : "paddingRight";
}
function K(e) {
  const o = Z(e)?.scrollbarGutter;
  return o === "stable" || o?.startsWith("stable ") === !0;
}
function gt(e) {
  const s = e.defaultView ?? window, { documentElement: o, body: t } = e, a = K(o) || K(t), n = s.innerWidth - o.clientWidth;
  t.setAttribute(M, "");
  const i = () => tt(o, "--scrollbar-width", `${n}px`), r = vt(o), u = () => {
    const f = {
      overflow: "hidden"
    };
    return !a && n > 0 && (f[r] = `${n}px`), S(t, f);
  }, c = () => {
    const { scrollX: f, scrollY: p, visualViewport: v } = s, h = v?.offsetLeft ?? 0, b = v?.offsetTop ?? 0, g = {
      position: "fixed",
      overflow: "hidden",
      top: `${-(p - Math.floor(b))}px`,
      left: `${-(f - Math.floor(h))}px`,
      right: "0"
    };
    !a && n > 0 && (g[r] = `${n}px`);
    const w = S(t, g);
    return () => {
      w?.(), s.scrollTo({ left: f, top: p, behavior: "instant" });
    };
  }, l = [i(), H() ? c() : u()];
  return () => {
    l.forEach((f) => f?.()), t.removeAttribute(M);
  };
}
function Et(e) {
  const s = e ?? document;
  let o = A.get(s);
  o || (o = { count: 0, cleanup: gt(s) }, A.set(s, o)), o.count++;
  const t = o;
  let a = !1;
  return () => {
    a || (a = !0, t.count--, t.count === 0 && (t.cleanup(), A.delete(s)));
  };
}
export {
  Tt as a,
  Et as p,
  xt as t
};
