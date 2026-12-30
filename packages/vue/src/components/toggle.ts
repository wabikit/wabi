import * as toggle from "@zag-js/toggle"
import * as toggleGroup from "@zag-js/toggle-group"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { part } from "../lib/part"
import { optionalBoolean, useZag } from "../lib/zag"

/** Use v-model with a boolean. */
export const Toggle = part("Toggle", "button", {
  recipe: recipes.toggle.root,
  props: { modelValue: optionalBoolean, defaultValue: Boolean, disabled: Boolean },
  emits: { "update:modelValue": (_pressed: boolean) => true },
  setup(props, { emit }) {
    const { api } = useZag(toggle.machine, toggle.connect, () => ({
      pressed: props.modelValue, defaultPressed: props.defaultValue, disabled: props.disabled,
      onPressedChange: (pressed: boolean) => emit("update:modelValue", pressed),
    }))
    return () => ({ attrs: api.value.getRootProps() })
  },
})

const context = createContext<{ api: ComputedRef<toggleGroup.Api<PropTypes>> }>("ToggleGroup")

/** Use v-model with the array of pressed values. */
export const ToggleGroup = part("ToggleGroup", "div", {
  recipe: recipes.toggle_group.root,
  props: {
    id: String, name: String, multiple: Boolean, disabled: Boolean,
    modelValue: Array as PropType<string[]>, defaultValue: Array as PropType<string[]>,
  },
  emits: { "update:modelValue": (_value: string[]) => true },
  setup(props, { emit }) {
    const { api } = useZag(toggleGroup.machine, toggleGroup.connect, () => ({
      id: props.id, multiple: props.multiple, disabled: props.disabled,
      value: props.modelValue, defaultValue: props.defaultValue,
      onValueChange: ({ value }) => emit("update:modelValue", value),
    }))
    context.provide({ api })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [
        slot(),
        ...(props.name ? api.value.value : []).map((value) =>
          h("input", { type: "hidden", name: props.multiple ? `${props.name}[]` : props.name, value, disabled: props.disabled })),
      ],
    })
  },
})
export const ToggleGroupItem = part("ToggleGroupItem", "button", {
  recipe: recipes.toggle_group.item,
  props: { value: { type: String, required: true as const }, disabled: Boolean },
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getItemProps(props) })
  },
})
