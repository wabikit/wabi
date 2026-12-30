import { p as n, r as g, m as d } from "./part-cHHYRMjU.js";
import { c as C } from "./context-Dl3U5bEZ.js";
import { b as x, e as f } from "./icons-UwCTIi5e.js";
import { u as h, v as P } from "./overlay-CFxu53wq.js";
import { E as y, o as I } from "./zag-BZ5afQ41.js";
import { m as V, c as S, a as L } from "./combobox.machine-B18UdvHg.js";
import { h as u, r as w, l as p } from "./mount-DUhP2Rd4.js";
const l = g.combobox, i = C("Combobox"), m = (e) => e === void 0 ? void 0 : e ? [e] : [], D = n("Combobox", "div", {
  recipe: l.root,
  props: {
    id: String,
    name: String,
    items: { type: Array, required: !0 },
    modelValue: String,
    defaultValue: String,
    placeholder: { type: String, default: "Select an option..." },
    disabled: Boolean,
    filter: { type: Boolean, default: !0 },
    ...y
  },
  emits: { "update:modelValue": (e) => !0, search: (e) => !0 },
  setup(e, { emit: t }) {
    const r = w(""), o = p(() => {
      const a = r.value.trim().toLowerCase(), c = e.filter && a ? e.items.filter((v) => v.label.toLowerCase().includes(a)) : e.items;
      return L({ items: c });
    }), { api: s } = I(V, S, () => ({
      id: e.id,
      collection: o.value,
      placeholder: e.placeholder,
      disabled: e.disabled,
      value: m(e.modelValue),
      defaultValue: m(e.defaultValue),
      onValueChange: ({ value: a }) => t("update:modelValue", a[0] ?? ""),
      onOpenChange: ({ open: a }) => {
        a || (r.value = "");
      },
      onInputValueChange: ({ inputValue: a, reason: c }) => {
        c === "input-change" && (r.value = a, t("search", a));
      }
    }));
    return i.provide({ api: s, portal: p(() => e.portal) }), (a) => ({
      attrs: s.value.getRootProps(),
      children: [
        a(),
        e.name && u("input", { type: "hidden", name: e.name, value: s.value.value[0] ?? "", disabled: e.disabled })
      ]
    });
  }
}), M = n("ComboboxLabel", "label", {
  recipe: l.label,
  setup() {
    const { api: e } = i.use();
    return () => ({ attrs: e.value.getLabelProps() });
  }
}), O = n("ComboboxControl", "div", {
  recipe: l.control,
  setup() {
    const { api: e } = i.use();
    return () => ({ attrs: e.value.getControlProps() });
  }
}), R = n("ComboboxInput", "input", {
  recipe: l.input,
  setup() {
    const { api: e } = i.use();
    return () => ({ attrs: e.value.getInputProps() });
  }
}), Z = n("ComboboxTrigger", "button", {
  recipe: l.trigger,
  setup(e, { attrs: t }) {
    const { api: r } = i.use();
    return (o) => ({
      attrs: { ...r.value.getTriggerProps(), "aria-label": t["aria-label"] ?? "Toggle options" },
      children: o() ?? [x()]
    });
  }
}), $ = n("ComboboxContent", "ul", {
  recipe: l.content,
  setup() {
    const { api: e, portal: t } = i.use(), r = h(() => t.value);
    return (o) => ({
      // Nothing to show while no item matches.
      attrs: { ...e.value.getContentProps(), ...P(e.value.open && e.value.collection.size > 0) },
      children: o() ?? e.value.collection.items.map((s) => u(T, { key: s.value, value: s.value })),
      wrap: (s) => r(u("div", d(e.value.getPositionerProps(), { class: l.positioner.base }), [s]))
    });
  }
}), T = n("ComboboxItem", "li", {
  recipe: l.item,
  props: { value: { type: String, required: !0 } },
  setup(e) {
    const { api: t } = i.use();
    return (r) => {
      const o = t.value.collection.find(e.value);
      return o ? {
        attrs: t.value.getItemProps({ item: o }),
        children: [
          u("span", t.value.getItemTextProps({ item: o }), r() ?? o.label),
          u("span", d(t.value.getItemIndicatorProps({ item: o }), { class: l.item_indicator.base }), [f()])
        ]
      } : { attrs: { hidden: !0 }, children: null };
    };
  }
}), b = { "aria-live": "polite", "aria-atomic": "true" };
n("ComboboxLoading", "div", { defaults: b, setup: () => () => ({ class: "px-2 py-1.5 text-sm text-muted-foreground" }) });
n("ComboboxError", "div", { defaults: b, setup: () => () => ({ class: "px-2 py-1.5 text-sm text-destructive" }) });
export {
  M as C,
  O as a,
  R as b,
  Z as c,
  $ as d,
  D as e
};
