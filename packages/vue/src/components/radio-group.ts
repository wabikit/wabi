import * as radioGroup from "@zag-js/radio-group"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { mergeAttrs, part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.radio_group
const context = createContext<{ api: ComputedRef<radioGroup.Api<PropTypes>> }>("RadioGroup")

/** Use v-model. Pass an aria-label. */
export const RadioGroup = part("RadioGroup", "div", {
  recipe: r.root,
  props: { id: String, name: String, modelValue: String, defaultValue: String, disabled: Boolean },
  emits: { "update:modelValue": (_value: string) => true },
  setup(props, { emit }) {
    const { api } = useZag(radioGroup.machine, radioGroup.connect, () => ({
      id: props.id, name: props.name, value: props.modelValue, defaultValue: props.defaultValue, disabled: props.disabled,
      onValueChange: ({ value }) => emit("update:modelValue", value ?? ""),
    }))
    context.provide({ api })
    return () => ({ attrs: api.value.getRootProps() })
  },
})
export const RadioGroupItem = part("RadioGroupItem", "label", {
  recipe: r.item,
  props: { value: { type: String, required: true as const }, disabled: Boolean },
  setup(props) {
    const { api } = context.use()
    return (slot) => {
      const { checked } = api.value.getItemState(props)
      return {
        attrs: api.value.getItemProps(props),
        children: [
          h("input", api.value.getItemHiddenInputProps(props) as object),
          h("span", mergeAttrs(api.value.getItemControlProps(props), { class: r.control.base }), [
            h("span", { "data-state": checked ? "checked" : "unchecked", class: r.indicator.base }),
          ]),
          h("span", api.value.getItemTextProps(props) as object, slot() as any),
        ],
      }
    }
  },
})
