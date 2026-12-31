import { p as C, r as ve, m as ce } from "./part-Bb0-4wn7.js";
import { c as Ee } from "./context-B4x2VTXs.js";
import { b as fe, e as Te } from "./icons-B95D-Zx3.js";
import { u as Oe, b as ye, v as Ce } from "./overlay-DIybCgyy.js";
import { c as Re, e as be, b as ee, g as te, a1 as Se, d as c, a as Ve, K as Ge, S as Le, f as Pe, P as le, R as Ae, x as Fe, E as ke, o as Ne } from "./zag-QztyoWie.js";
import { h as v, D as He, l as W, r as de, d as De, c as Me, w as $, u as V, o as ie, a as H, e as _e, F as we, i as Ue } from "./mount-SnJmq5X-.js";
import { s as We, t as $e, g as Be } from "./index-ClaCs5sh.js";
import { g as Ke, a as xe, b as ae } from "./get-styles-B1aaAtmK.js";
import { L as ue, d as D, r as qe, c as Ye } from "./selection-map-CGkz8AU7.js";
import { i as je, m as Je, t as Ze } from "./form-DogVZcYI.js";
import { r as B } from "./raf-BdJpLtVt.js";
import { i as Qe, g as Xe } from "./initial-focus-kXpeHw5Z.js";
import { a as ze } from "./mutation-observer-CTEZUOeE.js";
import { t as et } from "./dismissable-layer-BSNGCEiv.js";
import { g as q } from "./typeahead-C-aRgsJN.js";
import { s as tt } from "./scroll-Cps4pnl7.js";
import { v as lt } from "./visually-hidden-D4zWbAmo.js";
var it = Re("select").parts(
  "label",
  "positioner",
  "trigger",
  "indicator",
  "clearTrigger",
  "item",
  "itemText",
  "itemIndicator",
  "itemGroup",
  "itemGroupLabel",
  "list",
  "content",
  "root",
  "control",
  "valueText"
), h = it.build(), Q = (e) => new ue(e);
Q.empty = () => new ue({ items: [] });
var at = (e) => e.ids?.root ?? `select:${e.id}`, Y = (e) => e.ids?.content ?? `select:${e.id}:content`, j = (e) => e.ids?.trigger ?? `select:${e.id}:trigger`, ge = (e) => e.ids?.clearTrigger ?? `select:${e.id}:clear-trigger`, M = (e) => e.ids?.label ?? `select:${e.id}:label`, nt = (e) => e.ids?.control ?? `select:${e.id}:control`, J = (e, t) => e.ids?.item?.(t) ?? `select:${e.id}:option:${t}`, Z = (e) => e.ids?.hiddenSelect ?? `select:${e.id}:select`, he = (e) => e.ids?.positioner ?? `select:${e.id}:positioner`, st = (e, t) => e.ids?.itemGroup?.(t) ?? `select:${e.id}:optgroup:${t}`, ne = (e, t) => e.ids?.itemGroupLabel?.(t) ?? `select:${e.id}:optgroup-label:${t}`, K = (e) => e.getById(Z(e)), G = (e) => e.getById(Y(e)), T = (e) => e.getById(j(e)), ot = (e) => e.getById(ge(e)), se = (e) => e.getById(he(e)), x = (e, t) => t == null ? null : e.getById(J(e, t));
function rt(e, t) {
  const { context: i, prop: l, scope: a, state: o, computed: d, send: s } = e, R = l("translations"), u = l("disabled") || i.get("fieldsetDisabled"), m = !!l("invalid"), O = !!l("required"), A = !!l("readOnly"), y = l("composite"), F = l("collection"), E = o.hasTag("open"), _ = o.matches("focused"), b = i.get("highlightedValue"), me = i.get("highlightedItem"), pe = d("selectedItems"), S = i.get("currentPlacement"), X = S ? Ke(S) : void 0, z = d("isTypingAhead"), w = d("isInteractive"), U = b ? J(a, b) : void 0;
  function k(n) {
    const r = F.getItemDisabled(n.item), g = F.getItemValue(n.item);
    return Ge(g, () => `[zag-js] No value found for item ${JSON.stringify(n.item)}`), {
      value: g,
      disabled: !!(u || r),
      highlighted: b === g,
      selected: i.get("value").includes(g)
    };
  }
  const Ie = xe({
    ...l("positioning"),
    placement: S
  });
  return {
    open: E,
    focused: _,
    empty: i.get("value").length === 0,
    highlightedItem: me,
    highlightedValue: b,
    selectedItems: pe,
    hasSelectedItems: d("hasSelectedItems"),
    value: i.get("value"),
    valueAsString: d("valueAsString"),
    collection: F,
    multiple: !!l("multiple"),
    disabled: !!u,
    reposition(n = {}) {
      s({ type: "POSITIONING.SET", options: n });
    },
    focus() {
      T(a)?.focus({ preventScroll: !0 });
    },
    setOpen(n) {
      o.hasTag("open") !== n && s({ type: n ? "OPEN" : "CLOSE" });
    },
    selectValue(n) {
      s({ type: "ITEM.SELECT", value: n });
    },
    setValue(n) {
      s({ type: "VALUE.SET", value: n });
    },
    selectAll() {
      s({ type: "VALUE.SET", value: F.getValues() });
    },
    setHighlightValue(n) {
      s({ type: "HIGHLIGHTED_VALUE.SET", value: n });
    },
    clearHighlightValue() {
      s({ type: "HIGHLIGHTED_VALUE.CLEAR" });
    },
    clearValue(n) {
      s(n ? { type: "ITEM.CLEAR", value: n } : { type: "VALUE.CLEAR" });
    },
    getItemState: k,
    getRootProps() {
      return t.element({
        ...h.root.attrs,
        dir: l("dir"),
        id: at(a),
        "data-invalid": c(m),
        "data-readonly": c(A)
      });
    },
    getLabelProps() {
      return t.label({
        dir: l("dir"),
        id: M(a),
        ...h.label.attrs,
        "data-disabled": c(u),
        "data-invalid": c(m),
        "data-readonly": c(A),
        "data-required": c(O),
        htmlFor: Z(a),
        onClick(n) {
          n.defaultPrevented || u || T(a)?.focus({ preventScroll: !0 });
        }
      });
    },
    getControlProps() {
      return t.element({
        ...h.control.attrs,
        dir: l("dir"),
        id: nt(a),
        "data-state": E ? "open" : "closed",
        "data-focus": c(_),
        "data-disabled": c(u),
        "data-invalid": c(m)
      });
    },
    getValueTextProps() {
      return t.element({
        ...h.valueText.attrs,
        dir: l("dir"),
        "data-disabled": c(u),
        "data-invalid": c(m),
        "data-focus": c(_)
      });
    },
    getTriggerProps() {
      return t.button({
        id: j(a),
        disabled: u,
        dir: l("dir"),
        type: "button",
        role: "combobox",
        "aria-controls": Y(a),
        "aria-expanded": E,
        "aria-haspopup": "listbox",
        "data-state": E ? "open" : "closed",
        "aria-invalid": m,
        "aria-required": O,
        "aria-labelledby": M(a),
        ...h.trigger.attrs,
        "data-disabled": c(u),
        "data-invalid": c(m),
        "data-readonly": c(A),
        "data-placement": S,
        "data-side": X,
        "data-placeholder-shown": c(!d("hasSelectedItems")),
        onClick(n) {
          w && (n.defaultPrevented || s({ type: "TRIGGER.CLICK" }));
        },
        onFocus() {
          s({ type: "TRIGGER.FOCUS" });
        },
        onBlur() {
          s({ type: "TRIGGER.BLUR" });
        },
        onKeyDown(n) {
          if (n.defaultPrevented || !w) return;
          const g = {
            ArrowUp() {
              s({ type: "TRIGGER.ARROW_UP" });
            },
            ArrowDown(I) {
              s({ type: I.altKey ? "OPEN" : "TRIGGER.ARROW_DOWN" });
            },
            ArrowLeft() {
              s({ type: "TRIGGER.ARROW_LEFT" });
            },
            ArrowRight() {
              s({ type: "TRIGGER.ARROW_RIGHT" });
            },
            Home() {
              s({ type: "TRIGGER.HOME" });
            },
            End() {
              s({ type: "TRIGGER.END" });
            },
            Enter() {
              s({ type: "TRIGGER.ENTER" });
            },
            Space(I) {
              s(z ? { type: "TRIGGER.TYPEAHEAD", key: I.key } : { type: "TRIGGER.ENTER" });
            }
          }[te(n, {
            dir: l("dir"),
            orientation: "vertical"
          })];
          if (g) {
            g(n), n.preventDefault();
            return;
          }
          q.isValidEvent(n) && (s({ type: "TRIGGER.TYPEAHEAD", key: n.key }), n.preventDefault());
        }
      });
    },
    getIndicatorProps() {
      return t.element({
        ...h.indicator.attrs,
        dir: l("dir"),
        "aria-hidden": !0,
        "data-state": E ? "open" : "closed",
        "data-disabled": c(u),
        "data-invalid": c(m),
        "data-readonly": c(A)
      });
    },
    getItemProps(n) {
      const r = k(n);
      return t.element({
        id: J(a, r.value),
        role: "option",
        ...h.item.attrs,
        dir: l("dir"),
        "data-value": r.value,
        "aria-selected": r.selected,
        "data-state": r.selected ? "checked" : "unchecked",
        "data-highlighted": c(r.highlighted),
        "data-disabled": c(r.disabled),
        "aria-disabled": Ve(r.disabled),
        onPointerMove(g) {
          r.disabled || g.pointerType !== "mouse" || r.value !== b && s({ type: "ITEM.POINTER_MOVE", value: r.value });
        },
        onClick(g) {
          g.defaultPrevented || r.disabled || s({ type: "ITEM.CLICK", src: "pointerup", value: r.value });
        },
        onPointerLeave(g) {
          r.disabled || n.persistFocus || g.pointerType !== "mouse" || !e.event.previous()?.type.includes("POINTER") || s({ type: "ITEM.POINTER_LEAVE" });
        }
      });
    },
    getItemTextProps(n) {
      const r = k(n);
      return t.element({
        ...h.itemText.attrs,
        "data-state": r.selected ? "checked" : "unchecked",
        "data-disabled": c(r.disabled),
        "data-highlighted": c(r.highlighted)
      });
    },
    getItemIndicatorProps(n) {
      const r = k(n);
      return t.element({
        "aria-hidden": !0,
        ...h.itemIndicator.attrs,
        "data-state": r.selected ? "checked" : "unchecked",
        hidden: !r.selected
      });
    },
    getItemGroupLabelProps(n) {
      const { htmlFor: r } = n;
      return t.element({
        ...h.itemGroupLabel.attrs,
        id: ne(a, r),
        dir: l("dir"),
        role: "presentation"
      });
    },
    getItemGroupProps(n) {
      const { id: r } = n;
      return t.element({
        ...h.itemGroup.attrs,
        "data-disabled": c(u),
        id: st(a, r),
        "aria-labelledby": ne(a, r),
        role: "group",
        dir: l("dir")
      });
    },
    getClearTriggerProps() {
      return t.button({
        ...h.clearTrigger.attrs,
        id: ge(a),
        type: "button",
        "aria-label": R.clearTriggerLabel,
        "data-invalid": c(m),
        disabled: u,
        hidden: !d("hasSelectedItems"),
        dir: l("dir"),
        onClick(n) {
          n.defaultPrevented || s({ type: "CLEAR.CLICK" });
        }
      });
    },
    getHiddenSelectProps() {
      const n = i.get("value"), r = l("multiple") ? n : n?.[0], g = (I) => {
        const N = Le(I);
        je(N) || s({ type: "VALUE.SET", value: ct(I.currentTarget) });
      };
      return t.select({
        name: l("name"),
        form: l("form"),
        disabled: u,
        multiple: l("multiple"),
        required: l("required"),
        "aria-hidden": !0,
        id: Z(a),
        defaultValue: r,
        style: lt,
        tabIndex: -1,
        autoComplete: l("autoComplete"),
        onChange: g,
        onInput: g,
        // Some browser extensions will focus the hidden select.
        // Let's forward the focus to the trigger.
        onFocus() {
          T(a)?.focus({ preventScroll: !0 });
        },
        "aria-labelledby": M(a)
      });
    },
    getPositionerProps() {
      return t.element({
        ...h.positioner.attrs,
        dir: l("dir"),
        id: he(a),
        style: Ie.floating
      });
    },
    getContentProps() {
      return t.element({
        hidden: !E,
        dir: l("dir"),
        id: Y(a),
        role: y ? "listbox" : "dialog",
        ...h.content.attrs,
        "data-state": E ? "open" : "closed",
        "data-placement": S,
        "data-side": X,
        "data-activedescendant": U,
        "aria-activedescendant": y ? U : void 0,
        "aria-multiselectable": l("multiple") && y ? !0 : void 0,
        "aria-labelledby": M(a),
        tabIndex: 0,
        onKeyDown(n) {
          if (!w || !be(n.currentTarget, ee(n))) return;
          if (n.key === "Tab" && !Qe(n)) {
            n.preventDefault();
            return;
          }
          const r = {
            ArrowUp() {
              s({ type: "CONTENT.ARROW_UP" });
            },
            ArrowDown() {
              s({ type: "CONTENT.ARROW_DOWN" });
            },
            Home() {
              s({ type: "CONTENT.HOME" });
            },
            End() {
              s({ type: "CONTENT.END" });
            },
            Enter() {
              s({ type: "ITEM.CLICK", src: "keydown.enter" });
            },
            Space(N) {
              z ? s({ type: "CONTENT.TYPEAHEAD", key: N.key }) : r.Enter?.();
            }
          }, g = r[te(n)];
          if (g) {
            g(n), n.preventDefault();
            return;
          }
          const I = ee(n);
          Se(I) || q.isValidEvent(n) && (s({ type: "CONTENT.TYPEAHEAD", key: n.key }), n.preventDefault());
        }
      });
    },
    getListProps() {
      return t.element({
        ...h.list.attrs,
        tabIndex: 0,
        role: y ? void 0 : "listbox",
        "aria-labelledby": j(a),
        "aria-activedescendant": y ? void 0 : U,
        "aria-multiselectable": !y && l("multiple") ? !0 : void 0
      });
    }
  };
}
var ct = (e) => e.multiple ? Array.from(e.selectedOptions, (t) => t.value) : e.value ? [e.value] : [], { and: L, not: f, or: dt } = Fe(), ut = Pe({
  props({ props: e }) {
    return {
      loopFocus: !1,
      closeOnSelect: !e.multiple,
      composite: !0,
      defaultValue: [],
      ...e,
      collection: e.collection ?? Q.empty(),
      translations: {
        clearTriggerLabel: "Clear value",
        ...e.translations
      },
      positioning: {
        placement: "bottom-start",
        gutter: 8,
        ...e.positioning
      }
    };
  },
  context({ prop: e, bindable: t, getContext: i }) {
    const l = e("value") ?? e("defaultValue") ?? [], a = e("collection").findMany(l);
    return {
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        isEqual: Ae,
        onChange(o) {
          const d = i(), s = e("collection"), R = d.get("selectedItemMap"), u = D({
            values: o,
            collection: s,
            selectedItemMap: R
          }), m = e("value") ?? o, O = m === o ? u : D({
            values: m,
            collection: s,
            selectedItemMap: u.nextSelectedItemMap
          });
          return d.set("selectedItemMap", O.nextSelectedItemMap), e("onValueChange")?.({ value: o, items: u.selectedItems });
        }
      })),
      highlightedValue: t(() => ({
        defaultValue: e("defaultHighlightedValue") || null,
        value: e("highlightedValue"),
        onChange(o) {
          e("onHighlightChange")?.({
            highlightedValue: o,
            highlightedItem: e("collection").find(o),
            highlightedIndex: e("collection").indexOf(o)
          });
        }
      })),
      currentPlacement: t(() => ({
        defaultValue: void 0
      })),
      fieldsetDisabled: t(() => ({
        defaultValue: !1
      })),
      highlightedItem: t(() => ({
        defaultValue: null
      })),
      selectedItemMap: t(() => ({
        defaultValue: Ye({
          selectedItems: a,
          collection: e("collection")
        })
      }))
    };
  },
  refs() {
    return {
      typeahead: { ...q.defaultOptions }
    };
  },
  computed: {
    hasSelectedItems: ({ context: e }) => e.get("value").length > 0,
    isTypingAhead: ({ refs: e }) => e.get("typeahead").keysSoFar !== "",
    isDisabled: ({ prop: e, context: t }) => !!e("disabled") || !!t.get("fieldsetDisabled"),
    isInteractive: ({ prop: e }) => !(e("disabled") || e("readOnly")),
    selectedItems: ({ context: e, prop: t }) => qe({
      values: e.get("value"),
      collection: t("collection"),
      selectedItemMap: e.get("selectedItemMap")
    }),
    valueAsString: ({ computed: e, prop: t }) => t("collection").stringifyItems(e("selectedItems"))
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open" : "idle";
  },
  entry: ["syncSelectElement"],
  watch({ context: e, prop: t, track: i, action: l }) {
    i([() => e.get("value").toString()], () => {
      l(["syncSelectedItems", "syncSelectElement", "dispatchChangeEvent"]);
    }), i([() => t("open")], () => {
      l(["toggleVisibility"]);
    }), i([() => e.get("highlightedValue")], () => {
      l(["syncHighlightedItem"]);
    }), i([() => t("collection").toString()], () => {
      l(["syncCollection"]);
    });
  },
  on: {
    "HIGHLIGHTED_VALUE.SET": {
      actions: ["setHighlightedItem"]
    },
    "HIGHLIGHTED_VALUE.CLEAR": {
      actions: ["clearHighlightedItem"]
    },
    "ITEM.SELECT": {
      actions: ["selectItem"]
    },
    "ITEM.CLEAR": {
      actions: ["clearItem"]
    },
    "VALUE.SET": {
      actions: ["setSelectedItems"]
    },
    "VALUE.CLEAR": {
      actions: ["clearSelectedItems"]
    },
    "CLEAR.CLICK": {
      actions: ["clearSelectedItems", "focusTriggerEl"]
    }
  },
  effects: ["trackFormControlState"],
  states: {
    idle: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": [
          {
            guard: "isTriggerClickEvent",
            target: "open",
            actions: ["setInitialFocus", "highlightFirstSelectedItem"]
          },
          {
            target: "open",
            actions: ["setInitialFocus"]
          }
        ],
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["invokeOnOpen", "setInitialFocus", "highlightFirstSelectedItem"]
          }
        ],
        "TRIGGER.FOCUS": {
          target: "focused"
        },
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitialFocus", "invokeOnOpen"]
          }
        ]
      }
    },
    focused: {
      tags: ["closed"],
      on: {
        "CONTROLLED.OPEN": [
          {
            guard: "isTriggerClickEvent",
            target: "open",
            actions: ["setInitialFocus", "highlightFirstSelectedItem"]
          },
          {
            guard: "isTriggerArrowUpEvent",
            target: "open",
            actions: ["setInitialFocus", "highlightComputedLastItem"]
          },
          {
            guard: dt("isTriggerArrowDownEvent", "isTriggerEnterEvent"),
            target: "open",
            actions: ["setInitialFocus", "highlightComputedFirstItem"]
          },
          {
            target: "open",
            actions: ["setInitialFocus"]
          }
        ],
        OPEN: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitialFocus", "invokeOnOpen"]
          }
        ],
        "TRIGGER.BLUR": {
          target: "idle"
        },
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitialFocus", "invokeOnOpen", "highlightFirstSelectedItem"]
          }
        ],
        "TRIGGER.ENTER": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitialFocus", "invokeOnOpen", "highlightComputedFirstItem"]
          }
        ],
        "TRIGGER.ARROW_UP": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitialFocus", "invokeOnOpen", "highlightComputedLastItem"]
          }
        ],
        "TRIGGER.ARROW_DOWN": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnOpen"]
          },
          {
            target: "open",
            actions: ["setInitialFocus", "invokeOnOpen", "highlightComputedFirstItem"]
          }
        ],
        "TRIGGER.ARROW_LEFT": [
          {
            guard: L(f("multiple"), "hasSelectedItems"),
            actions: ["selectPreviousItem"]
          },
          {
            guard: f("multiple"),
            actions: ["selectLastItem"]
          }
        ],
        "TRIGGER.ARROW_RIGHT": [
          {
            guard: L(f("multiple"), "hasSelectedItems"),
            actions: ["selectNextItem"]
          },
          {
            guard: f("multiple"),
            actions: ["selectFirstItem"]
          }
        ],
        "TRIGGER.HOME": {
          guard: f("multiple"),
          actions: ["selectFirstItem"]
        },
        "TRIGGER.END": {
          guard: f("multiple"),
          actions: ["selectLastItem"]
        },
        "TRIGGER.TYPEAHEAD": {
          guard: f("multiple"),
          actions: ["selectMatchingItem"]
        }
      }
    },
    open: {
      tags: ["open"],
      exit: ["scrollContentToTop"],
      effects: ["trackDismissableElement", "trackFocusVisible", "computePlacement", "scrollToHighlightedItem"],
      on: {
        "CONTROLLED.CLOSE": [
          {
            guard: "restoreFocus",
            target: "focused",
            actions: ["focusTriggerEl", "clearHighlightedItem"]
          },
          {
            target: "idle",
            actions: ["clearHighlightedItem"]
          }
        ],
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            guard: "restoreFocus",
            target: "focused",
            actions: ["invokeOnClose", "focusTriggerEl", "clearHighlightedItem"]
          },
          {
            target: "idle",
            actions: ["invokeOnClose", "clearHighlightedItem"]
          }
        ],
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "focused",
            actions: ["invokeOnClose", "clearHighlightedItem"]
          }
        ],
        "ITEM.CLICK": [
          {
            guard: L("closeOnSelect", "isOpenControlled"),
            actions: ["selectHighlightedItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "focused",
            actions: ["selectHighlightedItem", "invokeOnClose", "focusTriggerEl", "clearHighlightedItem"]
          },
          {
            actions: ["selectHighlightedItem"]
          }
        ],
        "CONTENT.HOME": {
          actions: ["highlightFirstItem"]
        },
        "CONTENT.END": {
          actions: ["highlightLastItem"]
        },
        "CONTENT.ARROW_DOWN": [
          {
            guard: L("hasHighlightedItem", "loop", "isLastItemHighlighted"),
            actions: ["highlightFirstItem"]
          },
          {
            guard: "hasHighlightedItem",
            actions: ["highlightNextItem"]
          },
          {
            actions: ["highlightFirstItem"]
          }
        ],
        "CONTENT.ARROW_UP": [
          {
            guard: L("hasHighlightedItem", "loop", "isFirstItemHighlighted"),
            actions: ["highlightLastItem"]
          },
          {
            guard: "hasHighlightedItem",
            actions: ["highlightPreviousItem"]
          },
          {
            actions: ["highlightLastItem"]
          }
        ],
        "CONTENT.TYPEAHEAD": {
          actions: ["highlightMatchingItem"]
        },
        "ITEM.POINTER_MOVE": {
          actions: ["highlightItem"]
        },
        "ITEM.POINTER_LEAVE": {
          actions: ["clearHighlightedItem"]
        },
        "POSITIONING.SET": {
          actions: ["reposition"]
        }
      }
    }
  },
  implementations: {
    guards: {
      loop: ({ prop: e }) => !!e("loopFocus"),
      multiple: ({ prop: e }) => !!e("multiple"),
      hasSelectedItems: ({ computed: e }) => !!e("hasSelectedItems"),
      hasHighlightedItem: ({ context: e }) => e.get("highlightedValue") != null,
      isFirstItemHighlighted: ({ context: e, prop: t }) => e.get("highlightedValue") === t("collection").firstValue,
      isLastItemHighlighted: ({ context: e, prop: t }) => e.get("highlightedValue") === t("collection").lastValue,
      closeOnSelect: ({ prop: e, event: t }) => !!(t.closeOnSelect ?? e("closeOnSelect")),
      restoreFocus: ({ event: e }) => oe(e),
      // guard assertions (for controlled mode)
      isOpenControlled: ({ prop: e }) => e("open") !== void 0,
      isTriggerClickEvent: ({ event: e }) => e.previousEvent?.type === "TRIGGER.CLICK",
      isTriggerEnterEvent: ({ event: e }) => e.previousEvent?.type === "TRIGGER.ENTER",
      isTriggerArrowUpEvent: ({ event: e }) => e.previousEvent?.type === "TRIGGER.ARROW_UP",
      isTriggerArrowDownEvent: ({ event: e }) => e.previousEvent?.type === "TRIGGER.ARROW_DOWN"
    },
    effects: {
      trackFocusVisible({ scope: e }) {
        return $e({ root: e.getRootNode?.() });
      },
      trackFormControlState({ context: e, scope: t }) {
        return Ze(K(t), {
          onFieldsetDisabledChange(i) {
            e.set("fieldsetDisabled", i);
          },
          onFormReset() {
            const i = e.initial("value");
            e.set("value", i);
          }
        });
      },
      trackDismissableElement({ scope: e, send: t, prop: i }) {
        const l = () => G(e);
        let a = !0;
        return et(l, {
          type: "listbox",
          defer: !0,
          exclude: [T(e), ot(e)],
          onFocusOutside: i("onFocusOutside"),
          onPointerDownOutside: i("onPointerDownOutside"),
          onInteractOutside(o) {
            i("onInteractOutside")?.(o), a = !(o.detail.focusable || o.detail.contextmenu);
          },
          onDismiss() {
            t({ type: "CLOSE", src: "interact-outside", restoreFocus: a });
          }
        });
      },
      computePlacement({ context: e, prop: t, scope: i }) {
        const l = t("positioning");
        return e.set("currentPlacement", l.placement), ae(() => T(i), () => se(i), {
          defer: !0,
          ...l,
          onComplete(d) {
            e.set("currentPlacement", d.placement);
          }
        });
      },
      scrollToHighlightedItem({ context: e, prop: t, scope: i }) {
        const l = (o) => {
          const d = e.get("highlightedValue");
          if (d == null || Be() === "pointer") return;
          const R = G(i), u = t("scrollToIndexFn");
          if (u) {
            const O = t("collection").indexOf(d);
            u?.({
              index: O,
              immediate: o,
              getElement: () => x(i, d)
            });
            return;
          }
          const m = x(i, d);
          tt(m, { rootEl: R, block: "nearest" });
        };
        return B(() => {
          We("virtual"), l(!0);
        }), ze(() => G(i), {
          defer: !0,
          attributes: ["data-activedescendant"],
          callback() {
            l(!1);
          }
        });
      }
    },
    actions: {
      reposition({ context: e, prop: t, scope: i, event: l }) {
        const a = () => se(i);
        ae(T(i), a, {
          ...t("positioning"),
          ...l.options,
          defer: !0,
          listeners: !1,
          onComplete(o) {
            e.set("currentPlacement", o.placement);
          }
        });
      },
      toggleVisibility({ send: e, prop: t, event: i }) {
        e({ type: t("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE", previousEvent: i });
      },
      highlightPreviousItem({ context: e, prop: t }) {
        const i = e.get("highlightedValue");
        if (i == null) return;
        const l = t("collection").getPreviousValue(i, 1, t("loopFocus"));
        l != null && e.set("highlightedValue", l);
      },
      highlightNextItem({ context: e, prop: t }) {
        const i = e.get("highlightedValue");
        if (i == null) return;
        const l = t("collection").getNextValue(i, 1, t("loopFocus"));
        l != null && e.set("highlightedValue", l);
      },
      highlightFirstItem({ context: e, prop: t }) {
        const i = t("collection").firstValue;
        e.set("highlightedValue", i);
      },
      highlightLastItem({ context: e, prop: t }) {
        const i = t("collection").lastValue;
        e.set("highlightedValue", i);
      },
      setInitialFocus({ scope: e }) {
        B(() => {
          Xe({
            root: G(e)
          })?.focus({ preventScroll: !0 });
        });
      },
      focusTriggerEl({ event: e, scope: t }) {
        oe(e) && B(() => {
          T(t)?.focus({ preventScroll: !0 });
        });
      },
      selectHighlightedItem({ context: e, prop: t, event: i }) {
        let l = i.value ?? e.get("highlightedValue");
        if (l == null || !t("collection").has(l)) return;
        t("onSelect")?.({ value: l }), l = t("deselectable") && !t("multiple") && e.get("value").includes(l) ? null : l, e.set("value", (o) => l == null ? [] : t("multiple") ? le(o, l) : [l]);
      },
      highlightComputedFirstItem({ context: e, prop: t, computed: i }) {
        const l = t("collection"), a = i("hasSelectedItems") ? l.sort(e.get("value"))[0] : l.firstValue;
        e.set("highlightedValue", a);
      },
      highlightComputedLastItem({ context: e, prop: t, computed: i }) {
        const l = t("collection"), a = i("hasSelectedItems") ? l.sort(e.get("value"))[0] : l.lastValue;
        e.set("highlightedValue", a);
      },
      highlightFirstSelectedItem({ context: e, prop: t, computed: i }) {
        if (!i("hasSelectedItems")) return;
        const l = t("collection").sort(e.get("value"))[0];
        e.set("highlightedValue", l);
      },
      highlightItem({ context: e, event: t }) {
        e.set("highlightedValue", t.value);
      },
      highlightMatchingItem({ context: e, prop: t, event: i, refs: l }) {
        const a = t("collection").search(i.key, {
          state: l.get("typeahead"),
          currentValue: e.get("highlightedValue")
        });
        a != null && e.set("highlightedValue", a);
      },
      setHighlightedItem({ context: e, event: t }) {
        e.set("highlightedValue", t.value);
      },
      clearHighlightedItem({ context: e }) {
        e.set("highlightedValue", null);
      },
      selectItem({ context: e, prop: t, event: i }) {
        t("onSelect")?.({ value: i.value });
        const a = t("deselectable") && !t("multiple") && e.get("value").includes(i.value) ? null : i.value;
        e.set("value", (o) => a == null ? [] : t("multiple") ? le(o, a) : [a]);
      },
      clearItem({ context: e, event: t }) {
        e.set("value", (i) => i.filter((l) => l !== t.value));
      },
      setSelectedItems({ context: e, event: t }) {
        e.set("value", t.value);
      },
      clearSelectedItems({ context: e }) {
        e.set("value", []);
      },
      selectPreviousItem({ context: e, prop: t }) {
        const [i] = e.get("value"), l = t("collection").getPreviousValue(i);
        l && e.set("value", [l]);
      },
      selectNextItem({ context: e, prop: t }) {
        const [i] = e.get("value"), l = t("collection").getNextValue(i);
        l && e.set("value", [l]);
      },
      selectFirstItem({ context: e, prop: t }) {
        const i = t("collection").firstValue;
        i && e.set("value", [i]);
      },
      selectLastItem({ context: e, prop: t }) {
        const i = t("collection").lastValue;
        i && e.set("value", [i]);
      },
      selectMatchingItem({ context: e, prop: t, event: i, refs: l }) {
        const a = t("collection").search(i.key, {
          state: l.get("typeahead"),
          currentValue: e.get("value")[0]
        });
        a != null && e.set("value", [a]);
      },
      scrollContentToTop({ prop: e, scope: t }) {
        if (e("scrollToIndexFn")) {
          const i = e("collection").firstValue;
          e("scrollToIndexFn")?.({
            index: 0,
            immediate: !0,
            getElement: () => x(t, i)
          });
        } else
          G(t)?.scrollTo(0, 0);
      },
      invokeOnOpen({ prop: e, context: t }) {
        e("onOpenChange")?.({ open: !0, value: t.get("value") });
      },
      invokeOnClose({ prop: e, context: t }) {
        e("onOpenChange")?.({ open: !1, value: t.get("value") });
      },
      syncSelectElement({ context: e, prop: t, scope: i }) {
        const l = K(i);
        if (l) {
          if (e.get("value").length === 0 && !t("multiple")) {
            l.selectedIndex = -1;
            return;
          }
          for (const a of l.options)
            a.selected = e.get("value").includes(a.value);
        }
      },
      syncCollection({ context: e, prop: t }) {
        const i = t("collection"), l = i.find(e.get("highlightedValue"));
        l && e.set("highlightedItem", l);
        const a = D({
          values: e.get("value"),
          collection: i,
          selectedItemMap: e.get("selectedItemMap")
        });
        e.set("selectedItemMap", a.nextSelectedItemMap);
      },
      syncSelectedItems({ context: e, prop: t }) {
        const i = D({
          values: e.get("value"),
          collection: t("collection"),
          selectedItemMap: e.get("selectedItemMap")
        });
        e.set("selectedItemMap", i.nextSelectedItemMap);
      },
      syncHighlightedItem({ context: e, prop: t }) {
        const i = t("collection"), l = e.get("highlightedValue"), a = l ? i.find(l) : null;
        e.set("highlightedItem", a);
      },
      dispatchChangeEvent({ scope: e }) {
        queueMicrotask(() => {
          const t = K(e);
          if (!t) return;
          const i = e.getWin(), l = new i.Event("change", { bubbles: !0, composed: !0 });
          t.dispatchEvent(Je(l));
        });
      }
    }
  }
});
function oe(e) {
  const t = e.restoreFocus ?? e.previousEvent?.restoreFocus;
  return t == null || !!t;
}
const p = ve.select, P = Ee("Select"), re = (e) => e === void 0 ? void 0 : e ? [e] : [], gt = C("Select", "div", {
  recipe: p.root,
  props: {
    id: String,
    items: { type: Array, required: !0 },
    modelValue: String,
    defaultValue: String,
    name: String,
    disabled: Boolean,
    placeholder: { type: String, default: "Select an option" },
    ...ke
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const i = W(() => Q({ items: e.items })), { api: l } = Ne(ut, rt, () => ({
      id: e.id,
      collection: i.value,
      name: e.name,
      disabled: e.disabled,
      value: re(e.modelValue),
      defaultValue: re(e.defaultValue),
      onValueChange: ({ value: a }) => t("update:modelValue", a[0] ?? "")
    }));
    return P.provide({
      api: l,
      portal: W(() => e.portal),
      placeholder: W(() => e.placeholder),
      label: de()
    }), (a) => ({
      attrs: l.value.getRootProps(),
      children: [
        // Real <select> for form submission.
        v("select", l.value.getHiddenSelectProps(), [
          v("option", { value: "", selected: l.value.empty }, e.placeholder),
          ...e.items.map((o) => v("option", { key: o.value, value: o.value, selected: l.value.value.includes(o.value) }, o.label))
        ]),
        // Zag deselects every option when empty, which drops the field from the
        // form. Submit "" instead, as a native select with a blank option does.
        e.name && l.value.empty && v("input", { type: "hidden", name: e.name, value: "", disabled: e.disabled }),
        a()
      ]
    });
  }
}), ht = C("SelectTrigger", "button", {
  recipe: p.trigger,
  setup(e, { attrs: t }) {
    const { api: i, label: l } = P.use();
    return He(() => l.value = t["aria-label"]), (a) => ({
      attrs: i.value.getTriggerProps(),
      children: [a(), v("span", ce(i.value.getIndicatorProps(), { class: p.trigger_indicator.base }), [fe()])]
    });
  }
}), mt = C("SelectValue", "span", {
  recipe: p.value,
  setup() {
    const { api: e, placeholder: t } = P.use();
    return () => ({ attrs: e.value.getValueTextProps(), children: e.value.valueAsString || t.value });
  }
}), pt = C("SelectContent", "div", {
  recipe: p.content,
  setup(e, { attrs: t }) {
    const { api: i, portal: l, label: a } = P.use(), o = Oe(() => l.value);
    return (d) => ({
      attrs: { "aria-label": t["aria-label"] ?? a.value, ...i.value.getContentProps(), ...Ce(i.value.open) },
      // The parent is the listbox and holds focus. A focusable <ul> with list
      // semantics in between would cut the options off from it.
      children: [v("ul", { "data-scope": "select", "data-part": "list", role: "presentation", class: p.list.base }, d())],
      wrap: (s) => o(v("div", ye(i.value, p.positioner), [s]))
    });
  }
}), It = C("SelectItem", "li", {
  recipe: p.item,
  props: { value: { type: String, required: !0 } },
  setup(e) {
    const { api: t } = P.use();
    return (i) => {
      const l = t.value.collection.find(e.value);
      if (!l) throw new Error(`[wabi] SelectItem "${e.value}" is missing from <Select :items>`);
      return {
        attrs: t.value.getItemProps({ item: l }),
        children: [
          v("span", ce(t.value.getItemIndicatorProps({ item: l }), { class: p.item_indicator.base }), [Te()]),
          v("span", t.value.getItemTextProps({ item: l }), i() ?? l.label)
        ]
      };
    };
  }
});
C("SelectLabel", "li", { recipe: p.label, defaults: { role: "presentation" } });
const Nt = /* @__PURE__ */ De({
  __name: "basic",
  setup(e) {
    const t = [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "cherry", label: "Cherry", disabled: !0 }
    ], i = de("");
    return (l, a) => (ie(), Me(V(gt), {
      modelValue: i.value,
      "onUpdate:modelValue": a[0] || (a[0] = (o) => i.value = o),
      items: t,
      name: "fruit",
      placeholder: "Choose a fruit",
      class: "w-72"
    }, {
      default: $(() => [
        H(V(ht), { "aria-label": "Fruit" }, {
          default: $(() => [
            H(V(mt))
          ]),
          _: 1
        }),
        H(V(pt), null, {
          default: $(() => [
            (ie(), _e(we, null, Ue(t, (o) => H(V(It), {
              key: o.value,
              value: o.value
            }, null, 8, ["value"])), 64))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  Nt as default
};
