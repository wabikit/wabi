import { p as b, r as it } from "./part-Ca4hmpof.js";
import { c as st } from "./context-slu4oFtD.js";
import { a as lt, c as ct } from "./icons-Bx1xs5JG.js";
import { c as gt, d as N, g as ut, a as dt, t as pt, i as ft, b as X, e as K, f as Pt, p as St, n as yt, h as w, j as ht, r as mt, u as vt, k as Tt, l as Et, m as At, o as xt } from "./zag-BFzdLU3K.js";
import { f as Rt, g as bt, h as It, r as z, d as Ct, c as Dt, w as k, u as R, o as B, a as D, e as q, F as j, i as Z, j as Gt, t as Nt } from "./mount-glLbWEOJ.js";
import { g as $ } from "./computed-style-Cnt_NKQF.js";
import { q as kt } from "./query-Z7RvwDG0.js";
import { g as Lt, i as wt } from "./tabbable-B1OfUkl5.js";
import { r as M } from "./raf-BdJpLtVt.js";
import { c as W } from "./number-Dc8z7wwU.js";
import { t as Mt } from "./pointer-move-BMCoMyKv.js";
import { r as J } from "./resize-observer--mxO8ivv.js";
function Ot(t) {
  const e = t.getBoundingClientRect(), o = t.offsetWidth, r = t.offsetHeight, n = Math.round(e.width) !== o || Math.round(e.height) !== r;
  let a = n ? Math.round(e.width) / o : 1, i = n ? Math.round(e.height) / r : 1;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), { x: a, y: i };
}
var Vt = gt("carousel").parts(
  "root",
  "itemGroup",
  "item",
  "control",
  "nextTrigger",
  "prevTrigger",
  "indicatorGroup",
  "indicator",
  "autoplayTrigger",
  "progressText"
), T = Vt.build(), Ut = (t) => t.ids?.root ?? `carousel:${t.id}`, Ht = (t, e) => t.ids?.item?.(e) ?? `carousel:${t.id}:item:${e}`, V = (t) => t.ids?.itemGroup ?? `carousel:${t.id}:item-group`, Bt = (t) => t.ids?.nextTrigger ?? `carousel:${t.id}:next-trigger`, _t = (t) => t.ids?.prevTrigger ?? `carousel:${t.id}:prev-trigger`, Ft = (t) => t.ids?.indicatorGroup ?? `carousel:${t.id}:indicator-group`, et = (t, e) => t.ids?.indicator?.(e) ?? `carousel:${t.id}:indicator:${e}`, f = (t) => t.getById(V(t)), Q = (t) => kt(f(t), "[data-part=item]"), zt = (t, e) => t.getById(et(t, e)), tt = (t) => {
  const e = f(t);
  if (!e) return;
  const o = Lt(e);
  e.setAttribute("tabindex", o.length > 0 ? "-1" : "0");
};
function Wt(t, e) {
  const { state: o, context: r, computed: n, send: a, scope: i, prop: s } = t, c = o.matches("autoplay"), u = o.matches("dragging"), g = n("canScrollNext"), P = n("canScrollPrev"), p = n("isHorizontal"), G = s("autoSize"), y = Array.from(r.get("pageSnapPoints")), U = r.get("page"), h = y.length ? W(U, 0, y.length - 1) : 0, E = s("slidesPerPage"), L = s("padding"), m = s("translations");
  return {
    isPlaying: c,
    isDragging: u,
    page: h,
    pageSnapPoints: y,
    canScrollNext: g,
    canScrollPrev: P,
    getProgress() {
      return h / y.length;
    },
    getProgressText() {
      const l = { page: h + 1, totalPages: y.length };
      return m.progressText?.(l) ?? "";
    },
    scrollToIndex(l, d) {
      a({ type: "INDEX.SET", index: l, instant: d });
    },
    scrollTo(l, d) {
      a({ type: "PAGE.SET", index: l, instant: d });
    },
    scrollNext(l) {
      a({ type: "PAGE.NEXT", instant: l });
    },
    scrollPrev(l) {
      a({ type: "PAGE.PREV", instant: l });
    },
    play() {
      a({ type: "AUTOPLAY.START" });
    },
    pause() {
      a({ type: "AUTOPLAY.PAUSE" });
    },
    isInView(l) {
      return Array.from(r.get("slidesInView")).includes(l);
    },
    refresh() {
      a({ type: "SNAP.REFRESH" });
    },
    getRootProps() {
      return e.element({
        ...T.root.attrs,
        id: Ut(i),
        role: "region",
        "aria-roledescription": "carousel",
        "data-orientation": s("orientation"),
        dir: s("dir"),
        style: {
          "--slides-per-page": E,
          "--slide-spacing": s("spacing"),
          "--slide-item-size": G ? "auto" : "calc(100% / var(--slides-per-page) - var(--slide-spacing) * (var(--slides-per-page) - 1) / var(--slides-per-page))"
        }
      });
    },
    getItemGroupProps() {
      return e.element({
        ...T.itemGroup.attrs,
        id: V(i),
        "data-orientation": s("orientation"),
        "data-dragging": N(u),
        dir: s("dir"),
        "aria-live": c ? "off" : "polite",
        onFocus(l) {
          K(l.currentTarget, X(l)) && a({ type: "VIEWPORT.FOCUS" });
        },
        onBlur(l) {
          K(l.currentTarget, l.relatedTarget) || a({ type: "VIEWPORT.BLUR" });
        },
        onMouseDown(l) {
          if (l.defaultPrevented || !s("allowMouseDrag") || !ft(l)) return;
          const d = X(l);
          wt(d) && d !== l.currentTarget || (l.preventDefault(), a({ type: "DRAGGING.START" }));
        },
        onWheel: pt((l) => {
          const d = s("orientation") === "horizontal" ? "deltaX" : "deltaY";
          l[d] < 0 && !n("canScrollPrev") || l[d] > 0 && !n("canScrollNext") || a({ type: "USER.SCROLL" });
        }, 150),
        onTouchStart() {
          a({ type: "USER.SCROLL" });
        },
        style: {
          display: G ? "flex" : "grid",
          gap: "var(--slide-spacing)",
          scrollSnapType: [p ? "x" : "y", s("snapType")].join(" "),
          gridAutoFlow: p ? "column" : "row",
          scrollbarWidth: "none",
          overscrollBehaviorX: "contain",
          [p ? "gridAutoColumns" : "gridAutoRows"]: G ? void 0 : "var(--slide-item-size)",
          [p ? "scrollPaddingInline" : "scrollPaddingBlock"]: L,
          [p ? "paddingInline" : "paddingBlock"]: L,
          [p ? "overflowX" : "overflowY"]: "auto"
        }
      });
    },
    getItemProps(l) {
      const d = r.get("slidesInView").includes(l.index);
      return e.element({
        ...T.item.attrs,
        id: Ht(i, l.index),
        dir: s("dir"),
        role: "group",
        "data-index": l.index,
        "data-inview": N(d),
        "aria-roledescription": "slide",
        "data-orientation": s("orientation"),
        "aria-label": m.item(l.index, s("slideCount")),
        "aria-hidden": dt(!d),
        style: {
          flex: "0 0 auto",
          [p ? "maxWidth" : "maxHeight"]: "100%",
          scrollSnapAlign: (() => {
            const v = l.snapAlign ?? "start", A = s("slidesPerMove"), x = A === "auto" ? Math.floor(s("slidesPerPage")) : A;
            return (l.index + x) % x === 0 ? v : void 0;
          })()
        }
      });
    },
    getControlProps() {
      return e.element({
        ...T.control.attrs,
        "data-orientation": s("orientation")
      });
    },
    getPrevTriggerProps() {
      return e.button({
        ...T.prevTrigger.attrs,
        id: _t(i),
        type: "button",
        disabled: !P,
        dir: s("dir"),
        "aria-label": m.prevTrigger,
        "data-orientation": s("orientation"),
        "aria-controls": V(i),
        onClick(l) {
          l.defaultPrevented || a({ type: "PAGE.PREV", src: "trigger" });
        }
      });
    },
    getNextTriggerProps() {
      return e.button({
        ...T.nextTrigger.attrs,
        dir: s("dir"),
        id: Bt(i),
        type: "button",
        "aria-label": m.nextTrigger,
        "data-orientation": s("orientation"),
        "aria-controls": V(i),
        disabled: !g,
        onClick(l) {
          l.defaultPrevented || a({ type: "PAGE.NEXT", src: "trigger" });
        }
      });
    },
    getIndicatorGroupProps() {
      return e.element({
        ...T.indicatorGroup.attrs,
        dir: s("dir"),
        id: Ft(i),
        "data-orientation": s("orientation"),
        onKeyDown(l) {
          if (l.defaultPrevented) return;
          const d = "indicator", v = {
            ArrowDown(S) {
              p || (a({ type: "PAGE.NEXT", src: d }), S.preventDefault());
            },
            ArrowUp(S) {
              p || (a({ type: "PAGE.PREV", src: d }), S.preventDefault());
            },
            ArrowRight(S) {
              p && (a({ type: "PAGE.NEXT", src: d }), S.preventDefault());
            },
            ArrowLeft(S) {
              p && (a({ type: "PAGE.PREV", src: d }), S.preventDefault());
            },
            Home(S) {
              a({ type: "PAGE.SET", index: 0, src: d }), S.preventDefault();
            },
            End(S) {
              a({ type: "PAGE.SET", index: y.length - 1, src: d }), S.preventDefault();
            }
          }, A = ut(l, {
            dir: s("dir"),
            orientation: s("orientation")
          }), x = v[A];
          x?.(l);
        }
      });
    },
    getIndicatorProps(l) {
      return e.button({
        ...T.indicator.attrs,
        dir: s("dir"),
        id: et(i, l.index),
        type: "button",
        "data-orientation": s("orientation"),
        "data-index": l.index,
        "data-readonly": N(l.readOnly),
        "data-current": N(l.index === h),
        "aria-label": m.indicator(l.index),
        onClick(d) {
          d.defaultPrevented || l.readOnly || a({ type: "PAGE.SET", index: l.index, src: "indicator" });
        }
      });
    },
    getAutoplayTriggerProps() {
      return e.button({
        ...T.autoplayTrigger.attrs,
        type: "button",
        "data-orientation": s("orientation"),
        "data-pressed": N(c),
        "aria-label": c ? m.autoplayStop : m.autoplayStart,
        onClick(l) {
          l.defaultPrevented || a({ type: c ? "AUTOPLAY.PAUSE" : "AUTOPLAY.START" });
        }
      });
    },
    getProgressTextProps() {
      return e.element({
        ...T.progressText.attrs
      });
    }
  };
}
var Y = (t) => $(t).direction, O = (t, e) => {
  let o = parseFloat(t);
  return /%/.test(t) && (o /= 100, o *= e), Number.isNaN(o) ? 0 : o;
};
function rt(t) {
  const e = $(t), o = t.offsetWidth, r = t.offsetHeight;
  let n = e.getPropertyValue("scroll-padding-left").replace("auto", "0px"), a = e.getPropertyValue("scroll-padding-top").replace("auto", "0px"), i = e.getPropertyValue("scroll-padding-right").replace("auto", "0px"), s = e.getPropertyValue("scroll-padding-bottom").replace("auto", "0px"), c = O(n, o), u = O(a, r), g = O(i, o), P = O(s, r);
  return {
    x: { before: c, after: g },
    y: { before: u, after: P }
  };
}
function $t(t, e, o = "both") {
  return o === "x" && t.right >= e.left && t.left <= e.right || o === "y" && t.bottom >= e.top && t.top <= e.bottom || o === "both" && t.right >= e.left && t.left <= e.right && t.bottom >= e.top && t.top <= e.bottom;
}
function ot(t) {
  let e = [];
  for (const o of t.children)
    e = e.concat(o, ot(o));
  return e;
}
function at(t, e = !1) {
  const o = t.getBoundingClientRect(), n = Y(t) === "rtl", a = Ot(t), i = {
    x: { start: [], center: [], end: [] },
    y: { start: [], center: [], end: [] }
  }, s = e ? ot(t) : t.children;
  for (const c of ["x", "y"]) {
    const u = c === "x" ? "y" : "x", g = c === "x" ? "left" : "top", P = c === "x" ? "right" : "bottom", p = c === "x" ? "width" : "height", G = c === "x" ? "scrollLeft" : "scrollTop", y = c === "x" ? a.x : a.y, U = n && c === "x";
    for (const h of s) {
      const E = h.getBoundingClientRect();
      if (!$t(o, E, u))
        continue;
      const L = $(h);
      let [m, l] = L.getPropertyValue("scroll-snap-align").split(" ");
      typeof l > "u" && (l = m);
      const d = c === "x" ? l : m;
      let v, A, x;
      if (U) {
        const S = Math.abs(t[G]), H = (o[P] - E[P]) / y + S;
        v = H, A = H + E[p] / y, x = H + E[p] / (2 * y);
      } else
        v = (E[g] - o[g]) / y + t[G], A = v + E[p] / y, x = v + E[p] / (2 * y);
      switch (d) {
        case "none":
          break;
        case "start":
          i[c].start.push({ node: h, position: v });
          break;
        case "center":
          i[c].center.push({ node: h, position: x });
          break;
        case "end":
          i[c].end.push({ node: h, position: A });
          break;
      }
    }
  }
  return i;
}
function Yt(t) {
  const e = Y(t), o = rt(t), r = at(t), n = t.offsetWidth, a = t.offsetHeight, i = {
    x: t.scrollWidth - t.offsetWidth,
    y: t.scrollHeight - t.offsetHeight
  }, s = e === "rtl", c = s && t.scrollLeft <= 0;
  let u;
  return s ? (u = _(
    [
      ...r.x.start.map((g) => g.position - o.x.after),
      ...r.x.center.map((g) => g.position - n / 2),
      ...r.x.end.map((g) => g.position - n + o.x.before)
    ].map(F(0, i.x))
  ), c && (u = u.map((g) => -g))) : u = _(
    [
      ...r.x.start.map((g) => g.position - o.x.before),
      ...r.x.center.map((g) => g.position - n / 2),
      ...r.x.end.map((g) => g.position - n + o.x.after)
    ].map(F(0, i.x))
  ), {
    x: u,
    y: _(
      [
        ...r.y.start.map((g) => g.position - o.y.before),
        ...r.y.center.map((g) => g.position - a / 2),
        ...r.y.end.map((g) => g.position - a + o.y.after)
      ].map(F(0, i.y))
    )
  };
}
function Xt(t, e, o) {
  const r = Y(t), n = rt(t), a = at(t), i = [...a[e].start, ...a[e].center, ...a[e].end], s = r === "rtl", c = s && e === "x" && t.scrollLeft <= 0;
  for (const u of i)
    if (o(u.node)) {
      let g;
      return e === "x" && s ? (g = u.position - n.x.after, c && (g = -g)) : g = u.position - (e === "x" ? n.x.before : n.y.before), g;
    }
}
var _ = (t) => [...new Set(t)], F = (t, e) => (o) => Math.max(t, Math.min(e, o)), Kt = 1, qt = Pt({
  props({ props: t }) {
    return At(t, ["slideCount"], "carousel"), {
      dir: "ltr",
      defaultPage: 0,
      orientation: "horizontal",
      snapType: "mandatory",
      loop: !!t.autoplay,
      slidesPerPage: 1,
      slidesPerMove: "auto",
      spacing: "0px",
      autoplay: !1,
      allowMouseDrag: !1,
      inViewThreshold: 0.6,
      autoSize: !1,
      ...t,
      translations: {
        nextTrigger: "Next slide",
        prevTrigger: "Previous slide",
        indicator: (e) => `Go to slide ${e + 1}`,
        item: (e, o) => `${e + 1} of ${o}`,
        autoplayStart: "Start slide rotation",
        autoplayStop: "Stop slide rotation",
        progressText: ({ page: e, totalPages: o }) => `${e} / ${o}`,
        ...t.translations
      }
    };
  },
  refs() {
    return {
      timeoutRef: void 0
    };
  },
  initialState({ prop: t }) {
    return t("autoplay") ? "autoplay" : "idle";
  },
  context({ prop: t, bindable: e, getContext: o }) {
    return {
      page: e(() => ({
        defaultValue: t("defaultPage"),
        value: t("page"),
        onChange(r) {
          const a = o().get("pageSnapPoints");
          t("onPageChange")?.({ page: r, pageSnapPoint: a[r] });
        }
      })),
      pageSnapPoints: e(() => ({
        defaultValue: t("autoSize") ? Array.from({ length: t("slideCount") }, (r, n) => n) : jt(t("slideCount"), t("slidesPerMove"), t("slidesPerPage"))
      })),
      slidesInView: e(() => ({
        defaultValue: []
      }))
    };
  },
  computed: {
    isRtl: ({ prop: t }) => t("dir") === "rtl",
    isHorizontal: ({ prop: t }) => t("orientation") === "horizontal",
    canScrollNext: ({ prop: t, context: e }) => t("loop") || e.get("page") < e.get("pageSnapPoints").length - 1,
    canScrollPrev: ({ prop: t, context: e }) => t("loop") || e.get("page") > 0,
    autoplayInterval: ({ prop: t }) => {
      const e = t("autoplay");
      return Et(e) ? e.delay : 4e3;
    }
  },
  watch({ track: t, action: e, context: o, prop: r, send: n }) {
    t([() => r("slidesPerPage"), () => r("slidesPerMove")], () => {
      e(["setSnapPoints"]);
    }), t([() => o.get("page")], () => {
      e(["scrollToPage", "focusIndicatorEl"]);
    }), t([() => r("orientation"), () => r("autoSize"), () => r("dir")], () => {
      e(["setSnapPoints", "scrollToPage"]);
    }), t([() => r("slideCount")], () => {
      n({ type: "SNAP.REFRESH", src: "slide.count" });
    }), t([() => !!r("autoplay")], () => {
      n({ type: r("autoplay") ? "AUTOPLAY.START" : "AUTOPLAY.PAUSE", src: "autoplay.prop.change" });
    });
  },
  on: {
    "PAGE.NEXT": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setNextPage"]
    },
    "PAGE.PREV": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setPrevPage"]
    },
    "PAGE.SET": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setPage"]
    },
    "INDEX.SET": {
      target: "idle",
      actions: ["clearScrollEndTimer", "setMatchingPage"]
    },
    "SNAP.REFRESH": {
      actions: ["setSnapPoints", "scrollToPageIfDrifted"]
    },
    "PAGE.SCROLL": {
      actions: ["scrollToPage"]
    }
  },
  effects: ["trackSlideMutation", "trackSlideIntersections", "trackSlideResize"],
  entry: ["setSnapPoints", "setPage"],
  exit: ["clearScrollEndTimer"],
  states: {
    idle: {
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeDragStart"]
        },
        "AUTOPLAY.START": {
          target: "autoplay",
          actions: ["invokeAutoplayStart"]
        },
        "USER.SCROLL": {
          target: "userScroll"
        },
        "VIEWPORT.FOCUS": {
          target: "focus"
        }
      }
    },
    focus: {
      effects: ["trackKeyboardScroll"],
      on: {
        "VIEWPORT.BLUR": {
          target: "idle"
        },
        "PAGE.NEXT": {
          actions: ["clearScrollEndTimer", "setNextPage"]
        },
        "PAGE.PREV": {
          actions: ["clearScrollEndTimer", "setPrevPage"]
        },
        "PAGE.SET": {
          actions: ["clearScrollEndTimer", "setPage"]
        },
        "INDEX.SET": {
          actions: ["clearScrollEndTimer", "setMatchingPage"]
        },
        "USER.SCROLL": {
          target: "userScroll"
        }
      }
    },
    dragging: {
      effects: ["trackPointerMove"],
      entry: ["disableScrollSnap"],
      on: {
        DRAGGING: {
          actions: ["scrollSlides", "invokeDragging"]
        },
        "DRAGGING.END": {
          target: "settling",
          actions: ["endDragging"]
        }
      }
    },
    settling: {
      effects: ["trackSettlingScroll"],
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["clearScrollEndTimer", "invokeDragStart"]
        },
        "SCROLL.END": [
          {
            guard: "isFocused",
            target: "focus",
            actions: ["clearScrollEndTimer", "setClosestPage", "invokeDraggingEnd"]
          },
          {
            target: "idle",
            actions: ["clearScrollEndTimer", "setClosestPage", "invokeDraggingEnd"]
          }
        ]
      }
    },
    userScroll: {
      effects: ["trackScroll"],
      on: {
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeDragStart"]
        },
        "SCROLL.END": [
          {
            guard: "isFocused",
            target: "focus",
            actions: ["setClosestPage"]
          },
          {
            target: "idle",
            actions: ["setClosestPage"]
          }
        ]
      }
    },
    autoplay: {
      effects: ["trackDocumentVisibility", "trackScroll", "autoUpdateSlide"],
      exit: ["invokeAutoplayEnd"],
      on: {
        "AUTOPLAY.TICK": {
          actions: ["setNextPage", "invokeAutoplay"]
        },
        "DRAGGING.START": {
          target: "dragging",
          actions: ["invokeDragStart"]
        },
        "AUTOPLAY.PAUSE": {
          target: "idle"
        }
      }
    }
  },
  implementations: {
    guards: {
      isFocused: ({ scope: t }) => t.isActiveElement(f(t))
    },
    effects: {
      autoUpdateSlide({ computed: t, send: e }) {
        const o = setInterval(() => {
          e({
            type: t("canScrollNext") ? "AUTOPLAY.TICK" : "AUTOPLAY.PAUSE",
            src: "autoplay.interval"
          });
        }, t("autoplayInterval"));
        return () => clearInterval(o);
      },
      trackSlideMutation({ scope: t, send: e }) {
        const o = f(t);
        if (!o) return;
        const r = t.getWin(), n = new r.MutationObserver(() => {
          e({ type: "SNAP.REFRESH", src: "slide.mutation" }), tt(t);
        });
        return tt(t), n.observe(o, { childList: !0, subtree: !0 }), () => n.disconnect();
      },
      trackSlideResize({ scope: t, send: e }) {
        const o = f(t);
        if (!o) return;
        const r = () => {
          e({ type: "SNAP.REFRESH", src: "slide.resize" });
        };
        M(() => {
          r(), M(() => {
            e({ type: "PAGE.SCROLL", instant: !0 });
          });
        });
        const n = Q(t);
        n.forEach(r);
        const a = [
          J.observe(o, r),
          ...n.map((i) => J.observe(i, r))
        ];
        return Tt(...a);
      },
      trackSlideIntersections({ scope: t, prop: e, context: o }) {
        const r = f(t), n = t.getWin(), a = new n.IntersectionObserver(
          (i) => {
            const s = i.reduce((c, u) => {
              const g = u.target, P = Number(g.dataset.index ?? "-1");
              return P == null || Number.isNaN(P) || P === -1 ? c : u.isIntersecting ? ht(c, P) : mt(c, P);
            }, o.get("slidesInView"));
            o.set("slidesInView", vt(s));
          },
          {
            root: r,
            threshold: e("inViewThreshold")
          }
        );
        return Q(t).forEach((i) => a.observe(i)), () => a.disconnect();
      },
      trackScroll({ send: t, refs: e, scope: o }) {
        const r = f(o);
        return r ? w(r, "scroll", () => {
          clearTimeout(e.get("timeoutRef")), e.set("timeoutRef", void 0), e.set(
            "timeoutRef",
            setTimeout(() => {
              t({ type: "SCROLL.END" });
            }, 150)
          );
        }, { passive: !0 }) : void 0;
      },
      trackSettlingScroll({ send: t, refs: e, scope: o }) {
        const r = f(o);
        if (!r) return;
        const n = () => {
          clearTimeout(e.get("timeoutRef")), e.set("timeoutRef", void 0), e.set(
            "timeoutRef",
            setTimeout(() => {
              t({ type: "SCROLL.END" });
            }, 200)
          );
        };
        n();
        const i = w(r, "scroll", () => {
          n();
        }, { passive: !0 });
        return () => {
          i(), clearTimeout(e.get("timeoutRef")), e.set("timeoutRef", void 0);
        };
      },
      trackDocumentVisibility({ scope: t, send: e }) {
        const o = t.getDoc();
        return w(o, "visibilitychange", () => {
          o.visibilityState !== "visible" && e({ type: "AUTOPLAY.PAUSE", src: "doc.hidden" });
        });
      },
      trackPointerMove({ scope: t, send: e }) {
        const o = t.getDoc();
        return Mt(o, {
          onPointerMove({ event: r }) {
            e({ type: "DRAGGING", left: -r.movementX, top: -r.movementY });
          },
          onPointerUp() {
            e({ type: "DRAGGING.END" });
          }
        });
      },
      trackKeyboardScroll({ scope: t, send: e, context: o }) {
        const r = t.getWin();
        return w(r, "keydown", (a) => {
          switch (a.key) {
            case "ArrowRight":
              a.preventDefault(), e({ type: "PAGE.NEXT" });
              break;
            case "ArrowLeft":
              a.preventDefault(), e({ type: "PAGE.PREV" });
              break;
            case "Home":
              a.preventDefault(), e({ type: "PAGE.SET", index: 0 });
              break;
            case "End":
              a.preventDefault(), e({ type: "PAGE.SET", index: o.get("pageSnapPoints").length - 1 });
          }
        }, { capture: !0 });
      }
    },
    actions: {
      clearScrollEndTimer({ refs: t }) {
        t.get("timeoutRef") != null && (clearTimeout(t.get("timeoutRef")), t.set("timeoutRef", void 0));
      },
      scrollToPage({ context: t, event: e, scope: o, computed: r, flush: n }) {
        const a = e.instant ? "instant" : "smooth", i = W(e.index ?? t.get("page"), 0, t.get("pageSnapPoints").length - 1), s = f(o);
        if (!s) return;
        const c = r("isHorizontal") ? "left" : "top";
        n(() => {
          s.scrollTo({ [c]: t.get("pageSnapPoints")[i], behavior: a });
        });
      },
      scrollToPageIfDrifted({ context: t, scope: e, computed: o }) {
        const r = f(e);
        if (!r) return;
        const n = t.get("pageSnapPoints")[t.get("page")];
        if (n == null) return;
        const a = o("isHorizontal") ? r.scrollLeft : r.scrollTop;
        if (Math.abs(a - n) <= Kt) return;
        const i = o("isHorizontal") ? "left" : "top";
        r.scrollTo({ [i]: n, behavior: "instant" });
      },
      setClosestPage({ context: t, scope: e, computed: o }) {
        const r = f(e);
        if (!r) return;
        const n = o("isHorizontal") ? r.scrollLeft : r.scrollTop, a = t.get("pageSnapPoints");
        if (!a.length) return;
        const i = a.reduce((s, c, u) => {
          const g = Math.abs(c - n), P = Math.abs(a[s] - n);
          return g < P ? u : s;
        }, 0);
        t.set("page", i);
      },
      setNextPage({ context: t, prop: e, state: o }) {
        const r = o.matches("autoplay") || e("loop"), n = yt(t.get("pageSnapPoints"), t.get("page"), { loop: r });
        t.set("page", n);
      },
      setPrevPage({ context: t, prop: e, state: o }) {
        const r = o.matches("autoplay") || e("loop"), n = St(t.get("pageSnapPoints"), t.get("page"), { loop: r });
        t.set("page", n);
      },
      setMatchingPage({ context: t, event: e, computed: o, scope: r }) {
        const n = f(r);
        if (!n) return;
        const a = Xt(
          n,
          o("isHorizontal") ? "x" : "y",
          (s) => s.dataset.index === e.index.toString()
        );
        if (a == null) return;
        const i = t.get("pageSnapPoints").findIndex((s) => Math.abs(s - a) < 1);
        t.set("page", i);
      },
      setPage({ context: t, event: e }) {
        const o = e.index ?? t.get("page");
        t.set("page", o);
      },
      setSnapPoints({ context: t, computed: e, scope: o }) {
        const r = f(o);
        if (!r) return;
        const n = Yt(r), a = e("isHorizontal") ? n.x : n.y;
        if (t.set("pageSnapPoints", a), !a.length) return;
        const i = W(t.get("page"), 0, a.length - 1);
        t.set("page", i);
      },
      disableScrollSnap({ scope: t }) {
        const e = f(t);
        if (!e) return;
        const o = getComputedStyle(e);
        e.dataset.scrollSnapType = o.getPropertyValue("scroll-snap-type"), e.style.setProperty("scroll-snap-type", "none");
      },
      scrollSlides({ scope: t, event: e }) {
        f(t)?.scrollBy({ left: e.left, top: e.top, behavior: "instant" });
      },
      endDragging({ scope: t, context: e, computed: o }) {
        const r = f(t);
        if (!r) return;
        const n = o("isHorizontal"), a = n ? r.scrollLeft : r.scrollTop, i = e.get("pageSnapPoints");
        if (!i.length) return;
        const s = i.reduce((c, u) => Math.abs(u - a) < Math.abs(c - a) ? u : c, i[0]);
        M(() => {
          r.scrollTo({
            left: n ? s : r.scrollLeft,
            top: n ? r.scrollTop : s,
            behavior: "smooth"
          });
          const c = r.dataset.scrollSnapType;
          c && (r.style.setProperty("scroll-snap-type", c), delete r.dataset.scrollSnapType);
        });
      },
      focusIndicatorEl({ context: t, event: e, scope: o }) {
        if (e.src !== "indicator") return;
        const r = zt(o, t.get("page"));
        r && M(() => r.focus({ preventScroll: !0 }));
      },
      invokeDragStart({ context: t, prop: e }) {
        e("onDragStatusChange")?.({ type: "dragging.start", isDragging: !0, page: t.get("page") });
      },
      invokeDragging({ context: t, prop: e }) {
        e("onDragStatusChange")?.({ type: "dragging", isDragging: !0, page: t.get("page") });
      },
      invokeDraggingEnd({ context: t, prop: e }) {
        e("onDragStatusChange")?.({ type: "dragging.end", isDragging: !1, page: t.get("page") });
      },
      invokeAutoplay({ context: t, prop: e }) {
        e("onAutoplayStatusChange")?.({ type: "autoplay", isPlaying: !0, page: t.get("page") });
      },
      invokeAutoplayStart({ context: t, prop: e }) {
        e("onAutoplayStatusChange")?.({ type: "autoplay.start", isPlaying: !0, page: t.get("page") });
      },
      invokeAutoplayEnd({ context: t, prop: e }) {
        e("onAutoplayStatusChange")?.({ type: "autoplay.stop", isPlaying: !1, page: t.get("page") });
      }
    }
  }
});
function jt(t, e, o) {
  if (t == null || o <= 0)
    return [];
  const r = [], n = e === "auto" ? Math.floor(o) : e;
  if (n <= 0)
    return [];
  for (let a = 0; a < t && !(a + o > t); a += n)
    r.push(a);
  return r;
}
const I = it.carousel, nt = { index: { type: Number, required: !0 } }, C = st("Carousel"), Zt = b("Carousel", "div", {
  recipe: I.root,
  props: {
    id: String,
    slideCount: { type: Number, required: !0 },
    slidesPerPage: { type: Number, default: 1 },
    slidesPerMove: { type: Number, default: 1 },
    loop: Boolean,
    autoplay: Boolean,
    orientation: { type: String, default: "horizontal" },
    /** Zero-based, use with v-model:page. */
    page: Number
  },
  emits: { "update:page": (t) => !0 },
  setup(t, { emit: e }) {
    const o = z(""), { api: r } = xt(qt, Wt, () => ({
      id: t.id,
      slideCount: t.slideCount,
      slidesPerPage: t.slidesPerPage,
      slidesPerMove: t.slidesPerMove,
      loop: t.loop,
      orientation: t.orientation,
      autoplay: t.autoplay,
      page: t.page,
      onPageChange: ({ page: i }) => {
        o.value = `Slide ${i + 1} of ${Math.ceil(t.slideCount / t.slidesPerPage)}`, e("update:page", i);
      }
    }));
    C.provide({ api: r });
    const n = z();
    let a;
    return Rt(() => {
      a = new IntersectionObserver((i) => i.some((s) => s.isIntersecting) && r.value.refresh()), a.observe(n.value);
    }), bt(() => a?.disconnect()), (i) => ({
      attrs: { ...r.value.getRootProps(), ref: n },
      children: [i(), It("span", { role: "status", "aria-atomic": "true", class: "sr-only" }, o.value)]
    });
  }
}), Jt = b("CarouselItemGroup", "div", {
  recipe: I.item_group,
  setup() {
    const { api: t } = C.use();
    return () => ({ attrs: t.value.getItemGroupProps() });
  }
}), Qt = b("CarouselItem", "div", {
  recipe: I.item,
  props: nt,
  setup(t) {
    const { api: e } = C.use();
    return () => ({ attrs: e.value.getItemProps(t) });
  }
}), te = b("CarouselControl", "div", {
  recipe: I.control,
  setup() {
    const { api: t } = C.use();
    return () => ({ attrs: t.value.getControlProps() });
  }
}), ee = b("CarouselPrevTrigger", "button", {
  recipe: I.prev_trigger,
  setup() {
    const { api: t } = C.use();
    return (e) => ({ attrs: t.value.getPrevTriggerProps(), children: e() ?? [lt()] });
  }
}), re = b("CarouselNextTrigger", "button", {
  recipe: I.next_trigger,
  setup() {
    const { api: t } = C.use();
    return (e) => ({ attrs: t.value.getNextTriggerProps(), children: e() ?? [ct()] });
  }
}), oe = b("CarouselIndicatorGroup", "div", {
  recipe: I.indicator_group,
  setup() {
    const { api: t } = C.use();
    return () => ({ attrs: t.value.getIndicatorGroupProps() });
  }
}), ae = b("CarouselIndicator", "button", {
  recipe: I.indicator,
  props: nt,
  setup(t) {
    const { api: e } = C.use();
    return () => ({ attrs: e.value.getIndicatorProps(t) });
  }
}), ne = { class: "grid h-40 place-items-center rounded-md bg-muted" }, he = /* @__PURE__ */ Ct({
  __name: "basic",
  setup(t) {
    const e = z(0);
    return (o, r) => (B(), Dt(R(Zt), {
      page: e.value,
      "onUpdate:page": r[0] || (r[0] = (n) => e.value = n),
      "slide-count": 3,
      "aria-label": "Photos",
      class: "max-w-md"
    }, {
      default: k(() => [
        D(R(Jt), null, {
          default: k(() => [
            (B(), q(j, null, Z(3, (n) => D(R(Qt), {
              key: n,
              index: n - 1
            }, {
              default: k(() => [
                Gt("div", ne, "Slide " + Nt(n), 1)
              ]),
              _: 2
            }, 1032, ["index"])), 64))
          ]),
          _: 1
        }),
        D(R(te), null, {
          default: k(() => [
            D(R(ee)),
            D(R(oe), null, {
              default: k(() => [
                (B(), q(j, null, Z(3, (n) => D(R(ae), {
                  key: n,
                  index: n - 1
                }, null, 8, ["index"])), 64))
              ]),
              _: 1
            }),
            D(R(re))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page"]));
  }
});
export {
  he as default
};
