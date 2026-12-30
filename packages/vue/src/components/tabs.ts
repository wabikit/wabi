import * as tabs from "@zag-js/tabs"
import type { PropTypes } from "@zag-js/vue"
import type { ComputedRef, PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.tabs
const value = { value: { type: String, required: true as const } }
const context = createContext<{ api: ComputedRef<tabs.Api<PropTypes>> }>("Tabs")

export const Tabs = part("Tabs", "div", {
  recipe: r.root,
  props: {
    id: String, modelValue: String, defaultValue: String,
    variant: { type: String as PropType<"standard" | "pill" | "underline">, default: "standard" },
    activationMode: { type: String as PropType<"automatic" | "manual">, default: "automatic" },
  },
  emits: { "update:modelValue": (_value: string) => true },
  setup(props, { emit }) {
    const { api } = useZag(tabs.machine, tabs.connect, () => ({
      id: props.id, value: props.modelValue, defaultValue: props.defaultValue, activationMode: props.activationMode,
      onValueChange: ({ value }) => emit("update:modelValue", value),
    }))
    context.provide({ api })
    return () => ({ attrs: { ...api.value.getRootProps(), "data-variant": props.variant } })
  },
})
export const TabsList = part("TabsList", "div", {
  recipe: r.list,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getListProps() })
  },
})
export const TabsTrigger = part("TabsTrigger", "button", {
  recipe: r.trigger,
  props: { ...value, disabled: Boolean },
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getTriggerProps(props) })
  },
})
export const TabsContent = part("TabsContent", "div", {
  recipe: r.content,
  props: value,
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getContentProps(props) })
  },
})
