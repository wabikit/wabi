import * as combobox from "@zag-js/combobox"
import type { PropTypes } from "@zag-js/vue"
import { computed, h, ref, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { checkIcon, chevronDown } from "../lib/icons"
import { usePortal, visibility } from "../lib/overlay"
import { mergeAttrs, part } from "../lib/part"
import { portalProp, useZag } from "../lib/zag"

const r = recipes.combobox

export interface ComboboxOption { value: string; label: string; disabled?: boolean }

interface ComboboxContext {
  api: ComputedRef<combobox.Api<PropTypes, ComboboxOption>>
  portal: ComputedRef<boolean>
}
const context = createContext<ComboboxContext>("Combobox")
const toMachine = (value?: string) => (value === undefined ? undefined : value ? [value] : [])

/**
 * Use v-model; "" means nothing is selected. Typing filters `items` by label.
 * For server results set :filter="false" and replace `items` on @search.
 */
export const Combobox = part("Combobox", "div", {
  recipe: r.root,
  props: {
    id: String, name: String,
    items: { type: Array as PropType<ComboboxOption[]>, required: true as const },
    modelValue: String, defaultValue: String,
    placeholder: { type: String, default: "Select an option..." },
    disabled: Boolean, filter: { type: Boolean, default: true }, ...portalProp,
  },
  emits: { "update:modelValue": (_value: string) => true, search: (_query: string) => true },
  setup(props, { emit }) {
    const query = ref("")
    const collection = computed(() => {
      const wanted = query.value.trim().toLowerCase()
      const items = props.filter && wanted ? props.items.filter((item) => item.label.toLowerCase().includes(wanted)) : props.items
      return combobox.collection({ items })
    })
    const { api } = useZag(combobox.machine, combobox.connect, () => ({
      id: props.id, collection: collection.value, placeholder: props.placeholder, disabled: props.disabled,
      value: toMachine(props.modelValue), defaultValue: toMachine(props.defaultValue),
      onValueChange: ({ value }) => emit("update:modelValue", value[0] ?? ""),
      onOpenChange: ({ open }) => { if (!open) query.value = "" },
      onInputValueChange: ({ inputValue, reason }) => {
        if (reason !== "input-change") return
        query.value = inputValue
        emit("search", inputValue)
      },
    }))
    context.provide({ api: api as ComboboxContext["api"], portal: computed(() => props.portal) })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [
        slot(),
        props.name && h("input", { type: "hidden", name: props.name, value: api.value.value[0] ?? "", disabled: props.disabled }),
      ],
    })
  },
})
export const ComboboxLabel = part("ComboboxLabel", "label", {
  recipe: r.label,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getLabelProps() })
  },
})
export const ComboboxControl = part("ComboboxControl", "div", {
  recipe: r.control,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getControlProps() })
  },
})
/** Without a ComboboxLabel, pass an aria-label. */
export const ComboboxInput = part("ComboboxInput", "input", {
  recipe: r.input,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getInputProps() })
  },
})
export const ComboboxTrigger = part("ComboboxTrigger", "button", {
  recipe: r.trigger,
  setup(_, { attrs }) {
    const { api } = context.use()
    return (slot) => ({
      attrs: { ...api.value.getTriggerProps(), "aria-label": attrs["aria-label"] ?? "Toggle options" },
      children: slot() ?? [chevronDown()],
    })
  },
})
/** Renders every matching item unless given a slot. */
export const ComboboxContent = part("ComboboxContent", "ul", {
  recipe: r.content,
  setup() {
    const { api, portal } = context.use()
    const teleport = usePortal(() => portal.value)
    return (slot) => ({
      // Nothing to show while no item matches.
      attrs: { ...api.value.getContentProps(), ...visibility(api.value.open && api.value.collection.size > 0) },
      children: slot() ?? api.value.collection.items.map((item) => h(ComboboxItem, { key: item.value, value: item.value })),
      wrap: (el) => teleport(h("div", mergeAttrs(api.value.getPositionerProps(), { class: r.positioner.base }), [el])),
    })
  },
})
/** Hidden while it does not match the query. The label defaults to the one in :items. */
export const ComboboxItem = part("ComboboxItem", "li", {
  recipe: r.item,
  props: { value: { type: String, required: true as const } },
  setup(props) {
    const { api } = context.use()
    return (slot) => {
      const item = api.value.collection.find(props.value)
      if (!item) return { attrs: { hidden: true }, children: null }
      return {
        attrs: api.value.getItemProps({ item }),
        children: [
          h("span", api.value.getItemTextProps({ item }) as object, (slot() ?? item.label) as any),
          h("span", mergeAttrs(api.value.getItemIndicatorProps({ item }), { class: r.item_indicator.base }), [checkIcon()]),
        ],
      }
    }
  },
})
const status = { "aria-live": "polite", "aria-atomic": "true" }
/** Place it outside ComboboxContent and toggle it with v-if. */
export const ComboboxLoading = part("ComboboxLoading", "div", { defaults: status, setup: () => () => ({ class: "px-2 py-1.5 text-sm text-muted-foreground" }) })
export const ComboboxError = part("ComboboxError", "div", { defaults: status, setup: () => () => ({ class: "px-2 py-1.5 text-sm text-destructive" }) })
