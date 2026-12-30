import { r as L, p as f, m as I } from "./part-DqKFxthf.js";
import { c as P } from "./context-Imk-DaYD.js";
import { o as T } from "./zag-BR2RhAVd.js";
import { i as D, j as B, k as _, u as E } from "./dialog-CXRv5v18.js";
import { m as k, c as V, a as F } from "./combobox.machine-aFA0NrUF.js";
import { k as N, h as g, r as b, f as G, g as R, s as j, l as x, d as q, e as A, a as s, w as u, u as r, j as M, t as U, F as K, o as W, b as h } from "./mount-DuN3lKsc.js";
const i = L.command, C = P("CommandDialog"), Z = D("Command"), $ = B("CommandTrigger", "button", (e) => e.getTriggerProps(), i.trigger), z = f("CommandDialog", "div", {
  recipe: i.dialog,
  props: { label: { type: String, default: "Command palette" } },
  emits: { select: (e) => !0 },
  setup(e, { emit: n }) {
    const { api: d } = _.use(), a = E(i.backdrop, i.positioner), o = j([]), m = b(""), v = x(() => {
      const t = m.value.trim().toLowerCase();
      return o.value.filter((l) => l.label.toLowerCase().includes(t));
    }), p = x(() => F({ items: v.value, itemToValue: (t) => t.value, itemToString: (t) => t.label, isItemDisabled: (t) => t.disabled })), { api: c } = T(k, V, () => ({
      collection: p.value,
      // The list is always visible inside the dialog, which owns closing.
      open: d.value.open,
      disableLayer: !0,
      closeOnSelect: !1,
      value: [],
      inputValue: m.value,
      selectionBehavior: "preserve",
      inputBehavior: "autohighlight",
      onInputValueChange: ({ inputValue: t, reason: l }) => {
        l === "input-change" && (m.value = t);
      },
      onSelect: ({ itemValue: t }) => {
        d.value.setOpen(!1), o.value.find((l) => l.value === t)?.run(), n("select", t);
      }
    }));
    return N(() => d.value.open, (t) => {
      t && (m.value = "");
    }), C.provide({
      api: c,
      isEmpty: x(() => v.value.length === 0),
      // Arrow keys follow this order, so keep it equal to the order on the page.
      register(t) {
        const l = [...o.value.filter((y) => y.value !== t.value), t];
        o.value = l.sort((y, O) => y.el.compareDocumentPosition(O.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      },
      unregister: (t) => {
        o.value = o.value.filter((l) => l.value !== t);
      }
    }), (t) => ({
      attrs: { ...a.attrs("dialog"), "aria-label": e.label },
      wrap: a.wrap,
      children: [g("div", c.value.getRootProps(), [
        g("label", I(c.value.getLabelProps(), { class: "sr-only" }), e.label),
        t()
      ])]
    });
  }
}), H = f("CommandInput", "input", {
  recipe: i.input,
  defaults: { placeholder: "Type a command or search..." },
  setup() {
    const { api: e } = C.use(), { api: n } = _.use(), d = (a) => {
      a.key === "Escape" && n.value.setOpen(!1);
    };
    return () => ({ attrs: I({ onKeydown: d }, e.value.getInputProps()) });
  }
}), J = f("CommandList", "ul", {
  recipe: i.list,
  setup() {
    const { api: e } = C.use();
    return () => ({ attrs: { ...e.value.getContentProps(), hidden: !1 } });
  }
}), w = f("CommandGroup", "li", {
  recipe: i.group,
  props: { heading: String },
  defaults: { role: "group" },
  setup: (e) => (n) => ({
    class: "[&:not(:has([role=option]:not([hidden])))]:hidden",
    attrs: { "aria-label": e.heading },
    children: [
      e.heading && g("div", { "aria-hidden": "true", class: i.heading.base }, e.heading),
      g("ul", { role: "presentation" }, n())
    ]
  })
}), S = f("CommandItem", "li", {
  recipe: i.item,
  props: {
    value: { type: String, required: !0 },
    /** Text to search; defaults to the content. */
    label: String,
    shortcut: String,
    disabled: Boolean
  },
  emits: { select: () => !0 },
  setup(e, { emit: n }) {
    const { api: d, register: a, unregister: o } = C.use(), m = b(), v = b();
    return G(() => N(() => [e.value, e.label, e.disabled], ([p, c, t], l) => {
      l && l[0] !== p && o(l[0]), a({ value: p, disabled: t, label: c ?? v.value.textContent.trim(), el: m.value, run: () => n("select") });
    }, { immediate: !0, flush: "post" })), R(() => o(e.value)), (p) => {
      const c = d.value.collection.find(e.value);
      return {
        attrs: c ? { ...d.value.getItemProps({ item: c }), ref: m } : { ref: m, role: "option", "aria-selected": !1, hidden: !0, style: { display: "none" } },
        children: [
          g("span", { ref: v, class: "flex items-center gap-2" }, p() ?? e.label),
          e.shortcut && g("span", { class: i.shortcut.base }, e.shortcut)
        ]
      };
    };
  }
}), Q = f("CommandEmpty", "div", {
  recipe: i.empty,
  defaults: { role: "status" },
  setup() {
    const { isEmpty: e } = C.use();
    return (n) => ({ class: !e.value && "sr-only", children: e.value ? n() : null });
  }
}), X = { class: "mt-4 text-sm text-muted-foreground" }, oe = /* @__PURE__ */ q({
  __name: "basic",
  setup(e) {
    const n = b("nothing yet");
    return (d, a) => (W(), A(K, null, [
      s(r(Z), null, {
        default: u(() => [
          s(r($), null, {
            default: u(() => [...a[1] || (a[1] = [
              h("Search commands", -1)
            ])]),
            _: 1
          }),
          s(r(z), {
            onSelect: a[0] || (a[0] = (o) => n.value = o)
          }, {
            default: u(() => [
              s(r(H)),
              s(r(Q), null, {
                default: u(() => [...a[2] || (a[2] = [
                  h("No results.", -1)
                ])]),
                _: 1
              }),
              s(r(J), null, {
                default: u(() => [
                  s(r(w), { heading: "File" }, {
                    default: u(() => [
                      s(r(S), {
                        value: "new",
                        shortcut: "⌘N"
                      }, {
                        default: u(() => [...a[3] || (a[3] = [
                          h("New file", -1)
                        ])]),
                        _: 1
                      }),
                      s(r(S), {
                        value: "open",
                        shortcut: "⌘O"
                      }, {
                        default: u(() => [...a[4] || (a[4] = [
                          h("Open file", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  s(r(w), { heading: "App" }, {
                    default: u(() => [
                      s(r(S), { value: "settings" }, {
                        default: u(() => [...a[5] || (a[5] = [
                          h("Settings", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      M("p", X, "Last command: " + U(n.value), 1)
    ], 64));
  }
});
export {
  oe as default
};
