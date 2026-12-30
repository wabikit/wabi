import * as accordion from "@zag-js/accordion"
import * as collapsible from "@zag-js/collapsible"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { chevronDown } from "../lib/icons"
import { visibility } from "../lib/overlay"
import { part } from "../lib/part"
import { openEmits, openProps, useZag } from "../lib/zag"

const r = recipes.accordion
const value = { value: { type: String, required: true as const } }

const context = createContext<{ api: ComputedRef<accordion.Api<PropTypes>> }>("Accordion")
/** Use v-model with the open values. */
export const Accordion = part("Accordion", "div", {
  props: {
    id: String, modelValue: Array as PropType<string[]>, defaultValue: Array as PropType<string[]>,
    multiple: Boolean, collapsible: { type: Boolean, default: true }, disabled: Boolean,
  },
  emits: { "update:modelValue": (_value: string[]) => true },
  setup(props, { emit }) {
    const { api } = useZag(accordion.machine, accordion.connect, () => ({
      id: props.id, value: props.modelValue, defaultValue: props.defaultValue,
      multiple: props.multiple, collapsible: props.collapsible, disabled: props.disabled,
      onValueChange: ({ value }) => emit("update:modelValue", value),
    }))
    context.provide({ api })
    return () => ({ attrs: api.value.getRootProps() })
  },
})
export const AccordionItem = part("AccordionItem", "div", {
  recipe: r.item,
  props: value,
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getItemProps(props) })
  },
})
export const AccordionTrigger = part("AccordionTrigger", "button", {
  recipe: r.trigger,
  props: { ...value, /** Heading level, 1 to 6. */ level: { type: Number, default: 3 } },
  setup(props) {
    const { api } = context.use()
    return (slot) => ({
      attrs: api.value.getItemTriggerProps({ value: props.value }),
      children: [slot(), chevronDown(r.trigger_icon.base)],
      wrap: (el) => h(`h${Math.min(6, Math.max(1, props.level))}`, { class: "flex" }, [el]),
    })
  },
})
export const AccordionContent = part("AccordionContent", "div", {
  recipe: r.content,
  props: value,
  setup(props) {
    const { api } = context.use()
    return (slot) => ({
      attrs: { ...api.value.getItemContentProps(props), ...visibility(api.value.value.includes(props.value)) },
      children: [h("div", { class: "overflow-hidden" }, [h("div", { class: "pb-4 pt-0" }, slot() as any)])],
    })
  },
})

const collapsibleContext = createContext<{ api: ComputedRef<collapsible.Api<PropTypes>> }>("Collapsible")
export const Collapsible = part("Collapsible", "div", {
  recipe: recipes.collapsible.root,
  props: { ...openProps, disabled: Boolean },
  emits: openEmits,
  setup(props, { emit }) {
    const { api } = useZag(collapsible.machine, collapsible.connect, () => ({
      id: props.id, open: props.open, defaultOpen: props.defaultOpen, disabled: props.disabled,
      onOpenChange: ({ open }) => emit("update:open", open),
    }))
    collapsibleContext.provide({ api })
    return (slot) => ({ attrs: api.value.getRootProps(), children: slot({ isOpen: api.value.open }) })
  },
})
export const CollapsibleTrigger = part("CollapsibleTrigger", "button", {
  recipe: recipes.collapsible.trigger,
  setup() {
    const { api } = collapsibleContext.use()
    return () => ({ attrs: api.value.getTriggerProps() })
  },
})
export const CollapsibleContent = part("CollapsibleContent", "div", {
  recipe: recipes.collapsible.content,
  setup() {
    const { api } = collapsibleContext.use()
    return (slot) => ({
      attrs: { ...api.value.getContentProps(), ...visibility(api.value.open) },
      children: [h("div", { class: "overflow-hidden" }, slot() as any)],
    })
  },
})
