import { p as l, r as f, m as F } from "./part-Ca4hmpof.js";
import { c as q } from "./context-slu4oFtD.js";
import { u as U, v as K } from "./overlay-BRJzSf5i.js";
import { c as j, U as M, V, d as Z, f as J, E as Q, y as W, z as X, o as Y } from "./zag-BFzdLU3K.js";
import { a as z, t as x, p as ee } from "./index-JxHTBbw_.js";
import { q as te } from "./query-Z7RvwDG0.js";
import { r as L } from "./raf-BdJpLtVt.js";
import { g as re } from "./initial-focus-BiOdNiBm.js";
import { t as oe } from "./dismissable-layer-CGKlgaHn.js";
import { h as S, l as ae } from "./mount-glLbWEOJ.js";
var ie = j("dialog").parts(
  "trigger",
  "backdrop",
  "positioner",
  "content",
  "title",
  "description",
  "closeTrigger"
), p = ie.build(), R = (e) => e.ids?.positioner ?? `dialog:${e.id}:positioner`, G = (e) => e.ids?.backdrop ?? `dialog:${e.id}:backdrop`, C = (e) => e.ids?.content ?? `dialog:${e.id}:content`, P = (e, t) => {
  const r = e.ids?.trigger;
  return r != null ? M(r) ? r(t) : r : t ? `dialog:${e.id}:trigger:${t}` : `dialog:${e.id}:trigger`;
}, b = (e) => e.ids?.title ?? `dialog:${e.id}:title`, y = (e) => e.ids?.description ?? `dialog:${e.id}:description`, $ = (e) => e.ids?.closeTrigger ?? `dialog:${e.id}:close`, m = (e) => e.getById(C(e)), ne = (e) => e.getById(R(e)), se = (e) => e.getById(G(e)), N = (e) => e.getById(P(e)), le = (e) => e.getById(b(e)), de = (e) => e.getById(y(e)), ge = (e) => e.getById($(e)), w = (e) => te(e.getRootNode(), `[data-scope="dialog"][data-part="trigger"][data-ownedby="${e.id}"]`), B = (e, t) => t == null ? N(e) ?? w(e)[0] : e.getById(P(e, t));
function ce(e, t) {
  const { state: r, send: i, context: a, prop: o, scope: n } = e, c = o("aria-label"), s = r.matches("open"), I = a.get("triggerValue");
  return {
    open: s,
    setOpen(d) {
      r.matches("open") !== d && i({ type: d ? "OPEN" : "CLOSE" });
    },
    triggerValue: I,
    setTriggerValue(d) {
      i({ type: "TRIGGER_VALUE.SET", value: d });
    },
    getTriggerProps(d = {}) {
      const { value: u } = d, T = u == null ? !1 : I === u;
      return t.button({
        ...p.trigger.attrs,
        dir: o("dir"),
        id: P(n, u),
        "data-ownedby": n.id,
        "data-value": u,
        "aria-haspopup": "dialog",
        type: "button",
        "aria-expanded": u == null ? s : s && T,
        "data-state": s ? "open" : "closed",
        "aria-controls": C(n),
        "data-current": Z(T),
        onClick(H) {
          if (H.defaultPrevented) return;
          const _ = s && u != null && !T;
          i({ type: _ ? "TRIGGER_VALUE.SET" : "TOGGLE", value: u });
        }
      });
    },
    getBackdropProps() {
      return t.element({
        ...p.backdrop.attrs,
        dir: o("dir"),
        hidden: !s,
        id: G(n),
        "data-state": s ? "open" : "closed"
      });
    },
    getPositionerProps() {
      return t.element({
        ...p.positioner.attrs,
        dir: o("dir"),
        id: R(n),
        style: V({
          pointerEvents: !s || !o("modal") ? "none" : void 0
        })
      });
    },
    getContentProps() {
      const d = a.get("rendered");
      return t.element({
        ...p.content.attrs,
        dir: o("dir"),
        role: o("role"),
        hidden: !s,
        id: C(n),
        tabIndex: -1,
        "data-state": s ? "open" : "closed",
        "aria-modal": o("modal"),
        "aria-label": c || void 0,
        "aria-labelledby": c || !d.title ? void 0 : b(n),
        "aria-describedby": d.description ? y(n) : void 0,
        style: V({
          pointerEvents: o("modal") ? void 0 : "auto"
        })
      });
    },
    getTitleProps() {
      return t.element({
        ...p.title.attrs,
        dir: o("dir"),
        id: b(n)
      });
    },
    getDescriptionProps() {
      return t.element({
        ...p.description.attrs,
        dir: o("dir"),
        id: y(n)
      });
    },
    getCloseTriggerProps() {
      return t.button({
        ...p.closeTrigger.attrs,
        dir: o("dir"),
        id: $(n),
        type: "button",
        onClick(d) {
          d.defaultPrevented || (d.stopPropagation(), i({ type: "CLOSE" }));
        }
      });
    }
  };
}
var ue = J({
  props({ props: e, scope: t }) {
    const r = e.role === "alertdialog", i = r ? () => ge(t) : void 0, a = typeof e.modal == "boolean" ? e.modal : !0;
    return {
      role: "dialog",
      modal: a,
      trapFocus: a,
      preventScroll: a,
      closeOnInteractOutside: a && !r,
      closeOnEscape: !0,
      restoreFocus: !0,
      initialFocusEl: i,
      ...e
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open" : "closed";
  },
  context({ bindable: e, prop: t, scope: r }) {
    return {
      rendered: e(() => ({
        defaultValue: { title: !0, description: !0 }
      })),
      triggerValue: e(() => ({
        defaultValue: t("defaultTriggerValue") ?? null,
        value: t("triggerValue"),
        onChange(i) {
          const a = t("onTriggerValueChange");
          if (!a) return;
          const o = B(r, i);
          a({ value: i, triggerElement: o });
        }
      }))
    };
  },
  watch({ track: e, action: t, prop: r }) {
    e([() => r("open")], () => {
      t(["toggleVisibility"]);
    });
  },
  states: {
    open: {
      entry: ["checkRenderedElements", "setInitialFocus"],
      effects: ["trackDismissableElement", "trapFocus", "preventScroll", "hideContentBelow"],
      on: {
        "CONTROLLED.CLOSE": {
          target: "closed"
        },
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        TOGGLE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed",
            actions: ["invokeOnClose"]
          }
        ],
        "TRIGGER_VALUE.SET": {
          actions: ["setTriggerValue"]
        }
      }
    },
    closed: {
      on: {
        "CONTROLLED.OPEN": {
          target: "open"
        },
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue"]
          }
        ],
        TOGGLE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen", "setTriggerValue"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setTriggerValue"]
          }
        ],
        "TRIGGER_VALUE.SET": {
          actions: ["setTriggerValue"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isOpenControlled: ({ prop: e }) => e("open") != null
    },
    effects: {
      trackDismissableElement({ scope: e, send: t, prop: r }) {
        return oe(() => m(e), {
          type: "dialog",
          defer: !0,
          pointerBlocking: r("modal"),
          layerStyleTargets: [() => se(e), () => ne(e)],
          exclude: [N(e), ...w(e)].filter(Boolean),
          onInteractOutside(a) {
            r("onInteractOutside")?.(a), r("closeOnInteractOutside") || a.preventDefault();
          },
          persistentElements: r("persistentElements"),
          onFocusOutside: r("onFocusOutside"),
          onPointerDownOutside: r("onPointerDownOutside"),
          onRequestDismiss: r("onRequestDismiss"),
          onEscapeKeyDown(a) {
            r("onEscapeKeyDown")?.(a), r("closeOnEscape") || a.preventDefault();
          },
          onDismiss() {
            t({ type: "CLOSE", src: "interact-outside" });
          }
        });
      },
      preventScroll({ scope: e, prop: t }) {
        if (t("preventScroll"))
          return ee(e.getDoc());
      },
      trapFocus({ scope: e, prop: t, context: r }) {
        return t("trapFocus") ? x(() => m(e), {
          preventScroll: !0,
          returnFocusOnDeactivate: !!t("restoreFocus"),
          initialFocus: t("initialFocusEl"),
          setReturnFocus: (a) => {
            const o = t("finalFocusEl")?.();
            if (o) return o;
            const n = r.get("triggerValue");
            if (n) {
              const s = B(e, n);
              if (s) return s;
            }
            const c = w(e)[0];
            return c || a;
          },
          getShadowRoot: !0
        }) : void 0;
      },
      hideContentBelow({ scope: e, prop: t }) {
        return t("modal") ? z(() => [m(e)], { defer: !0 }) : void 0;
      }
    },
    actions: {
      setInitialFocus({ prop: e, scope: t }) {
        e("trapFocus") || L(() => {
          re({
            root: m(t),
            getInitialEl: e("initialFocusEl")
          })?.focus({ preventScroll: !0 });
        });
      },
      checkRenderedElements({ context: e, scope: t }) {
        L(() => {
          e.set("rendered", {
            title: !!le(t),
            description: !!de(t)
          });
        });
      },
      invokeOnClose({ prop: e }) {
        e("onOpenChange")?.({ open: !1 });
      },
      invokeOnOpen({ prop: e }) {
        e("onOpenChange")?.({ open: !0 });
      },
      setTriggerValue({ context: e, event: t }) {
        t.value !== void 0 && e.set("triggerValue", t.value);
      },
      toggleVisibility({ prop: e, send: t, event: r }) {
        t({
          type: e("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE",
          previousEvent: r
        });
      }
    }
  }
});
const O = q("Dialog");
function h(e, t = {}) {
  return l(e, "div", {
    props: { ...W, ...Q, modal: { type: Boolean, default: !0 } },
    emits: X,
    setup(r, { emit: i, expose: a }) {
      const { api: o } = Y(ue, ce, () => ({
        id: r.id,
        open: r.open,
        defaultOpen: r.defaultOpen,
        modal: r.modal,
        onOpenChange: ({ open: s }) => i("update:open", s),
        ...t
      }));
      O.provide({ api: o, portal: ae(() => r.portal) });
      const n = () => o.value.setOpen(!0), c = () => o.value.setOpen(!1);
      return a({ open: n, close: c }), (s) => ({ attrs: { id: r.id }, children: s({ isOpen: o.value.open, open: n, close: c }) });
    }
  });
}
function g(e, t, r, i, a) {
  return l(e, t, {
    recipe: i,
    defaults: a,
    setup() {
      const { api: o } = O.use();
      return () => ({ attrs: r(o.value) });
    }
  });
}
const A = (e, t = {}) => l(e, "button", {
  recipe: { ...f.button.root, defaults: { appearance: "outline", size: "md" } },
  defaults: t,
  setup() {
    const { api: r } = O.use();
    return () => ({ attrs: r.value.getCloseTriggerProps() });
  }
});
function k(e, t) {
  const { api: r, portal: i } = O.use(), a = U(() => i.value);
  return {
    attrs: (o) => ({ ...r.value.getContentProps(), role: o, ...K(r.value.open) }),
    wrap: (o) => a(
      S("div", F(r.value.getBackdropProps(), { hidden: !1, class: e.base })),
      t ? S("div", F(r.value.getPositionerProps(), { class: t.base }), [o]) : o
    )
  };
}
const D = f.dialog, ye = h("Dialog"), we = g("DialogTrigger", "button", (e) => e.getTriggerProps()), Pe = l("DialogContent", "div", {
  recipe: D.content,
  props: {
    /** role="alertdialog"; see also AlertDialog. */
    alert: Boolean
  },
  setup(e) {
    const t = k(D.backdrop, D.positioner);
    return () => ({ attrs: t.attrs(e.alert ? "alertdialog" : "dialog"), wrap: t.wrap });
  }
}), he = l("DialogHeader", "div", { recipe: D.header }), Ae = l("DialogFooter", "div", { recipe: D.footer }), ke = g("DialogTitle", "h2", (e) => e.getTitleProps(), D.title), Ie = g("DialogDescription", "p", (e) => e.getDescriptionProps(), D.description), Fe = A("DialogCancel"), Ve = l("DialogAction", "button", { recipe: f.button.root }), v = f.alert_dialog, Le = h("AlertDialog", { role: "alertdialog", closeOnInteractOutside: !1 }), Se = g("AlertDialogTrigger", "button", (e) => e.getTriggerProps()), Be = l("AlertDialogContent", "div", {
  recipe: v.content,
  setup() {
    const e = k(v.backdrop, v.positioner);
    return () => ({ attrs: e.attrs("alertdialog"), wrap: e.wrap });
  }
}), Re = l("AlertDialogHeader", "div", { recipe: v.header }), Ge = l("AlertDialogFooter", "div", { recipe: v.footer }), $e = g("AlertDialogTitle", "h2", (e) => e.getTitleProps(), v.title), Ne = g("AlertDialogDescription", "p", (e) => e.getDescriptionProps(), v.description), He = A("AlertDialogCancel"), _e = l("AlertDialogAction", "button", { recipe: f.button.root }), E = f.drawer, qe = h("Drawer"), Ue = g("DrawerTrigger", "button", (e) => e.getTriggerProps()), Ke = l("DrawerContent", "div", {
  props: { side: { type: String, default: "right" } },
  setup(e) {
    const t = k(E.backdrop);
    return () => ({
      // Closed it sits just off screen, where its shadow would still show.
      class: [E.content_base.base, E.content_side.variants.value[e.side], "data-[state=closed]:shadow-none"],
      attrs: t.attrs("dialog"),
      wrap: t.wrap
    });
  }
}), je = l("DrawerHeader", "div", { recipe: E.header }), Me = l("DrawerFooter", "div", { recipe: E.footer }), Ze = g("DrawerTitle", "h2", (e) => e.getTitleProps(), E.title), Je = g("DrawerDescription", "p", (e) => e.getDescriptionProps(), E.description), Qe = A("DrawerClose", { "aria-label": "Close" });
export {
  Se as A,
  Qe as B,
  qe as C,
  we as D,
  Be as a,
  Re as b,
  $e as c,
  Ne as d,
  Ge as e,
  He as f,
  _e as g,
  Le as h,
  h as i,
  g as j,
  O as k,
  Pe as l,
  he as m,
  ke as n,
  Ie as o,
  Ae as p,
  Fe as q,
  Ve as r,
  ye as s,
  Ue as t,
  k as u,
  Ke as v,
  je as w,
  Ze as x,
  Je as y,
  Me as z
};
