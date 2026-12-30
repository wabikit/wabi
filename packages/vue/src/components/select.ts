import * as select from "@zag-js/select"
import type { PropTypes } from "@zag-js/vue"
import { computed, h, ref, watchEffect, type ComputedRef, type PropType, type Ref } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { checkIcon, chevronDown } from "../lib/icons"
import { usePortal, visibility } from "../lib/overlay"
import { mergeAttrs, part } from "../lib/part"
import { portalProp, useZag } from "../lib/zag"

const r = recipes.select

export interface SelectOption { value: string; label: string; disabled?: boolean }

interface SelectContext {
  api: ComputedRef<select.Api<PropTypes, SelectOption>>
  portal: ComputedRef<boolean>
  placeholder: ComputedRef<string>
  /** The trigger's aria-label, reused to name the listbox. */
  label: Ref<string | undefined>
}
const context = createContext<SelectContext>("Select")

const toMachine = (value?: string) => (value === undefined ? undefined : value ? [value] : [])

/** Use v-model; "" means nothing is selected. */
export const Select = part("Select", "div", {
  recipe: r.root,
  props: {
    id: String,
    items: { type: Array as PropType<SelectOption[]>, required: true as const },
    modelValue: String, defaultValue: String, name: String, disabled: Boolean,
    placeholder: { type: String, default: "Select an option" },
    ...portalProp,
  },
  emits: { "update:modelValue": (_value: string) => true },
  setup(props, { emit }) {
    const collection = computed(() => select.collection({ items: props.items }))
    const { api } = useZag(select.machine, select.connect, () => ({
      id: props.id, collection: collection.value, name: props.name, disabled: props.disabled,
      value: toMachine(props.modelValue), defaultValue: toMachine(props.defaultValue),
      onValueChange: ({ value }) => emit("update:modelValue", value[0] ?? ""),
    }))
    context.provide({
      api: api as SelectContext["api"],
      portal: computed(() => props.portal), placeholder: computed(() => props.placeholder), label: ref(),
    })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [
        // Real <select> for form submission.
        h("select", api.value.getHiddenSelectProps() as object, [
          h("option", { value: "", selected: api.value.empty }, props.placeholder),
          ...props.items.map((item) =>
            h("option", { key: item.value, value: item.value, selected: api.value.value.includes(item.value) }, item.label)),
        ]),
        // Zag deselects every option when empty, which drops the field from the
        // form. Submit "" instead, as a native select with a blank option does.
        props.name && api.value.empty && h("input", { type: "hidden", name: props.name, value: "", disabled: props.disabled }),
        slot(),
      ],
    })
  },
})

/** Pass an aria-label: the visible text is the selected value, not a name. */
export const SelectTrigger = part("SelectTrigger", "button", {
  recipe: r.trigger,
  setup(_, { attrs }) {
    const { api, label } = context.use()
    watchEffect(() => (label.value = attrs["aria-label"] as string | undefined))
    return (slot) => ({
      attrs: api.value.getTriggerProps(),
      children: [slot(), h("span", mergeAttrs(api.value.getIndicatorProps(), { class: r.trigger_indicator.base }), [chevronDown()])],
    })
  },
})

export const SelectValue = part("SelectValue", "span", {
  recipe: r.value,
  setup() {
    const { api, placeholder } = context.use()
    return () => ({ attrs: api.value.getValueTextProps(), children: api.value.valueAsString || placeholder.value })
  },
})

export const SelectContent = part("SelectContent", "div", {
  recipe: r.content,
  setup(_, { attrs }) {
    const { api, portal, label } = context.use()
    const teleport = usePortal(() => portal.value)
    return (slot) => ({
      attrs: { "aria-label": attrs["aria-label"] ?? label.value, ...api.value.getContentProps(), ...visibility(api.value.open) },
      // The parent is the listbox and holds focus. A focusable <ul> with list
      // semantics in between would cut the options off from it.
      children: [h("ul", { "data-scope": "select", "data-part": "list", role: "presentation", class: r.list.base }, slot() as any)],
      wrap: (el) => teleport(h("div", mergeAttrs(api.value.getPositionerProps(), { class: r.positioner.base }), [el])),
    })
  },
})

/** The label defaults to the one in <Select :items>. */
export const SelectItem = part("SelectItem", "li", {
  recipe: r.item,
  props: { value: { type: String, required: true as const } },
  setup(props) {
    const { api } = context.use()
    return (slot) => {
      const item = api.value.collection.find(props.value)
      if (!item) throw new Error(`[wabi] SelectItem "${props.value}" is missing from <Select :items>`)
      return {
        attrs: api.value.getItemProps({ item }),
        children: [
          h("span", mergeAttrs(api.value.getItemIndicatorProps({ item }), { class: r.item_indicator.base }), [checkIcon()]),
          h("span", api.value.getItemTextProps({ item }) as object, (slot() ?? item.label) as any),
        ],
      }
    }
  },
})

/** Heading inside the list; a listbox may not own a bare <li>. */
export const SelectLabel = part("SelectLabel", "li", { recipe: r.label, defaults: { role: "presentation" } })
