import { p as S, r as de, m as x } from "./part-Bb0-4wn7.js";
import { c as re } from "./context-B4x2VTXs.js";
import { c as le, d as c, i as G, J as W, g as ge, S as se, a as ue, aa as oe, X as ce, f as he, u as M, w as pe, aw as K, R as Te, x as ve, e as Ie, o as fe } from "./zag-QztyoWie.js";
import { t as Ee } from "./index-knPJES5E.js";
import { c as me } from "./index-CLnWhsKP.js";
import { i as Ve, p as ye, n as Ae, q as Y } from "./query-Z7RvwDG0.js";
import { d as be, s as q, t as Le } from "./form-DogVZcYI.js";
import { r as y } from "./raf-BdJpLtVt.js";
import { g as Pe } from "./computed-style-wiEGlIwd.js";
import { i as _e } from "./caret-CjTRDlTZ.js";
import { h as I, d as Ce, c as Re, w as U, u as w, r as De, o as Se, a as H, b as Oe } from "./mount-SnJmq5X-.js";
var xe = le("tagsInput").parts(
  "root",
  "label",
  "control",
  "input",
  "clearTrigger",
  "item",
  "itemPreview",
  "itemInput",
  "itemText",
  "itemDeleteTrigger"
), T = xe.build(), X = (e) => e.ids?.root ?? `tags-input:${e.id}`, k = (e) => e.ids?.input ?? `tags-input:${e.id}:input`, we = (e) => e.ids?.clearBtn ?? `tags-input:${e.id}:clear-btn`, J = (e) => e.ids?.hiddenInput ?? `tags-input:${e.id}:hidden-input`, Ne = (e) => e.ids?.label ?? `tags-input:${e.id}:label`, Be = (e) => e.ids?.control ?? `tags-input:${e.id}:control`, D = (e, t) => e.ids?.item?.(t) ?? `tags-input:${e.id}:tag:${t.value}:${t.index}`, Ue = (e, t) => e.ids?.itemDeleteTrigger?.(t) ?? `${D(e, t)}:delete-btn`, j = (e, t) => e.ids?.itemInput?.(t) ?? `${D(e, t)}:input`, He = (e) => `${e}:input`, z = (e, t) => e.getById(He(t)), ke = (e) => Y(Z(e), "[data-part=item]"), Fe = (e, t) => e.getById(j(e, t)), Z = (e) => e.getById(X(e)), A = (e) => e.getById(k(e)), Q = (e) => e.getById(J(e)), m = (e) => Y(Z(e), "[data-part=item-preview]:not([data-disabled])"), $e = (e) => m(e)[0], Ge = (e) => m(e)[m(e).length - 1], We = (e, t) => ye(m(e), t, !1), Me = (e, t) => Ae(m(e), t, !1), Ke = (e, t) => m(e)[t], C = (e, t) => Ve(m(e), t), qe = (e) => {
  const t = e.closest("[data-part=item-preview]");
  t && (t.dataset.deleteIntent = "");
}, ze = (e) => {
  const t = e.closest("[data-part=item-preview]");
  t && delete t.dataset.deleteIntent;
}, Ye = (e, t) => {
  const i = Q(e);
  i && be(i, { value: t });
};
function Xe(e, t) {
  const { state: i, send: a, computed: d, prop: n, scope: r, context: o } = e, g = d("isInteractive"), h = !!n("disabled"), p = !!n("readOnly"), v = !!n("required"), b = n("invalid") || d("isOverflowing"), B = n("translations"), F = i.hasTag("focused"), ae = i.matches("editing:tag"), L = d("count") === 0;
  function P(l) {
    const s = D(r, l), u = o.get("editedTagId"), V = o.get("highlightedTagId");
    return {
      id: s,
      editing: ae && u === s,
      highlighted: s === V,
      disabled: !!(l.disabled || h)
    };
  }
  return {
    empty: L,
    inputValue: o.get("inputValue"),
    value: o.get("value"),
    valueAsString: d("valueAsString"),
    count: d("count"),
    atMax: d("isAtMax"),
    setValue(l) {
      a({ type: "SET_VALUE", value: l });
    },
    clearValue(l) {
      a(l ? { type: "CLEAR_TAG", id: l } : { type: "CLEAR_VALUE" });
    },
    addValue(l) {
      a({ type: "ADD_TAG", value: l });
    },
    setValueAtIndex(l, s) {
      a({ type: "SET_VALUE_AT_INDEX", index: l, value: s });
    },
    setInputValue(l) {
      a({ type: "SET_INPUT_VALUE", value: l });
    },
    clearInputValue() {
      a({ type: "SET_INPUT_VALUE", value: "" });
    },
    focus() {
      A(r)?.focus();
    },
    getItemState: P,
    getRootProps() {
      return t.element({
        dir: n("dir"),
        ...T.root.attrs,
        "data-invalid": c(b),
        "data-readonly": c(p),
        "data-disabled": c(h),
        "data-focus": c(F),
        "data-empty": c(L),
        id: X(r),
        onPointerDown() {
          g && a({ type: "POINTER_DOWN" });
        }
      });
    },
    getLabelProps() {
      return t.label({
        ...T.label.attrs,
        "data-disabled": c(h),
        "data-invalid": c(b),
        "data-readonly": c(p),
        "data-required": c(v),
        id: Ne(r),
        dir: n("dir"),
        htmlFor: k(r)
      });
    },
    getControlProps() {
      return t.element({
        id: Be(r),
        ...T.control.attrs,
        dir: n("dir"),
        tabIndex: p ? 0 : void 0,
        "data-disabled": c(h),
        "data-readonly": c(p),
        "data-invalid": c(b),
        "data-focus": c(F)
      });
    },
    getInputProps() {
      return t.input({
        ...T.input.attrs,
        dir: n("dir"),
        "data-invalid": c(b),
        "aria-invalid": ue(b),
        "data-readonly": c(p),
        "data-empty": c(L),
        maxLength: n("maxLength"),
        id: k(r),
        defaultValue: o.get("inputValue"),
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "none",
        enterKeyHint: "done",
        disabled: h || p,
        placeholder: L ? n("placeholder") : void 0,
        onInput(l) {
          const s = se(l), u = l.currentTarget.value;
          if (s.inputType === "insertFromPaste") {
            a({ type: "PASTE", value: u });
            return;
          }
          if (Je(u, n("delimiter"))) {
            a({ type: "DELIMITER_KEY" });
            return;
          }
          a({ type: "TYPE", value: u, key: s.inputType });
        },
        onFocus() {
          queueMicrotask(() => {
            a({ type: "FOCUS" });
          });
        },
        onKeyDown(l) {
          if (l.defaultPrevented || W(l)) return;
          const s = l.currentTarget, u = s.getAttribute("role") === "combobox", V = s.ariaExpanded === "true", O = {
            ArrowDown() {
              a({ type: "ARROW_DOWN" });
            },
            ArrowLeft() {
              u && V || a({ type: "ARROW_LEFT" });
            },
            ArrowRight(_) {
              o.get("highlightedTagId") && _.preventDefault(), !(u && V) && a({ type: "ARROW_RIGHT" });
            },
            Escape(_) {
              _.preventDefault(), a({ type: "ESCAPE" });
            },
            Backspace() {
              a({ type: "BACKSPACE" });
            },
            Delete() {
              a({ type: "DELETE" });
            },
            Enter(_) {
              const ne = s.getAttribute("aria-activedescendant");
              u && V && ne || (a({ type: "ENTER" }), _.preventDefault());
            }
          }, ie = ge(l, { dir: n("dir") }), $ = O[ie];
          if ($) {
            $(l);
            return;
          }
        }
      });
    },
    getHiddenInputProps() {
      return t.input({
        type: "text",
        hidden: !0,
        name: n("name"),
        form: n("form"),
        disabled: h,
        readOnly: p,
        required: n("required"),
        id: J(r),
        defaultValue: d("valueAsString")
      });
    },
    getItemProps(l) {
      return t.element({
        ...T.item.attrs,
        dir: n("dir"),
        "data-value": l.value,
        "data-disabled": c(h)
      });
    },
    getItemPreviewProps(l) {
      const s = P(l);
      return t.element({
        ...T.itemPreview.attrs,
        id: s.id,
        dir: n("dir"),
        hidden: s.editing,
        "data-value": l.value,
        "data-disabled": c(h),
        "data-highlighted": c(s.highlighted),
        onPointerDown(u) {
          !g || s.disabled || G(u) && (u.preventDefault(), a({ type: "POINTER_DOWN_TAG", id: s.id }));
        },
        onDoubleClick() {
          !g || s.disabled || a({ type: "DOUBLE_CLICK_TAG", id: s.id });
        }
      });
    },
    getItemTextProps(l) {
      const s = P(l);
      return t.element({
        ...T.itemText.attrs,
        dir: n("dir"),
        "data-disabled": c(h),
        "data-highlighted": c(s.highlighted)
      });
    },
    getItemInputProps(l) {
      const s = P(l);
      return t.input({
        ...T.itemInput.attrs,
        dir: n("dir"),
        "aria-label": B?.tagEdited?.(l.value),
        disabled: h,
        id: j(r, l),
        tabIndex: -1,
        hidden: !s.editing,
        maxLength: n("maxLength"),
        defaultValue: s.editing ? o.get("editedTagValue") : "",
        onInput(u) {
          a({ type: "TAG_INPUT_TYPE", value: u.currentTarget.value });
        },
        onBlur(u) {
          queueMicrotask(() => {
            a({ type: "TAG_INPUT_BLUR", target: u.relatedTarget, id: s.id });
          });
        },
        onKeyDown(u) {
          if (u.defaultPrevented || W(u)) return;
          const O = {
            Enter() {
              a({ type: "TAG_INPUT_ENTER" });
            },
            Escape() {
              a({ type: "TAG_INPUT_ESCAPE" });
            }
          }[u.key];
          O && (u.preventDefault(), O(u));
        }
      });
    },
    getItemDeleteTriggerProps(l) {
      const s = P(l);
      return t.button({
        ...T.itemDeleteTrigger.attrs,
        dir: n("dir"),
        "data-disabled": c(s.disabled),
        "aria-disabled": s.disabled,
        "data-highlighted": c(s.highlighted),
        id: Ue(r, l),
        type: "button",
        disabled: s.disabled,
        "aria-label": B?.deleteTagTriggerLabel?.(l.value),
        tabIndex: -1,
        onPointerDown(u) {
          G(u) && (g || u.preventDefault());
        },
        onPointerMove(u) {
          g && qe(u.currentTarget);
        },
        onPointerLeave(u) {
          g && ze(u.currentTarget);
        },
        onClick(u) {
          u.defaultPrevented || g && a({ type: "CLICK_DELETE_TAG", id: s.id });
        }
      });
    },
    getClearTriggerProps() {
      return t.button({
        ...T.clearTrigger.attrs,
        dir: n("dir"),
        id: we(r),
        type: "button",
        "data-readonly": c(p),
        disabled: h,
        "aria-label": B?.clearTriggerLabel,
        hidden: L,
        onClick() {
          g && a({ type: "CLEAR_VALUE" });
        }
      });
    }
  };
}
function Je(e, t) {
  return t ? typeof t == "string" ? e.endsWith(t) : new RegExp(`${t.source}$`).test(e) : !1;
}
function je(e) {
  if (!e) return;
  const t = Pe(e);
  return "box-sizing:" + t.boxSizing + ";border-left:" + t.borderLeftWidth + " solid red;border-right:" + t.borderRightWidth + " solid red;font-family:" + t.fontFamily + ";font-feature-settings:" + t.fontFeatureSettings + ";font-kerning:" + t.fontKerning + ";font-size:" + t.fontSize + ";font-stretch:" + t.fontStretch + ";font-style:" + t.fontStyle + ";font-variant:" + t.fontVariant + ";font-variant-caps:" + t.fontVariantCaps + ";font-variant-ligatures:" + t.fontVariantLigatures + ";font-variant-numeric:" + t.fontVariantNumeric + ";font-weight:" + t.fontWeight + ";letter-spacing:" + t.letterSpacing + ";margin-left:" + t.marginLeft + ";margin-right:" + t.marginRight + ";padding-left:" + t.paddingLeft + ";padding-right:" + t.paddingRight + ";text-indent:" + t.textIndent + ";text-transform:" + t.textTransform;
}
function Ze(e) {
  const t = e.createElement("div");
  return t.id = "ghost", t.style.cssText = "display:inline-block;height:0;overflow:hidden;position:absolute;top:0;visibility:hidden;white-space:nowrap;", e.body.appendChild(t), t;
}
function Qe(e) {
  if (!e) return;
  const t = oe(e), i = ce(e), a = Ze(t), d = je(e);
  d && (a.style.cssText += d);
  function n() {
    i.requestAnimationFrame(() => {
      a.innerHTML = e.value;
      const r = i.getComputedStyle(a);
      e?.style.setProperty("width", r.width);
    });
  }
  return n(), e?.addEventListener("input", n), e?.addEventListener("change", n), () => {
    t.body.removeChild(a), e?.removeEventListener("input", n), e?.removeEventListener("change", n);
  };
}
var { and: R, not: E, or: et } = ve(), tt = he({
  props({ props: e }) {
    return {
      dir: "ltr",
      addOnPaste: !1,
      editable: !0,
      validate: () => !0,
      allowDuplicates: !1,
      delimiter: ",",
      defaultValue: [],
      defaultInputValue: "",
      max: 1 / 0,
      sanitizeValue: (t) => t.trim(),
      ...e,
      translations: {
        clearTriggerLabel: "Clear all tags",
        deleteTagTriggerLabel: (t) => `Delete tag ${t}`,
        tagAdded: (t) => `Added tag ${t}`,
        tagsPasted: (t) => `Pasted ${t.length} tags`,
        tagEdited: (t) => `Editing tag ${t}. Press enter to save or escape to cancel.`,
        tagUpdated: (t) => `Tag update to ${t}`,
        tagDeleted: (t) => `Tag ${t} deleted`,
        tagSelected: (t) => `Tag ${t} selected. Press enter to edit, delete or backspace to remove.`,
        ...e.translations
      }
    };
  },
  initialState({ prop: e }) {
    return e("autoFocus") ? "focused:input" : "idle";
  },
  refs() {
    return {
      liveRegion: null,
      log: { current: null, prev: null }
    };
  },
  context({ bindable: e, prop: t }) {
    return {
      value: e(() => ({
        defaultValue: t("defaultValue"),
        value: t("value"),
        isEqual: Te,
        hash(i) {
          return i.join(", ");
        },
        onChange(i) {
          t("onValueChange")?.({ value: i });
        }
      })),
      inputValue: e(() => ({
        sync: !0,
        defaultValue: t("defaultInputValue"),
        value: t("inputValue"),
        onChange(i) {
          t("onInputValueChange")?.({ inputValue: i });
        }
      })),
      fieldsetDisabled: e(() => ({ defaultValue: !1 })),
      editedTagValue: e(() => ({ defaultValue: "" })),
      editedTagId: e(() => ({ defaultValue: null })),
      editedTagIndex: e(() => ({
        defaultValue: null,
        sync: !0
      })),
      highlightedTagId: e(() => ({
        defaultValue: null,
        sync: !0,
        onChange(i) {
          t("onHighlightChange")?.({ highlightedValue: i });
        }
      }))
    };
  },
  computed: {
    count: ({ context: e }) => e.get("value").length,
    valueAsString: ({ context: e }) => e.hash("value"),
    sanitizedInputValue: ({ context: e, prop: t }) => t("sanitizeValue")(e.get("inputValue")),
    isDisabled: ({ prop: e }) => !!e("disabled"),
    isInteractive: ({ prop: e }) => !(e("readOnly") || e("disabled")),
    isAtMax: ({ context: e, prop: t }) => e.get("value").length === t("max"),
    isOverflowing: ({ context: e, prop: t }) => e.get("value").length > t("max")
  },
  watch({ track: e, context: t, action: i, computed: a, refs: d }) {
    e([() => t.get("editedTagValue")], () => {
      i(["syncEditedTagInputValue"]);
    }), e([() => t.get("inputValue")], () => {
      i(["syncInputValue"]);
    }), e([() => t.get("highlightedTagId")], () => {
      i(["logHighlightedTag"]);
    }), e([() => a("isOverflowing")], () => {
      i(["invokeOnInvalid"]);
    }), e([() => JSON.stringify(d.get("log"))], () => {
      i(["announceLog"]);
    });
  },
  effects: ["trackLiveRegion", "trackFormControlState"],
  exit: ["clearLog"],
  on: {
    DOUBLE_CLICK_TAG: {
      // internal: true,
      guard: "isTagEditable",
      target: "editing:tag",
      actions: ["setEditedId"]
    },
    POINTER_DOWN_TAG: {
      // internal: true,
      target: "navigating:tag",
      actions: ["highlightTag", "focusInput"]
    },
    CLICK_DELETE_TAG: {
      target: "focused:input",
      actions: ["deleteTag"]
    },
    SET_INPUT_VALUE: {
      actions: ["setInputValue"]
    },
    SET_VALUE: {
      actions: ["setValue"]
    },
    CLEAR_TAG: {
      actions: ["deleteTag"]
    },
    SET_VALUE_AT_INDEX: {
      actions: ["setValueAtIndex"]
    },
    CLEAR_VALUE: {
      actions: ["clearTags", "clearInputValue", "focusInput"]
    },
    ADD_TAG: {
      actions: ["addTag"]
    },
    INSERT_TAG: {
      // (!isAtMax || allowOverflow) && !inputValueIsEmpty
      guard: R(et(E("isAtMax"), "allowOverflow"), E("isInputValueEmpty")),
      actions: ["addTag", "clearInputValue"]
    },
    EXTERNAL_BLUR: [
      { guard: "addOnBlur", actions: ["raiseInsertTagEvent"] },
      { guard: "clearOnBlur", actions: ["clearInputValue"] }
    ]
  },
  states: {
    idle: {
      on: {
        FOCUS: {
          target: "focused:input"
        },
        POINTER_DOWN: {
          guard: E("hasHighlightedTag"),
          target: "focused:input"
        }
      }
    },
    "focused:input": {
      tags: ["focused"],
      entry: ["focusInput", "clearHighlightedId"],
      effects: ["trackInteractOutside"],
      on: {
        TYPE: {
          actions: ["setInputValue"]
        },
        BLUR: [
          {
            guard: "addOnBlur",
            target: "idle",
            actions: ["raiseInsertTagEvent"]
          },
          {
            guard: "clearOnBlur",
            target: "idle",
            actions: ["clearInputValue"]
          },
          { target: "idle" }
        ],
        ENTER: {
          actions: ["raiseInsertTagEvent"]
        },
        DELIMITER_KEY: {
          actions: ["raiseInsertTagEvent"]
        },
        ARROW_LEFT: {
          guard: R("hasTags", "isCaretAtStart"),
          target: "navigating:tag",
          actions: ["highlightLastTag"]
        },
        BACKSPACE: {
          target: "navigating:tag",
          guard: R("hasTags", "isCaretAtStart"),
          actions: ["highlightLastTag"]
        },
        DELETE: {
          guard: "hasHighlightedTag",
          actions: ["deleteHighlightedTag", "highlightTagAtIndex"]
        },
        PASTE: [
          {
            guard: "addOnPaste",
            actions: ["setInputValue", "addTagFromPaste"]
          },
          {
            actions: ["setInputValue"]
          }
        ]
      }
    },
    "navigating:tag": {
      tags: ["focused"],
      effects: ["trackInteractOutside"],
      on: {
        ARROW_RIGHT: [
          {
            guard: R("hasTags", "isCaretAtStart", E("isLastTagHighlighted")),
            actions: ["highlightNextTag"]
          },
          { target: "focused:input" }
        ],
        ARROW_LEFT: [
          {
            guard: E("isCaretAtStart"),
            target: "focused:input"
          },
          {
            actions: ["highlightPrevTag"]
          }
        ],
        BLUR: {
          target: "idle",
          actions: ["clearHighlightedId"]
        },
        ENTER: {
          guard: R("isTagEditable", "hasHighlightedTag"),
          target: "editing:tag",
          actions: ["setEditedId", "focusEditedTagInput"]
        },
        ARROW_DOWN: {
          target: "focused:input"
        },
        ESCAPE: {
          target: "focused:input"
        },
        TYPE: {
          target: "focused:input",
          actions: ["setInputValue"]
        },
        BACKSPACE: [
          {
            guard: E("isCaretAtStart"),
            target: "focused:input"
          },
          {
            guard: "isFirstTagHighlighted",
            actions: ["deleteHighlightedTag", "highlightFirstTag"]
          },
          {
            guard: "hasHighlightedTag",
            actions: ["deleteHighlightedTag", "highlightPrevTag"]
          },
          {
            actions: ["highlightLastTag"]
          }
        ],
        DELETE: [
          {
            guard: E("isCaretAtStart"),
            target: "focused:input"
          },
          {
            target: "focused:input",
            actions: ["deleteHighlightedTag", "highlightTagAtIndex"]
          }
        ],
        PASTE: [
          {
            guard: "addOnPaste",
            target: "focused:input",
            actions: ["setInputValue", "addTagFromPaste"]
          },
          {
            target: "focused:input",
            actions: ["setInputValue"]
          }
        ]
      }
    },
    "editing:tag": {
      tags: ["editing", "focused"],
      entry: ["focusEditedTagInput"],
      effects: ["autoResize"],
      on: {
        TAG_INPUT_TYPE: {
          actions: ["setEditedTagValue"]
        },
        TAG_INPUT_ESCAPE: {
          target: "navigating:tag",
          actions: ["clearEditedTagValue", "focusInput", "clearEditedId", "highlightTagAtIndex"]
        },
        TAG_INPUT_BLUR: [
          {
            guard: "isInputRelatedTarget",
            target: "navigating:tag",
            actions: ["clearEditedTagValue", "clearHighlightedId", "clearEditedId"]
          },
          {
            target: "idle",
            actions: ["clearEditedTagValue", "clearHighlightedId", "clearEditedId", "raiseExternalBlurEvent"]
          }
        ],
        TAG_INPUT_ENTER: [
          {
            guard: "isEditedTagEmpty",
            target: "navigating:tag",
            actions: ["deleteHighlightedTag", "focusInput", "clearEditedId", "highlightTagAtIndex"]
          },
          {
            target: "navigating:tag",
            actions: ["submitEditedTagValue", "focusInput", "clearEditedId", "highlightTagAtIndex"]
          }
        ]
      }
    }
  },
  implementations: {
    guards: {
      isInputRelatedTarget: ({ scope: e, event: t }) => t.relatedTarget === A(e),
      isAtMax: ({ computed: e }) => e("isAtMax"),
      hasHighlightedTag: ({ context: e }) => e.get("highlightedTagId") != null,
      isFirstTagHighlighted: ({ context: e, scope: t }) => {
        const i = e.get("value");
        return D(t, { value: i[0], index: 0 }) === e.get("highlightedTagId");
      },
      isEditedTagEmpty: ({ context: e, prop: t }) => t("sanitizeValue")(e.get("editedTagValue")) === "",
      isLastTagHighlighted: ({ context: e, scope: t }) => {
        const i = e.get("value"), a = i.length - 1;
        return D(t, { value: i[a], index: a }) === e.get("highlightedTagId");
      },
      isInputValueEmpty: ({ context: e, prop: t }) => t("sanitizeValue")(e.get("inputValue")).length === 0,
      hasTags: ({ context: e }) => e.get("value").length > 0,
      allowOverflow: ({ prop: e }) => !!e("allowOverflow"),
      autoFocus: ({ prop: e }) => !!e("autoFocus"),
      addOnBlur: ({ prop: e }) => e("blurBehavior") === "add",
      clearOnBlur: ({ prop: e }) => e("blurBehavior") === "clear",
      addOnPaste: ({ prop: e }) => !!e("addOnPaste"),
      isTagEditable: ({ prop: e }) => !!e("editable"),
      isCaretAtStart: ({ scope: e }) => _e(A(e))
    },
    effects: {
      trackInteractOutside({ scope: e, prop: t, send: i }) {
        return Ee(A(e), {
          exclude(a) {
            return ke(e).some((n) => Ie(n, a));
          },
          onFocusOutside: t("onFocusOutside"),
          onPointerDownOutside: t("onPointerDownOutside"),
          onInteractOutside(a) {
            t("onInteractOutside")?.(a), !a.defaultPrevented && i({ type: "BLUR", src: "interact-outside" });
          }
        });
      },
      trackFormControlState({ context: e, send: t, scope: i }) {
        return Le(Q(i), {
          onFieldsetDisabledChange(a) {
            e.set("fieldsetDisabled", a);
          },
          onFormReset() {
            const a = e.initial("value");
            t({ type: "SET_VALUE", value: a, src: "form-reset" });
          }
        });
      },
      autoResize({ context: e, prop: t, scope: i }) {
        let a;
        return queueMicrotask(() => {
          const d = e.get("editedTagValue"), n = e.get("editedTagIndex");
          if (!d || n == null || !t("editable")) return;
          const r = Fe(i, {
            value: d,
            index: n
          });
          a = Qe(r);
        }), () => {
          a?.();
        };
      },
      trackLiveRegion({ scope: e, refs: t }) {
        const i = me({
          level: "assertive",
          document: e.getDoc()
        });
        return t.set("liveRegion", i), () => i.destroy();
      }
    },
    actions: {
      raiseInsertTagEvent({ send: e }) {
        e({ type: "INSERT_TAG" });
      },
      raiseExternalBlurEvent({ send: e, event: t }) {
        e({ type: "EXTERNAL_BLUR", id: t.id });
      },
      dispatchChangeEvent({ scope: e, computed: t }) {
        Ye(e, t("valueAsString"));
      },
      highlightNextTag({ context: e, scope: t }) {
        const i = e.get("highlightedTagId");
        if (i == null) return;
        const a = Me(t, i);
        e.set("highlightedTagId", a?.id ?? null);
      },
      highlightFirstTag({ context: e, scope: t }) {
        y(() => {
          const i = $e(t);
          e.set("highlightedTagId", i?.id ?? null);
        });
      },
      highlightLastTag({ context: e, scope: t }) {
        const i = Ge(t);
        e.set("highlightedTagId", i?.id ?? null);
      },
      highlightPrevTag({ context: e, scope: t }) {
        const i = e.get("highlightedTagId");
        if (i == null) return;
        const a = We(t, i);
        e.set("highlightedTagId", a?.id ?? null);
      },
      highlightTag({ context: e, event: t }) {
        e.set("highlightedTagId", t.id);
      },
      highlightTagAtIndex({ context: e, scope: t }) {
        y(() => {
          const i = e.get("editedTagIndex");
          if (i == null) return;
          const a = Ke(t, i);
          a != null && (e.set("highlightedTagId", a.id), e.set("editedTagIndex", null));
        });
      },
      deleteTag({ context: e, scope: t, event: i, refs: a }) {
        const d = C(t, i.id), n = e.get("value")[d], r = a.get("log");
        a.set("log", {
          prev: r.current,
          current: { type: "delete", value: n }
        }), e.set("value", (o) => K(o, d));
      },
      deleteHighlightedTag({ context: e, scope: t, refs: i }) {
        const a = e.get("highlightedTagId");
        if (a == null) return;
        const d = C(t, a);
        e.set("editedTagIndex", d);
        const n = e.get("value"), r = i.get("log");
        i.set("log", {
          prev: r.current,
          current: { type: "delete", value: n[d] }
        }), e.set("value", (o) => K(o, d));
      },
      setEditedId({ context: e, event: t, scope: i }) {
        const a = e.get("highlightedTagId"), d = t.id ?? a;
        e.set("editedTagId", d);
        const n = C(i, d), r = e.get("value")[n];
        e.set("editedTagIndex", n), e.set("editedTagValue", r);
      },
      clearEditedId({ context: e }) {
        e.set("editedTagId", null);
      },
      clearEditedTagValue({ context: e }) {
        e.set("editedTagValue", "");
      },
      setEditedTagValue({ context: e, event: t }) {
        e.set("editedTagValue", t.value);
      },
      submitEditedTagValue({ context: e, scope: t, refs: i, prop: a }) {
        const d = e.get("editedTagId");
        if (!d) return;
        const n = C(t, d), r = e.get("editedTagValue"), o = e.get("value"), g = o.some((p, v) => v !== n && p === r);
        if (!a("allowDuplicates") && g || o[n] === r) return;
        e.set("value", (p) => {
          const v = p.slice();
          return v[n] = r, v;
        });
        const h = i.get("log");
        i.set("log", {
          prev: h.current,
          current: { type: "update", value: r }
        });
      },
      setValueAtIndex({ context: e, event: t, refs: i, prop: a }) {
        if (t.value) {
          const d = e.get("value"), n = d.some((o, g) => g !== t.index && o === t.value);
          if (!a("allowDuplicates") && n || d[t.index] === t.value) return;
          e.set("value", (o) => {
            const g = o.slice();
            return g[t.index] = t.value, g;
          });
          const r = i.get("log");
          i.set("log", {
            prev: r.current,
            current: { type: "update", value: t.value }
          });
        } else
          pe("You need to provide a value for the tag");
      },
      focusEditedTagInput({ context: e, scope: t }) {
        y(() => {
          const i = e.get("editedTagId");
          if (!i) return;
          z(t, i)?.select();
        });
      },
      setInputValue({ context: e, event: t }) {
        e.set("inputValue", t.value);
      },
      clearHighlightedId({ context: e }) {
        e.set("highlightedTagId", null);
      },
      focusInput({ scope: e }) {
        y(() => {
          A(e)?.focus();
        });
      },
      clearInputValue({ context: e }) {
        y(() => {
          e.set("inputValue", "");
        });
      },
      syncInputValue({ context: e, scope: t }) {
        const i = A(t);
        i && q(i, e.get("inputValue"));
      },
      syncEditedTagInputValue({ context: e, event: t, scope: i }) {
        const a = e.get("editedTagId") || e.get("highlightedTagId") || t.id;
        if (a == null) return;
        const d = z(i, a);
        d && q(d, e.get("editedTagValue"));
      },
      addTag({ context: e, event: t, computed: i, prop: a, refs: d }) {
        const n = t.value ?? i("sanitizedInputValue"), r = e.get("value");
        if (a("validate")?.({ inputValue: n, value: Array.from(r) })) {
          const g = a("allowDuplicates") ? r.concat(n) : M(r.concat(n));
          e.set("value", g);
          const h = d.get("log");
          d.set("log", {
            prev: h.current,
            current: { type: "add", value: n }
          });
        } else
          a("onValueInvalid")?.({ reason: "invalidTag" });
      },
      addTagFromPaste({ context: e, computed: t, prop: i, refs: a }) {
        y(() => {
          const d = t("sanitizedInputValue"), n = e.get("value"), r = i("sanitizeValue");
          if (i("validate")?.({
            inputValue: d,
            value: Array.from(n)
          })) {
            const g = i("delimiter"), h = g ? d.split(g).map(r) : [d], p = i("allowDuplicates") ? n.concat(...h) : M(n.concat(...h));
            e.set("value", p);
            const v = a.get("log");
            a.set("log", {
              prev: v.current,
              current: { type: "paste", values: h }
            });
          } else
            i("onValueInvalid")?.({ reason: "invalidTag" });
          e.set("inputValue", "");
        });
      },
      clearTags({ context: e, refs: t }) {
        e.set("value", []);
        const i = t.get("log");
        t.set("log", {
          prev: i.current,
          current: { type: "clear" }
        });
      },
      setValue({ context: e, event: t }) {
        e.set("value", t.value);
      },
      invokeOnInvalid({ prop: e, computed: t }) {
        t("isOverflowing") && e("onValueInvalid")?.({ reason: "rangeOverflow" });
      },
      clearLog({ refs: e }) {
        const t = e.get("log");
        t.prev = t.current = null;
      },
      logHighlightedTag({ refs: e, context: t, scope: i }) {
        const a = t.get("highlightedTagId"), d = e.get("log");
        if (a == null || !d.current) return;
        const n = C(i, a), r = t.get("value")[n], o = e.get("log");
        e.set("log", {
          prev: o.current,
          current: { type: "select", value: r }
        });
      },
      // queue logs with screen reader and get it announced
      announceLog({ refs: e, prop: t }) {
        const i = e.get("liveRegion"), a = t("translations"), d = e.get("log");
        if (!d.current || i == null) return;
        const n = i, { current: r, prev: o } = d;
        let g;
        switch (r.type) {
          case "add":
            g = a.tagAdded(r.value);
            break;
          case "delete":
            g = a.tagDeleted(r.value);
            break;
          case "update":
            g = a.tagUpdated(r.value);
            break;
          case "paste":
            g = a.tagsPasted(r.values);
            break;
          case "select":
            g = a.tagSelected(r.value), o?.type === "delete" ? g = `${a.tagDeleted(o.value)}. ${g}` : o?.type === "update" && (g = `${a.tagUpdated(o.value)}. ${g}`);
            break;
        }
        g && n.announce(g);
      }
    }
  }
});
const f = de.tags_input, N = re("TagsInput"), at = S("TagsInput", "div", {
  recipe: f.root,
  props: {
    id: String,
    name: String,
    modelValue: Array,
    defaultValue: Array,
    max: Number,
    editable: { type: Boolean, default: !0 },
    disabled: Boolean,
    placeholder: String
  },
  emits: { "update:modelValue": (e) => !0 },
  setup(e, { emit: t }) {
    const { api: i } = fe(tt, Xe, () => ({
      id: e.id,
      value: e.modelValue,
      defaultValue: e.defaultValue,
      max: e.max,
      editable: e.editable,
      disabled: e.disabled,
      onValueChange: ({ value: a }) => t("update:modelValue", a)
    }));
    return N.provide({ api: i }), (a) => ({
      attrs: i.value.getRootProps(),
      children: [
        a() ?? I(ee, () => I(te, { placeholder: e.placeholder })),
        ...(e.name ? i.value.value : []).map((d) => I("input", { type: "hidden", name: `${e.name}[]`, value: d, disabled: e.disabled }))
      ]
    });
  }
}), it = S("TagsInputLabel", "label", {
  recipe: f.label,
  setup() {
    const { api: e } = N.use();
    return () => ({ attrs: e.value.getLabelProps() });
  }
}), ee = S("TagsInputControl", "div", {
  recipe: f.control,
  setup() {
    const { api: e } = N.use();
    return (t) => ({
      attrs: e.value.getControlProps(),
      children: [
        ...e.value.value.map((i, a) => {
          const d = { value: i, index: a };
          return I("span", x(e.value.getItemProps(d), { key: `${a}-${i}`, class: f.item.base }), [
            I("span", x(e.value.getItemPreviewProps(d), { class: "inline-flex items-center gap-1" }), [
              I("span", e.value.getItemTextProps(d), i),
              I("button", x(e.value.getItemDeleteTriggerProps(d), { class: f.item_delete.base }), "×")
            ]),
            I("input", x(e.value.getItemInputProps(d), { class: f.item_input.base }))
          ]);
        }),
        t()
      ]
    });
  }
}), te = S("TagsInputInput", "input", {
  recipe: f.input,
  setup() {
    const { api: e } = N.use();
    return () => ({ attrs: e.value.getInputProps() });
  }
});
S("TagsInputError", "p", { recipe: f.error, defaults: { role: "alert" } });
const Tt = /* @__PURE__ */ Ce({
  __name: "basic",
  setup(e) {
    const t = De(["vue", "rails"]);
    return (i, a) => (Se(), Re(w(at), {
      modelValue: t.value,
      "onUpdate:modelValue": a[0] || (a[0] = (d) => t.value = d),
      name: "tags",
      max: 5,
      class: "max-w-md"
    }, {
      default: U(() => [
        H(w(it), null, {
          default: U(() => [...a[1] || (a[1] = [
            Oe("Tags", -1)
          ])]),
          _: 1
        }),
        H(w(ee), null, {
          default: U(() => [
            H(w(te), { placeholder: "Add a tag" })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  Tt as default
};
