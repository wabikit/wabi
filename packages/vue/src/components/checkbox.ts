import * as checkbox from "@zag-js/checkbox"
import * as zagSwitch from "@zag-js/switch"
import { h, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { cn } from "../lib/cn"
import { checkIcon } from "../lib/icons"
import { mergeAttrs, part } from "../lib/part"
import { optionalBoolean, useZag } from "../lib/zag"

const field = { id: String, name: String, disabled: Boolean, required: Boolean }
const forwarded = ["class", "aria-label"]

/** Use v-model. Label it with the slot, a <Label for> matching `id`, or aria-label. */
export const Checkbox = part("Checkbox", "label", {
  props: {
    ...field,
    modelValue: { type: [Boolean, String] as PropType<boolean | "indeterminate">, default: undefined },
    defaultValue: Boolean,
    value: { type: String, default: "1" },
  },
  emits: { "update:modelValue": (_checked: boolean) => true },
  setup(props, { attrs, emit }) {
    const { api } = useZag(checkbox.machine, checkbox.connect, () => ({
      ids: props.id ? { hiddenInput: props.id } : undefined,
      name: props.name, value: props.value, disabled: props.disabled, required: props.required,
      checked: props.modelValue, defaultChecked: props.defaultValue,
      onCheckedChange: ({ checked }) => emit("update:modelValue", checked === true),
    }))
    const r = recipes.checkbox
    return (slot) => {
      const label = slot()
      return {
        forwarded,
        class: r.wrapper.base,
        attrs: api.value.getRootProps(),
        children: [
          h("input", mergeAttrs(api.value.getHiddenInputProps(), {
            indeterminate: api.value.indeterminate,
            "aria-label": attrs["aria-label"], "aria-labelledby": label && !attrs["aria-label"] ? undefined : null,
          })),
          h("span", mergeAttrs(api.value.getControlProps(), { class: cn(r.root.base, attrs.class) }), [
            h("span", api.value.getIndicatorProps() as object, [
              api.value.indeterminate ? h("span", { class: "block h-0.5 w-2 bg-current" }) : checkIcon("h-3 w-3"),
            ]),
          ]),
          label && h("span", mergeAttrs(api.value.getLabelProps(), { class: r.label.base }), label as any),
        ],
      }
    }
  },
})

/** Use v-model. Label it with the slot, a <Label for> matching `id`, or aria-label. */
export const Switch = part("Switch", "label", {
  props: { ...field, modelValue: optionalBoolean, defaultValue: Boolean },
  emits: { "update:modelValue": (_checked: boolean) => true },
  setup(props, { attrs, emit }) {
    const { api } = useZag(zagSwitch.machine, zagSwitch.connect, () => ({
      ids: props.id ? { hiddenInput: props.id } : undefined,
      name: props.name, disabled: props.disabled, required: props.required,
      checked: props.modelValue, defaultChecked: props.defaultValue,
      onCheckedChange: ({ checked }) => emit("update:modelValue", checked),
    }))
    const r = recipes.switch
    return (slot) => {
      const label = slot()
      return {
        forwarded,
        class: r.wrapper.base,
        attrs: api.value.getRootProps(),
        children: [
          h("input", mergeAttrs(api.value.getHiddenInputProps(), {
            role: "switch", "aria-label": attrs["aria-label"], "aria-labelledby": label && !attrs["aria-label"] ? undefined : null,
          })),
          h("span", mergeAttrs(api.value.getControlProps(), { class: cn(r.root.base, attrs.class) }), [
            h("span", mergeAttrs(api.value.getThumbProps(), { class: r.thumb.base })),
          ]),
          label && h("span", mergeAttrs(api.value.getLabelProps(), { class: r.label.base }), label as any),
        ],
      }
    }
  },
})
