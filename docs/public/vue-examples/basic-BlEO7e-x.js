import { B as w } from "./button-BHu15B86.js";
import { p as S, r as B, a as A } from "./part-cHHYRMjU.js";
import { k as I, f as M, g as N, h as f, r as p, l as x, E as O, s as X, d as D, e as H, j, a as k, w as E, u as g, F as q, o as z, b as _ } from "./mount-DUhP2Rd4.js";
const L = 16, R = 0.05;
function V(e, { expanded: a, visibleCount: t, gap: l, placement: s }) {
  const u = s.startsWith("top") ? 1 : -1;
  let c = 0;
  return e.map((n, r) => {
    const o = a ? u * (c + l * r) : u * r * L, m = a ? 1 : Math.max(0, 1 - r * R);
    return a && (c += n), { y: o, scale: m, zIndex: e.length - r, front: r === 0, hidden: !a && r >= t };
  });
}
const T = B.toast, W = 80, K = 350, C = "wabi-toaster", v = X([]);
let U = 0;
const Y = (e) => {
  v.value = v.value.filter((a) => a.key !== e);
}, b = (e) => {
  const a = v.value.find((t) => t.key === e);
  !a || a.closing || (v.value = v.value.map((t) => t.key === e ? { ...t, closing: !0 } : t), setTimeout(() => Y(e), K));
};
function P(e) {
  const a = typeof e == "string" ? { title: e } : e, t = U++;
  return v.value = [...v.value, { duration: 5e3, toaster: C, ...a, key: t, closing: !1 }], () => b(t);
}
const G = S("Toast", "li", {
  props: {
    record: { type: Object, required: !0 },
    layout: { type: Object, required: !0 },
    held: Boolean,
    fromTop: Boolean
  },
  emits: { height: (e) => !0 },
  setup(e, { emit: a }) {
    const t = p(), l = p(!1), s = p(), u = p(), c = x(() => l.value && !e.record.closing);
    let n = e.record.duration, r = 0, o;
    const m = () => {
      o && (clearTimeout(o), o = void 0, n -= Date.now() - r);
    };
    I(() => c.value && !e.held && !e.layout.hidden, (i) => {
      m(), !(!i || e.record.duration <= 0) && (r = Date.now(), o = setTimeout(() => b(e.record.key), Math.max(0, n)));
    }), M(() => {
      a("height", t.value.offsetHeight), requestAnimationFrame(() => requestAnimationFrame(() => l.value = !0));
    }), N(m);
    let h = 0;
    const F = () => {
      const i = s.value ?? 0;
      s.value = void 0, !(Math.abs(i) <= W) && (u.value = Math.sign(i) * 400, b(e.record.key));
    }, $ = () => {
      const { y: i, scale: d } = e.layout;
      return s.value !== void 0 ? `translateX(${s.value}px)` : u.value !== void 0 ? `translateX(${u.value}px)` : c.value ? `translateY(${i}px) scale(${d})` : `translateY(${(e.fromTop ? -1 : 1) * ((t.value?.offsetHeight ?? 80) + 24)}px) scale(${d})`;
    };
    return () => {
      const { record: i, layout: d } = e;
      return {
        class: A(T.root, { appearance: i.appearance }),
        attrs: {
          ref: t,
          "data-state": c.value ? "open" : "closed",
          "data-front": d.front ? "" : void 0,
          inert: d.hidden,
          style: {
            position: "absolute",
            insetInline: 0,
            [e.fromTop ? "top" : "bottom"]: 0,
            transformOrigin: `${e.fromTop ? "top" : "bottom"} center`,
            transform: $(),
            zIndex: d.zIndex,
            opacity: d.hidden ? 0 : void 0,
            pointerEvents: d.hidden ? "none" : void 0,
            transitionProperty: s.value !== void 0 ? "none" : void 0,
            touchAction: "pan-y"
          },
          onPointerdown: (y) => {
            y.target.closest("button") || (h = y.clientX, s.value = 0, t.value.setPointerCapture(y.pointerId));
          },
          onPointermove: (y) => {
            s.value !== void 0 && (s.value = y.clientX - h);
          },
          onPointerup: F,
          onPointercancel: () => {
            s.value = void 0;
          }
        },
        children: [f("div", { class: "flex items-start justify-between gap-3" }, [
          f("div", { class: "grid gap-1" }, [
            f("div", { class: "text-sm font-semibold" }, i.title),
            i.description && f("div", { class: "text-sm opacity-90" }, i.description)
          ]),
          f("button", { type: "button", "aria-label": "Dismiss", class: T.close.base, onClick: () => b(i.key) }, "×")
        ])]
      };
    };
  }
}), J = S("Toaster", "div", {
  props: {
    id: { type: String, default: C },
    placement: { type: String, default: "top_right" },
    visibleCount: { type: Number, default: 3 },
    gap: { type: Number, default: 14 }
  },
  defaults: { role: "region", "aria-label": "Notifications", "aria-live": "polite", "aria-atomic": "false" },
  setup(e) {
    const a = O(/* @__PURE__ */ new Map()), t = p(!1), l = p(!1), s = x(() => t.value || l.value), u = x(() => v.value.filter((n) => n.toaster === e.id));
    I(u, (n) => {
      for (const r of a.keys()) n.some((o) => o.key === r) || a.delete(r);
      n.length === 0 && (t.value = l.value = !1);
    });
    const c = (n) => !n.currentTarget.contains(n.relatedTarget);
    return () => {
      const n = [...u.value].reverse(), r = V(n.map((o) => a.get(o.key) ?? 80), { ...e, expanded: s.value });
      return {
        class: [T.toaster.base, T.toaster_placement.variants.value[e.placement]],
        attrs: {
          id: e.id,
          onPointerover: () => t.value = !0,
          onPointerout: (o) => {
            c(o) && (t.value = !1);
          },
          onFocusin: () => l.value = !0,
          onFocusout: (o) => {
            c(o) && (l.value = !1);
          }
        },
        children: [f("ol", { class: "m-0 list-none p-0" }, n.map((o, m) => f(G, {
          key: o.key,
          record: o,
          layout: r[m],
          held: s.value,
          fromTop: e.placement.startsWith("top"),
          onHeight: (h) => a.set(o.key, h)
        })).reverse())]
      };
    };
  }
}), Q = { class: "flex flex-wrap gap-3" }, ae = /* @__PURE__ */ D({
  __name: "basic",
  setup(e) {
    return (a, t) => (z(), H(q, null, [
      j("div", Q, [
        k(g(w), {
          onClick: t[0] || (t[0] = (l) => g(P)({ title: "Changes saved" }))
        }, {
          default: E(() => [...t[2] || (t[2] = [
            _("Save", -1)
          ])]),
          _: 1
        }),
        k(g(w), {
          appearance: "outline",
          onClick: t[1] || (t[1] = (l) => g(P)({ title: "Invite sent", description: "Grace has 7 days to accept.", appearance: "success" }))
        }, {
          default: E(() => [...t[3] || (t[3] = [
            _(" Invite ", -1)
          ])]),
          _: 1
        })
      ]),
      k(g(J), { placement: "bottom_right" })
    ], 64));
  }
});
export {
  ae as default
};
