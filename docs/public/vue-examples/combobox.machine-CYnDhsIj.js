import { c as me, d as u, G as Ie, H as ve, I as fe, a as B, i as M, g as q, J as Ve, K as Ee, L as Ce, M as Oe, N as ye, O as P, r as Te, P as Y, Q as Pe, R as Se } from "./zag-BFzdLU3K.js";
import { g as be, a as Le, b as j } from "./get-styles-ClGj3zg1.js";
import { L as te, d as K, r as Ne, c as ke } from "./selection-map-BHqE9JtR.js";
import { s as Re, t as He, g as Fe } from "./index-BXEP7JAr.js";
import { c as Ae } from "./index-CLnWhsKP.js";
import { a as Ue } from "./query-Z7RvwDG0.js";
import { s as ie } from "./caret-CjTRDlTZ.js";
import { r as E, n as Me } from "./raf-BdJpLtVt.js";
import { s as J } from "./scroll-B_f2oMS3.js";
import { a as De } from "./mutation-observer-CTEZUOeE.js";
import { t as xe } from "./dismissable-layer-CGKlgaHn.js";
import { c as Ge } from "./navigate-DJPXHZ6a.js";
var we = me("combobox").parts(
  "root",
  "clearTrigger",
  "content",
  "control",
  "input",
  "item",
  "itemGroup",
  "itemGroupLabel",
  "itemIndicator",
  "itemText",
  "label",
  "list",
  "positioner",
  "trigger"
), m = we.build(), le = (e) => new te(e);
le.empty = () => new te({ items: [] });
var _e = (e) => e.ids?.root ?? `combobox:${e.id}`, $ = (e) => e.ids?.label ?? `combobox:${e.id}:label`, ne = (e) => e.ids?.control ?? `combobox:${e.id}:control`, D = (e) => e.ids?.input ?? `combobox:${e.id}:input`, x = (e) => e.ids?.content ?? `combobox:${e.id}:content`, ae = (e) => e.ids?.positioner ?? `combobox:${e.id}:popper`, oe = (e) => e.ids?.trigger ?? `combobox:${e.id}:toggle-btn`, se = (e) => e.ids?.clearTrigger ?? `combobox:${e.id}:clear-btn`, Be = (e, t) => e.ids?.itemGroup?.(t) ?? `combobox:${e.id}:optgroup:${t}`, Q = (e, t) => e.ids?.itemGroupLabel?.(t) ?? `combobox:${e.id}:optgroup-label:${t}`, X = (e, t) => e.ids?.item?.(t) ?? `combobox:${e.id}:option:${t}`, L = (e) => e.getById(x(e)), R = (e) => e.getById(D(e)), Z = (e) => e.getById(ae(e)), z = (e) => e.getById(ne(e)), F = (e) => e.getById(oe(e)), Ke = (e) => e.getById(se(e)), k = (e, t) => {
  if (t == null) return null;
  const i = `[role=option][data-value="${CSS.escape(t)}"]`;
  return Ue(L(e), i);
}, W = (e) => {
  const t = R(e);
  e.isActiveElement(t) || t?.focus({ preventScroll: !0 }), ie(t);
}, $e = (e) => {
  const t = F(e);
  e.isActiveElement(t) || t?.focus({ preventScroll: !0 });
};
function ot(e, t) {
  const { context: i, prop: l, state: n, send: o, scope: s, computed: c, event: v } = e, O = l("translations"), g = l("collection"), d = !!l("disabled"), V = c("isInteractive"), C = !!l("invalid"), G = !!l("required"), N = !!l("readOnly"), p = n.hasTag("open"), w = n.hasTag("focused"), S = l("composite"), y = i.get("highlightedValue"), A = i.get("currentPlacement"), re = A ? be(A) : void 0, ue = Le({
    ...l("positioning"),
    placement: A
  });
  function U(a) {
    const r = g.getItemDisabled(a.item), h = g.getItemValue(a.item);
    return Ee(h, () => `[zag-js] No value found for item ${JSON.stringify(a.item)}`), {
      value: h,
      disabled: !!(d || r),
      highlighted: y === h,
      selected: i.get("value").includes(h)
    };
  }
  return {
    focused: w,
    open: p,
    inputValue: i.get("inputValue"),
    highlightedValue: y,
    highlightedItem: i.get("highlightedItem"),
    value: i.get("value"),
    valueAsString: c("valueAsString"),
    hasSelectedItems: c("hasSelectedItems"),
    selectedItems: c("selectedItems"),
    collection: l("collection"),
    multiple: !!l("multiple"),
    disabled: !!d,
    syncSelectedItems() {
      o({ type: "SELECTED_ITEMS.SYNC" });
    },
    reposition(a = {}) {
      o({ type: "POSITIONING.SET", options: a });
    },
    setHighlightValue(a) {
      o({ type: "HIGHLIGHTED_VALUE.SET", value: a });
    },
    clearHighlightValue() {
      o({ type: "HIGHLIGHTED_VALUE.CLEAR" });
    },
    selectValue(a) {
      o({ type: "ITEM.SELECT", value: a });
    },
    setValue(a) {
      o({ type: "VALUE.SET", value: a });
    },
    setInputValue(a, r = "script") {
      o({ type: "INPUT_VALUE.SET", value: a, src: r });
    },
    clearValue(a) {
      a != null ? o({ type: "ITEM.CLEAR", value: a }) : o({ type: "VALUE.CLEAR" });
    },
    focus() {
      R(s)?.focus();
    },
    setOpen(a, r = "script") {
      n.hasTag("open") !== a && o({ type: a ? "OPEN" : "CLOSE", src: r });
    },
    getRootProps() {
      return t.element({
        ...m.root.attrs,
        dir: l("dir"),
        id: _e(s),
        "data-invalid": u(C),
        "data-readonly": u(N)
      });
    },
    getLabelProps() {
      return t.label({
        ...m.label.attrs,
        dir: l("dir"),
        htmlFor: D(s),
        id: $(s),
        "data-readonly": u(N),
        "data-disabled": u(d),
        "data-invalid": u(C),
        "data-required": u(G),
        "data-focus": u(w),
        onClick(a) {
          S || (a.preventDefault(), F(s)?.focus({ preventScroll: !0 }));
        }
      });
    },
    getControlProps() {
      return t.element({
        ...m.control.attrs,
        dir: l("dir"),
        id: ne(s),
        "data-state": p ? "open" : "closed",
        "data-focus": u(w),
        "data-disabled": u(d),
        "data-invalid": u(C)
      });
    },
    getPositionerProps() {
      return t.element({
        ...m.positioner.attrs,
        dir: l("dir"),
        id: ae(s),
        style: ue.floating
      });
    },
    getInputProps() {
      return t.input({
        ...m.input.attrs,
        dir: l("dir"),
        "aria-invalid": B(C),
        "data-invalid": u(C),
        "data-autofocus": u(l("autoFocus")),
        name: l("name"),
        form: l("form"),
        disabled: d,
        required: l("required"),
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "none",
        spellCheck: "false",
        readOnly: N,
        placeholder: l("placeholder"),
        id: D(s),
        type: "text",
        role: "combobox",
        defaultValue: i.get("inputValue"),
        "aria-autocomplete": c("autoComplete") ? "both" : "list",
        "aria-controls": x(s),
        "aria-expanded": p,
        "data-state": p ? "open" : "closed",
        "aria-activedescendant": y ? X(s, y) : void 0,
        onClick(a) {
          a.defaultPrevented || l("openOnClick") && V && o({ type: "INPUT.CLICK", src: "input-click" });
        },
        onFocus() {
          d || o({ type: "INPUT.FOCUS" });
        },
        onBlur() {
          d || o({ type: "INPUT.BLUR" });
        },
        onChange(a) {
          o({ type: "INPUT.CHANGE", value: a.currentTarget.value, src: "input-change" });
        },
        onKeyDown(a) {
          if (a.defaultPrevented || !V || a.ctrlKey || a.shiftKey || Ve(a)) return;
          const r = l("openOnKeyPress"), h = a.ctrlKey || a.metaKey || a.shiftKey, f = !0, H = {
            ArrowDown(T) {
              !r && !p || (o({ type: T.altKey ? "OPEN" : "INPUT.ARROW_DOWN", keypress: f, src: "arrow-key" }), T.preventDefault());
            },
            ArrowUp() {
              !r && !p || (o({ type: a.altKey ? "CLOSE" : "INPUT.ARROW_UP", keypress: f, src: "arrow-key" }), a.preventDefault());
            },
            Home(T) {
              h || (o({ type: "INPUT.HOME", keypress: f }), p && T.preventDefault());
            },
            End(T) {
              h || (o({ type: "INPUT.END", keypress: f }), p && T.preventDefault());
            },
            Enter(T) {
              o({ type: "INPUT.ENTER", keypress: f, src: "item-select" });
              const de = y != null, he = l("alwaysSubmitOnEnter"), pe = c("isCustomValue") && !l("allowCustomValue");
              if (p && !he && (de || pe) && T.preventDefault(), y == null) return;
              const _ = k(s, y);
              Ce(_) && l("navigate")?.({ value: y, node: _, href: _.href });
            },
            Escape() {
              o({ type: "INPUT.ESCAPE", keypress: f, src: "escape-key" }), a.preventDefault();
            }
          }, ce = q(a, { dir: l("dir") }), ge = H[ce];
          ge?.(a);
        }
      });
    },
    getTriggerProps(a = {}) {
      return t.button({
        ...m.trigger.attrs,
        dir: l("dir"),
        id: oe(s),
        "aria-haspopup": S ? "listbox" : "dialog",
        type: "button",
        tabIndex: a.focusable ? void 0 : -1,
        "aria-label": O.triggerLabel,
        "aria-expanded": p,
        "data-state": p ? "open" : "closed",
        "aria-controls": p ? x(s) : void 0,
        disabled: d,
        "data-invalid": u(C),
        "data-focusable": u(a.focusable),
        "data-readonly": u(N),
        "data-disabled": u(d),
        onFocus() {
          a.focusable && o({ type: "INPUT.FOCUS", src: "trigger" });
        },
        onClick(r) {
          r.defaultPrevented || V && M(r) && o({ type: "TRIGGER.CLICK", src: "trigger-click" });
        },
        onPointerDown(r) {
          V && r.pointerType !== "touch" && M(r) && (r.preventDefault(), queueMicrotask(() => {
            W(s);
          }));
        },
        onKeyDown(r) {
          if (r.defaultPrevented || S) return;
          const h = {
            ArrowDown() {
              o({ type: "INPUT.ARROW_DOWN", src: "arrow-key" });
            },
            ArrowUp() {
              o({ type: "INPUT.ARROW_UP", src: "arrow-key" });
            }
          }, f = q(r, { dir: l("dir") }), H = h[f];
          H && (H(r), r.preventDefault());
        }
      });
    },
    getContentProps() {
      return t.element({
        ...m.content.attrs,
        dir: l("dir"),
        id: x(s),
        role: S ? "listbox" : "dialog",
        tabIndex: -1,
        hidden: !p,
        "data-state": p ? "open" : "closed",
        "data-placement": A,
        "data-side": re,
        "aria-labelledby": $(s),
        "aria-multiselectable": l("multiple") && S ? !0 : void 0,
        "data-empty": u(g.size === 0),
        onPointerDown(a) {
          M(a) && a.preventDefault();
        }
      });
    },
    getListProps() {
      return t.element({
        ...m.list.attrs,
        role: S ? void 0 : "listbox",
        "data-empty": u(g.size === 0),
        "aria-labelledby": $(s),
        "aria-multiselectable": l("multiple") && !S ? !0 : void 0
      });
    },
    getClearTriggerProps() {
      return t.button({
        ...m.clearTrigger.attrs,
        dir: l("dir"),
        id: se(s),
        type: "button",
        tabIndex: -1,
        disabled: d,
        "data-invalid": u(C),
        "aria-label": O.clearTriggerLabel,
        "aria-controls": D(s),
        hidden: !i.get("value").length,
        onPointerDown(a) {
          M(a) && a.preventDefault();
        },
        onClick(a) {
          a.defaultPrevented || V && o({ type: "VALUE.CLEAR", src: "clear-trigger" });
        }
      });
    },
    getItemState: U,
    getItemProps(a) {
      const r = U(a), h = r.value;
      return t.element({
        ...m.item.attrs,
        dir: l("dir"),
        id: X(s, h),
        role: "option",
        tabIndex: -1,
        "data-highlighted": u(r.highlighted),
        "data-state": r.selected ? "checked" : "unchecked",
        "aria-selected": B(r.selected),
        "aria-disabled": B(r.disabled),
        "data-disabled": u(r.disabled),
        "data-value": r.value,
        onPointerMove() {
          r.disabled || r.highlighted || o({ type: "ITEM.POINTER_MOVE", value: h });
        },
        onPointerLeave() {
          a.persistFocus || r.disabled || !v.previous()?.type.includes("POINTER") || o({ type: "ITEM.POINTER_LEAVE", value: h });
        },
        onClick(f) {
          Ie(f) || ve(f) || fe(f) || r.disabled || o({ type: "ITEM.CLICK", src: "item-select", value: h });
        }
      });
    },
    getItemTextProps(a) {
      const r = U(a);
      return t.element({
        ...m.itemText.attrs,
        dir: l("dir"),
        "data-state": r.selected ? "checked" : "unchecked",
        "data-disabled": u(r.disabled),
        "data-highlighted": u(r.highlighted)
      });
    },
    getItemIndicatorProps(a) {
      const r = U(a);
      return t.element({
        "aria-hidden": !0,
        ...m.itemIndicator.attrs,
        dir: l("dir"),
        "data-state": r.selected ? "checked" : "unchecked",
        hidden: !r.selected
      });
    },
    getItemGroupProps(a) {
      const { id: r } = a;
      return t.element({
        ...m.itemGroup.attrs,
        dir: l("dir"),
        id: Be(s, r),
        "aria-labelledby": Q(s, r),
        "data-empty": u(g.size === 0),
        role: "group"
      });
    },
    getItemGroupLabelProps(a) {
      const { htmlFor: r } = a;
      return t.element({
        ...m.itemGroupLabel.attrs,
        dir: l("dir"),
        id: Q(s, r),
        role: "presentation"
      });
    }
  };
}
var { guards: We, createMachine: qe, choose: Ye } = Oe(), { and: I, not: b } = We, st = qe({
  props({ props: e }) {
    return {
      loopFocus: !0,
      openOnClick: !1,
      defaultValue: [],
      defaultInputValue: "",
      closeOnSelect: !e.multiple,
      allowCustomValue: !1,
      alwaysSubmitOnEnter: !1,
      inputBehavior: "none",
      selectionBehavior: e.multiple ? "clear" : "replace",
      openOnKeyPress: !0,
      openOnChange: !0,
      composite: !0,
      navigate({ node: t }) {
        Ge(t);
      },
      collection: le.empty(),
      ...e,
      positioning: {
        placement: "bottom",
        sameWidth: !0,
        ...e.positioning
      },
      translations: {
        triggerLabel: "Toggle suggestions",
        clearTriggerLabel: "Clear value",
        ...e.translations
      }
    };
  },
  initialState({ prop: e }) {
    return e("open") || e("defaultOpen") ? "open.suggesting" : "closed.idle";
  },
  context({ prop: e, bindable: t, getContext: i, getEvent: l }) {
    const n = e("value") ?? e("defaultValue") ?? [], o = e("collection").findMany(n);
    return {
      currentPlacement: t(() => ({
        defaultValue: void 0
      })),
      value: t(() => ({
        defaultValue: e("defaultValue"),
        value: e("value"),
        isEqual: Se,
        hash(s) {
          return s.join(",");
        },
        onChange(s) {
          const c = i(), v = e("collection"), O = c.get("selectedItemMap"), g = K({
            values: s,
            collection: v,
            selectedItemMap: O
          }), d = e("value") ?? s, V = d === s ? g : K({
            values: d,
            collection: v,
            selectedItemMap: g.nextSelectedItemMap
          });
          c.set("selectedItemMap", V.nextSelectedItemMap), e("onValueChange")?.({ value: s, items: g.selectedItems });
        }
      })),
      highlightedValue: t(() => ({
        defaultValue: e("defaultHighlightedValue") || null,
        value: e("highlightedValue"),
        onChange(s) {
          const c = e("collection").find(s);
          e("onHighlightChange")?.({ highlightedValue: s, highlightedItem: c });
        }
      })),
      inputValue: t(() => {
        let s = e("inputValue") || e("defaultInputValue");
        const c = e("value") || e("defaultValue");
        if (!s.trim() && !e("multiple")) {
          const v = e("collection").stringifyMany(c);
          s = P(e("selectionBehavior"), {
            preserve: s || v,
            replace: v,
            clear: ""
          });
        }
        return {
          defaultValue: s,
          value: e("inputValue"),
          onChange(v) {
            const O = l(), g = (O.previousEvent || O).src;
            e("onInputValueChange")?.({ inputValue: v, reason: g });
          }
        };
      }),
      highlightedItem: t(() => {
        const s = e("highlightedValue");
        return { defaultValue: e("collection").find(s) };
      }),
      selectedItemMap: t(() => ({
        defaultValue: ke({
          selectedItems: o,
          collection: e("collection")
        })
      }))
    };
  },
  computed: {
    isInputValueEmpty: ({ context: e }) => e.get("inputValue").length === 0,
    isInteractive: ({ prop: e }) => !(e("readOnly") || e("disabled")),
    autoComplete: ({ prop: e }) => e("inputBehavior") === "autocomplete",
    autoHighlight: ({ prop: e }) => e("inputBehavior") === "autohighlight",
    hasSelectedItems: ({ context: e }) => e.get("value").length > 0,
    selectedItems: ({ context: e, prop: t }) => Ne({
      values: e.get("value"),
      collection: t("collection"),
      selectedItemMap: e.get("selectedItemMap")
    }),
    valueAsString: ({ computed: e, prop: t }) => t("collection").stringifyItems(e("selectedItems")),
    isCustomValue: ({ context: e, computed: t }) => e.get("inputValue") !== t("valueAsString")
  },
  watch({ context: e, prop: t, track: i, action: l, send: n }) {
    i([() => e.hash("value")], () => {
      l(["syncSelectedItems"]);
    }), i([() => e.get("inputValue")], () => {
      l(["syncInputValue"]);
    }), i([() => e.get("highlightedValue")], () => {
      l(["syncHighlightedItem", "autofillInputValue", "announceHighlightedItem"]);
    }), i([() => t("open")], () => {
      l(["toggleVisibility"]);
    }), i([() => t("collection").toString()], () => {
      n({ type: "CHILDREN_CHANGE" });
    });
  },
  on: {
    "SELECTED_ITEMS.SYNC": {
      actions: ["syncSelectedItems"]
    },
    "HIGHLIGHTED_VALUE.SET": {
      actions: ["setHighlightedValue"]
    },
    "HIGHLIGHTED_VALUE.CLEAR": {
      actions: ["clearHighlightedValue"]
    },
    "ITEM.SELECT": {
      actions: ["selectItem"]
    },
    "ITEM.CLEAR": {
      actions: ["clearItem"]
    },
    "VALUE.SET": {
      actions: ["setValue"]
    },
    "INPUT_VALUE.SET": {
      actions: ["setInputValue"]
    },
    "POSITIONING.SET": {
      actions: ["reposition"]
    }
  },
  entry: Ye([
    {
      guard: "autoFocus",
      actions: ["setInitialFocus"]
    }
  ]),
  states: {
    closed: {
      tags: ["closed"],
      initial: "idle",
      states: {
        idle: {
          tags: ["idle"],
          entry: ["scrollContentToTop", "clearHighlightedValue"],
          on: {
            "CONTROLLED.OPEN": {
              target: "open.interacting"
            },
            "TRIGGER.CLICK": [
              {
                guard: "isOpenControlled",
                actions: ["setInitialFocus", "highlightFirstSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["setInitialFocus", "highlightFirstSelectedItem", "invokeOnOpen"]
              }
            ],
            "INPUT.CLICK": [
              {
                guard: "isOpenControlled",
                actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
              }
            ],
            "INPUT.FOCUS": {
              target: "focused"
            },
            OPEN: [
              {
                guard: "isOpenControlled",
                actions: ["invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["invokeOnOpen"]
              }
            ],
            "VALUE.CLEAR": {
              target: "focused",
              actions: ["clearInputValue", "clearSelectedItems", "setInitialFocus"]
            }
          }
        },
        focused: {
          tags: ["focused"],
          entry: ["scrollContentToTop", "clearHighlightedValue"],
          on: {
            "CONTROLLED.OPEN": [
              {
                guard: "isChangeEvent",
                target: "open.suggesting"
              },
              {
                target: "open.interacting"
              }
            ],
            "INPUT.CHANGE": [
              {
                guard: I("isOpenControlled", "openOnChange"),
                actions: ["setInputValue", "invokeOnOpen", "highlightFirstItemIfNeeded"]
              },
              {
                guard: "openOnChange",
                target: "open.suggesting",
                actions: ["setInputValue", "invokeOnOpen", "highlightFirstItemIfNeeded"]
              },
              {
                actions: ["setInputValue"]
              }
            ],
            "LAYER.INTERACT_OUTSIDE": {
              target: "idle"
            },
            "INPUT.ESCAPE": {
              guard: I("isCustomValue", b("allowCustomValue")),
              actions: ["revertInputValue"]
            },
            "INPUT.BLUR": {
              target: "idle"
            },
            "INPUT.CLICK": [
              {
                guard: "isOpenControlled",
                actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["highlightFirstSelectedItem", "invokeOnOpen"]
              }
            ],
            "TRIGGER.CLICK": [
              {
                guard: "isOpenControlled",
                actions: ["setInitialFocus", "highlightFirstSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["setInitialFocus", "highlightFirstSelectedItem", "invokeOnOpen"]
              }
            ],
            "INPUT.ARROW_DOWN": [
              // == group 1 ==
              {
                guard: I("isOpenControlled", "autoComplete"),
                actions: ["invokeOnOpen"]
              },
              {
                guard: "autoComplete",
                target: "open.interacting",
                actions: ["invokeOnOpen"]
              },
              // == group 2 ==
              {
                guard: "isOpenControlled",
                actions: ["highlightFirstOrSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["highlightFirstOrSelectedItem", "invokeOnOpen"]
              }
            ],
            "INPUT.ARROW_UP": [
              // == group 1 ==
              {
                guard: I("isOpenControlled", "autoComplete"),
                actions: ["invokeOnOpen"]
              },
              {
                guard: "autoComplete",
                target: "open.interacting",
                actions: ["invokeOnOpen"]
              },
              // == group 2 ==
              {
                guard: "isOpenControlled",
                actions: ["highlightLastOrSelectedItem", "invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["highlightLastOrSelectedItem", "invokeOnOpen"]
              }
            ],
            OPEN: [
              {
                guard: "isOpenControlled",
                actions: ["invokeOnOpen"]
              },
              {
                target: "open.interacting",
                actions: ["invokeOnOpen"]
              }
            ],
            "VALUE.CLEAR": {
              actions: ["clearInputValue", "clearSelectedItems"]
            }
          }
        }
      }
    },
    open: {
      tags: ["open", "focused"],
      entry: ["setInitialFocus"],
      effects: [
        "trackFocusVisible",
        "scrollToHighlightedItem",
        "trackDismissableLayer",
        "trackPlacement",
        "trackLiveRegion"
      ],
      on: {
        "CONTROLLED.CLOSE": [
          {
            guard: "restoreFocus",
            target: "closed.focused",
            actions: ["setFinalFocus"]
          },
          {
            target: "closed.idle"
          }
        ],
        "INPUT.ENTER": [
          // == group 1 ==
          {
            guard: I("isOpenControlled", "isCustomValue", b("hasHighlightedItem"), b("allowCustomValue")),
            actions: ["revertInputValue", "invokeOnClose"]
          },
          {
            guard: I("isCustomValue", b("hasHighlightedItem"), b("allowCustomValue")),
            target: "closed.focused",
            actions: ["revertInputValue", "invokeOnClose"]
          },
          // == group 2 ==
          {
            guard: I("isOpenControlled", "closeOnSelect"),
            actions: ["selectHighlightedItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "closed.focused",
            actions: ["selectHighlightedItem", "invokeOnClose", "setFinalFocus"]
          },
          {
            actions: ["selectHighlightedItem"]
          }
        ],
        "ITEM.CLICK": [
          {
            guard: I("isOpenControlled", "closeOnSelect"),
            actions: ["selectItem", "invokeOnClose"]
          },
          {
            guard: "closeOnSelect",
            target: "closed.focused",
            actions: ["selectItem", "invokeOnClose", "setFinalFocus"]
          },
          {
            actions: ["selectItem"]
          }
        ],
        "TRIGGER.CLICK": [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed.focused",
            actions: ["invokeOnClose"]
          }
        ],
        "LAYER.INTERACT_OUTSIDE": [
          // == group 1 ==
          {
            guard: I("isOpenControlled", "isCustomValue", b("allowCustomValue")),
            actions: ["revertInputValue", "invokeOnClose"]
          },
          {
            guard: I("isCustomValue", b("allowCustomValue")),
            target: "closed.idle",
            actions: ["revertInputValue", "invokeOnClose"]
          },
          // == group 2 ==
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed.idle",
            actions: ["invokeOnClose"]
          }
        ],
        CLOSE: [
          {
            guard: "isOpenControlled",
            actions: ["invokeOnClose"]
          },
          {
            target: "closed.focused",
            actions: ["invokeOnClose", "setFinalFocus"]
          }
        ],
        "VALUE.CLEAR": [
          {
            guard: "isOpenControlled",
            actions: ["clearInputValue", "clearSelectedItems", "invokeOnClose"]
          },
          {
            target: "closed.focused",
            actions: ["clearInputValue", "clearSelectedItems", "invokeOnClose", "setFinalFocus"]
          }
        ]
      },
      initial: "interacting",
      states: {
        interacting: {
          on: {
            CHILDREN_CHANGE: [
              {
                guard: "isHighlightedItemRemoved",
                actions: ["clearHighlightedValue"]
              },
              {
                actions: ["scrollToHighlightedItem"]
              }
            ],
            "INPUT.HOME": {
              actions: ["highlightFirstItem"]
            },
            "INPUT.END": {
              actions: ["highlightLastItem"]
            },
            "INPUT.ARROW_DOWN": [
              {
                guard: I("autoComplete", "isLastItemHighlighted"),
                actions: ["clearHighlightedValue", "scrollContentToTop"]
              },
              {
                actions: ["highlightNextItem"]
              }
            ],
            "INPUT.ARROW_UP": [
              {
                guard: I("autoComplete", "isFirstItemHighlighted"),
                actions: ["clearHighlightedValue"]
              },
              {
                actions: ["highlightPrevItem"]
              }
            ],
            "INPUT.CHANGE": [
              {
                guard: "autoComplete",
                target: "suggesting",
                actions: ["setInputValue"]
              },
              {
                target: "suggesting",
                actions: ["clearHighlightedValue", "setInputValue"]
              }
            ],
            "ITEM.POINTER_MOVE": {
              actions: ["setHighlightedValue"]
            },
            "ITEM.POINTER_LEAVE": {
              actions: ["clearHighlightedValue"]
            },
            "LAYER.ESCAPE": [
              {
                guard: I("isOpenControlled", "autoComplete"),
                actions: ["syncInputValue", "invokeOnClose"]
              },
              {
                guard: "autoComplete",
                target: "closed.focused",
                actions: ["syncInputValue", "invokeOnClose"]
              },
              {
                guard: "isOpenControlled",
                actions: ["invokeOnClose"]
              },
              {
                target: "closed.focused",
                actions: ["invokeOnClose", "setFinalFocus"]
              }
            ]
          }
        },
        suggesting: {
          on: {
            CHILDREN_CHANGE: [
              {
                guard: I("isHighlightedItemRemoved", "hasCollectionItems", "autoHighlight"),
                actions: ["clearHighlightedValue", "highlightFirstItem"]
              },
              {
                guard: "isHighlightedItemRemoved",
                actions: ["clearHighlightedValue"]
              },
              {
                guard: "autoHighlight",
                actions: ["highlightFirstItem"]
              }
            ],
            "INPUT.ARROW_DOWN": {
              target: "interacting",
              actions: ["highlightNextItem"]
            },
            "INPUT.ARROW_UP": {
              target: "interacting",
              actions: ["highlightPrevItem"]
            },
            "INPUT.HOME": {
              target: "interacting",
              actions: ["highlightFirstItem"]
            },
            "INPUT.END": {
              target: "interacting",
              actions: ["highlightLastItem"]
            },
            "INPUT.CHANGE": {
              actions: ["setInputValue"]
            },
            "LAYER.ESCAPE": [
              {
                guard: "isOpenControlled",
                actions: ["invokeOnClose"]
              },
              {
                target: "closed.focused",
                actions: ["invokeOnClose"]
              }
            ],
            "ITEM.POINTER_MOVE": {
              target: "interacting",
              actions: ["setHighlightedValue"]
            },
            "ITEM.POINTER_LEAVE": {
              actions: ["clearHighlightedValue"]
            }
          }
        }
      }
    }
  },
  implementations: {
    guards: {
      isInputValueEmpty: ({ computed: e }) => e("isInputValueEmpty"),
      autoComplete: ({ computed: e, prop: t }) => e("autoComplete") && !t("multiple"),
      autoHighlight: ({ computed: e }) => e("autoHighlight"),
      isFirstItemHighlighted: ({ prop: e, context: t }) => e("collection").firstValue === t.get("highlightedValue"),
      isLastItemHighlighted: ({ prop: e, context: t }) => e("collection").lastValue === t.get("highlightedValue"),
      isCustomValue: ({ computed: e }) => e("isCustomValue"),
      allowCustomValue: ({ prop: e }) => !!e("allowCustomValue"),
      hasHighlightedItem: ({ context: e }) => e.get("highlightedValue") != null,
      closeOnSelect: ({ prop: e }) => !!e("closeOnSelect"),
      isOpenControlled: ({ prop: e }) => e("open") != null,
      openOnChange: ({ prop: e, context: t }) => {
        const i = e("openOnChange");
        return Pe(i) ? i : !!i?.({ inputValue: t.get("inputValue") });
      },
      restoreFocus: ({ event: e }) => {
        const t = e.restoreFocus ?? e.previousEvent?.restoreFocus;
        return t == null ? !0 : !!t;
      },
      isChangeEvent: ({ event: e }) => e.previousEvent?.type === "INPUT.CHANGE",
      autoFocus: ({ prop: e }) => !!e("autoFocus"),
      isHighlightedItemRemoved: ({ prop: e, context: t }) => !e("collection").has(t.get("highlightedValue")),
      hasCollectionItems: ({ prop: e }) => e("collection").size > 0
    },
    effects: {
      trackFocusVisible({ scope: e }) {
        return He({ root: e.getRootNode?.() });
      },
      trackDismissableLayer({ send: e, prop: t, scope: i }) {
        return t("disableLayer") ? void 0 : xe(() => L(i), {
          type: "listbox",
          defer: !0,
          exclude: () => [R(i), F(i), Ke(i)],
          onFocusOutside: t("onFocusOutside"),
          onPointerDownOutside: t("onPointerDownOutside"),
          onInteractOutside: t("onInteractOutside"),
          onEscapeKeyDown(n) {
            n.preventDefault(), n.stopPropagation(), e({ type: "LAYER.ESCAPE", src: "escape-key" });
          },
          onDismiss() {
            e({ type: "LAYER.INTERACT_OUTSIDE", src: "interact-outside", restoreFocus: !1 });
          }
        });
      },
      trackLiveRegion({ refs: e, scope: t }) {
        const i = Ae({
          level: "assertive",
          document: t.getDoc()
        });
        return e.set("liveRegion", i), () => i.destroy();
      },
      trackPlacement({ context: e, prop: t, scope: i }) {
        const l = () => z(i) || F(i), n = () => Z(i);
        return e.set("currentPlacement", t("positioning").placement), j(l, n, {
          ...t("positioning"),
          defer: !0,
          onComplete(o) {
            e.set("currentPlacement", o.placement);
          }
        });
      },
      scrollToHighlightedItem({ context: e, prop: t, scope: i }) {
        const l = R(i);
        let n = [];
        const o = (v) => {
          if (Fe() === "pointer") return;
          const g = e.get("highlightedValue");
          if (!g) return;
          const d = L(i), V = t("scrollToIndexFn");
          if (V) {
            const N = t("collection").indexOf(g);
            V({
              index: N,
              immediate: v,
              getElement: () => k(i, g)
            });
            return;
          }
          const C = k(i, g), G = E(() => {
            J(C, { rootEl: d, block: "nearest" });
          });
          n.push(G);
        }, s = E(() => {
          Re("virtual"), o(!0);
        });
        n.push(s);
        const c = De(l, {
          attributes: ["aria-activedescendant"],
          callback: () => o(!1)
        });
        return n.push(c), () => {
          n.forEach((v) => v());
        };
      }
    },
    actions: {
      reposition({ context: e, prop: t, scope: i, event: l }) {
        j(() => z(i), () => Z(i), {
          ...t("positioning"),
          ...l.options,
          defer: !0,
          listeners: !1,
          onComplete(s) {
            e.set("currentPlacement", s.placement);
          }
        });
      },
      setHighlightedValue({ context: e, event: t }) {
        t.value != null && e.set("highlightedValue", t.value);
      },
      clearHighlightedValue({ context: e }) {
        e.set("highlightedValue", null);
      },
      selectHighlightedItem(e) {
        const { context: t, prop: i } = e, l = i("collection"), n = t.get("highlightedValue");
        if (!n || !l.has(n)) return;
        const o = i("multiple") ? Y(t.get("value"), n) : [n];
        i("onSelect")?.({ value: o, itemValue: n }), t.set("value", o);
        const s = P(i("selectionBehavior"), {
          preserve: t.get("inputValue"),
          replace: l.stringifyMany(o),
          clear: ""
        });
        t.set("inputValue", s);
      },
      scrollToHighlightedItem({ context: e, prop: t, scope: i }) {
        Me(() => {
          const l = e.get("highlightedValue");
          if (l == null) return;
          const n = k(i, l), o = L(i), s = t("scrollToIndexFn");
          if (s) {
            const c = t("collection").indexOf(l);
            s({
              index: c,
              immediate: !0,
              getElement: () => k(i, l)
            });
            return;
          }
          J(n, { rootEl: o, block: "nearest" });
        });
      },
      selectItem(e) {
        const { context: t, event: i, flush: l, prop: n } = e;
        i.value != null && l(() => {
          const o = n("multiple") ? Y(t.get("value"), i.value) : [i.value];
          n("onSelect")?.({ value: o, itemValue: i.value }), t.set("value", o);
          const s = P(n("selectionBehavior"), {
            preserve: t.get("inputValue"),
            replace: n("collection").stringifyMany(o),
            clear: ""
          });
          t.set("inputValue", s);
        });
      },
      clearItem(e) {
        const { context: t, event: i, flush: l, prop: n } = e;
        i.value != null && l(() => {
          const o = Te(t.get("value"), i.value);
          t.set("value", o);
          const s = P(n("selectionBehavior"), {
            preserve: t.get("inputValue"),
            replace: n("collection").stringifyMany(o),
            clear: ""
          });
          t.set("inputValue", s);
        });
      },
      setInitialFocus({ scope: e }) {
        E(() => {
          W(e);
        });
      },
      setFinalFocus({ scope: e }) {
        E(() => {
          F(e)?.dataset.focusable == null ? W(e) : $e(e);
        });
      },
      syncInputValue({ context: e, scope: t, event: i }) {
        const l = R(t);
        l && (l.value = e.get("inputValue"), queueMicrotask(() => {
          i.current().type !== "INPUT.CHANGE" && ie(l);
        }));
      },
      setInputValue({ context: e, event: t }) {
        e.set("inputValue", t.value);
      },
      clearInputValue({ context: e }) {
        e.set("inputValue", "");
      },
      revertInputValue({ context: e, prop: t, computed: i }) {
        const l = t("selectionBehavior"), n = P(l, {
          replace: i("hasSelectedItems") ? i("valueAsString") : "",
          preserve: e.get("inputValue"),
          clear: ""
        });
        e.set("inputValue", n);
      },
      setValue(e) {
        const { context: t, flush: i, event: l, prop: n } = e;
        i(() => {
          t.set("value", l.value);
          const o = P(n("selectionBehavior"), {
            preserve: t.get("inputValue"),
            replace: n("collection").stringifyMany(l.value),
            clear: ""
          });
          t.set("inputValue", o);
        });
      },
      clearSelectedItems(e) {
        const { context: t, flush: i, prop: l } = e;
        i(() => {
          t.set("value", []);
          const n = P(l("selectionBehavior"), {
            preserve: t.get("inputValue"),
            replace: l("collection").stringifyMany([]),
            clear: ""
          });
          t.set("inputValue", n);
        });
      },
      scrollContentToTop({ prop: e, scope: t }) {
        const i = e("scrollToIndexFn");
        if (i) {
          const l = e("collection").firstValue;
          i({
            index: 0,
            immediate: !0,
            getElement: () => k(t, l)
          });
        } else {
          const l = L(t);
          if (!l) return;
          l.scrollTop = 0;
        }
      },
      invokeOnOpen({ prop: e, event: t, context: i }) {
        const l = ee(t);
        e("onOpenChange")?.({ open: !0, reason: l, value: i.get("value") });
      },
      invokeOnClose({ prop: e, event: t, context: i }) {
        const l = ee(t);
        e("onOpenChange")?.({ open: !1, reason: l, value: i.get("value") });
      },
      highlightFirstItem({ context: e, prop: t, scope: i }) {
        (L(i) ? queueMicrotask : E)(() => {
          const n = t("collection").firstValue;
          n && e.set("highlightedValue", n);
        });
      },
      highlightFirstItemIfNeeded({ computed: e, action: t }) {
        e("autoHighlight") && t(["highlightFirstItem"]);
      },
      highlightLastItem({ context: e, prop: t, scope: i }) {
        (L(i) ? queueMicrotask : E)(() => {
          const n = t("collection").lastValue;
          n && e.set("highlightedValue", n);
        });
      },
      highlightNextItem({ context: e, prop: t }) {
        let i = null;
        const l = e.get("highlightedValue"), n = t("collection");
        l ? (i = n.getNextValue(l), !i && t("loopFocus") && (i = n.firstValue)) : i = n.firstValue, i && e.set("highlightedValue", i);
      },
      highlightPrevItem({ context: e, prop: t }) {
        let i = null;
        const l = e.get("highlightedValue"), n = t("collection");
        l ? (i = n.getPreviousValue(l), !i && t("loopFocus") && (i = n.lastValue)) : i = n.lastValue, i && e.set("highlightedValue", i);
      },
      highlightFirstSelectedItem({ context: e, prop: t }) {
        E(() => {
          const [i] = t("collection").sort(e.get("value"));
          i && e.set("highlightedValue", i);
        });
      },
      highlightFirstOrSelectedItem({ context: e, prop: t, computed: i }) {
        E(() => {
          let l = null;
          i("hasSelectedItems") ? l = t("collection").sort(e.get("value"))[0] : l = t("collection").firstValue, l && e.set("highlightedValue", l);
        });
      },
      highlightLastOrSelectedItem({ context: e, prop: t, computed: i }) {
        E(() => {
          const l = t("collection");
          let n = null;
          i("hasSelectedItems") ? n = l.sort(e.get("value"))[0] : n = l.lastValue, n && e.set("highlightedValue", n);
        });
      },
      autofillInputValue({ context: e, computed: t, prop: i, event: l, scope: n }) {
        const o = R(n), s = i("collection");
        if (!t("autoComplete") || !o || !l.keypress) return;
        const c = s.stringify(e.get("highlightedValue"));
        E(() => {
          o.value = c || e.get("inputValue");
        });
      },
      syncSelectedItems(e) {
        queueMicrotask(() => {
          const { context: t, prop: i } = e, l = i("collection"), n = t.get("value"), o = t.get("selectedItemMap"), s = K({ values: n, collection: l, selectedItemMap: o });
          t.set("selectedItemMap", s.nextSelectedItemMap);
          const c = P(i("selectionBehavior"), {
            preserve: t.get("inputValue"),
            replace: l.stringifyMany(n),
            clear: ""
          });
          t.set("inputValue", c);
        });
      },
      syncHighlightedItem({ context: e, prop: t }) {
        const i = t("collection").find(e.get("highlightedValue"));
        e.set("highlightedItem", i);
      },
      announceHighlightedItem({ context: e, prop: t, refs: i }) {
        if (!ye()) return;
        const l = e.get("highlightedValue"), n = l ? t("collection").stringifyItem(t("collection").find(l)) : null;
        if (!n) return;
        const o = l ? e.get("value").includes(l) : !1;
        i.get("liveRegion")?.announce(o ? `${n}, selected` : n);
      },
      toggleVisibility({ event: e, send: t, prop: i }) {
        t({ type: i("open") ? "CONTROLLED.OPEN" : "CONTROLLED.CLOSE", previousEvent: e });
      }
    }
  }
});
function ee(e) {
  return (e.previousEvent || e).src;
}
export {
  le as a,
  ot as c,
  st as m
};
