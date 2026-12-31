import { p as n, r as v, m as g } from "./part-D7YzpDsu.js";
import { c as C } from "./context-KkQJxA4I.js";
import { b as x, e as f } from "./icons-2Ay1xrJO.js";
import { u as h, b as y, v as I } from "./overlay-DPxSctgr.js";
import { E as P, o as V } from "./zag-DHpu21T6.js";
import { m as S, c as L, a as w } from "./combobox.machine-DvBiLaiK.js";
import { h as u, r as T, l as p } from "./mount-DdHNcGDJ.js";
const l = v.combobox, i = C("Combobox"), m = (e) => e === void 0 ? void 0 : e ? [e] : [], M = n("Combobox", "div", {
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
    ...P
  },
  emits: { "update:modelValue": (e) => !0, search: (e) => !0 },
  setup(e, { emit: t }) {
    const r = T(""), o = p(() => {
      const a = r.value.trim().toLowerCase(), c = e.filter && a ? e.items.filter((b) => b.label.toLowerCase().includes(a)) : e.items;
      return w({ items: c });
    }), { api: s } = V(S, L, () => ({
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
}), O = n("ComboboxLabel", "label", {
  recipe: l.label,
  setup() {
    const { api: e } = i.use();
    return () => ({ attrs: e.value.getLabelProps() });
  }
}), R = n("ComboboxControl", "div", {
  recipe: l.control,
  setup() {
    const { api: e } = i.use();
    return () => ({ attrs: e.value.getControlProps() });
  }
}), Z = n("ComboboxInput", "input", {
  recipe: l.input,
  setup() {
    const { api: e } = i.use();
    return () => ({ attrs: e.value.getInputProps() });
  }
}), $ = n("ComboboxTrigger", "button", {
  recipe: l.trigger,
  setup(e, { attrs: t }) {
    const { api: r } = i.use();
    return (o) => ({
      attrs: { ...r.value.getTriggerProps(), "aria-label": t["aria-label"] ?? "Toggle options" },
      children: o() ?? [x()]
    });
  }
}), j = n("ComboboxContent", "ul", {
  recipe: l.content,
  setup() {
    const { api: e, portal: t } = i.use(), r = h(() => t.value);
    return (o) => ({
      // Nothing to show while no item matches.
      attrs: { ...e.value.getContentProps(), ...I(e.value.open && e.value.collection.size > 0) },
      children: o() ?? e.value.collection.items.map((s) => u(q, { key: s.value, value: s.value })),
      wrap: (s) => r(u("div", y(e.value, l.positioner), [s]))
    });
  }
}), q = n("ComboboxItem", "li", {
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
          u("span", g(t.value.getItemIndicatorProps({ item: o }), { class: l.item_indicator.base }), [f()])
        ]
      } : { attrs: { hidden: !0 }, children: null };
    };
  }
}), d = { "aria-live": "polite", "aria-atomic": "true" };
n("ComboboxLoading", "div", { defaults: d, setup: () => () => ({ class: "px-2 py-1.5 text-sm text-muted-foreground" }) });
n("ComboboxError", "div", { defaults: d, setup: () => () => ({ class: "px-2 py-1.5 text-sm text-destructive" }) });
export {
  O as C,
  R as a,
  Z as b,
  $ as c,
  j as d,
  M as e
};
