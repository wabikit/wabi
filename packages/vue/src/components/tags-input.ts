import * as tagsInput from "@zag-js/tags-input"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { mergeAttrs, part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.tags_input
const context = createContext<{ api: ComputedRef<tagsInput.Api<PropTypes>> }>("TagsInput")

/** Use v-model with an array of strings. */
export const TagsInput = part("TagsInput", "div", {
  recipe: r.root,
  props: {
    id: String, name: String, modelValue: Array as PropType<string[]>, defaultValue: Array as PropType<string[]>,
    max: Number, editable: { type: Boolean, default: true }, disabled: Boolean, placeholder: String,
  },
  emits: { "update:modelValue": (_value: string[]) => true },
  setup(props, { emit }) {
    const { api } = useZag(tagsInput.machine, tagsInput.connect, () => ({
      id: props.id, value: props.modelValue, defaultValue: props.defaultValue,
      max: props.max, editable: props.editable, disabled: props.disabled,
      onValueChange: ({ value }) => emit("update:modelValue", value),
    }))
    context.provide({ api })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [
        slot() ?? h(TagsInputControl, () => h(TagsInputInput, { placeholder: props.placeholder })),
        ...(props.name ? api.value.value : []).map((value) => h("input", { type: "hidden", name: `${props.name}[]`, value, disabled: props.disabled })),
      ],
    })
  },
})
export const TagsInputLabel = part("TagsInputLabel", "label", {
  recipe: r.label,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getLabelProps() })
  },
})
/** Renders the tags, then its slot (the TagsInputInput). */
export const TagsInputControl = part("TagsInputControl", "div", {
  recipe: r.control,
  setup() {
    const { api } = context.use()
    return (slot) => ({
      attrs: api.value.getControlProps(),
      children: [
        ...api.value.value.map((value, index) => {
          const item = { value, index }
          return h("span", mergeAttrs(api.value.getItemProps(item), { key: `${index}-${value}`, class: r.item.base }), [
            h("span", mergeAttrs(api.value.getItemPreviewProps(item), { class: "inline-flex items-center gap-1" }), [
              h("span", api.value.getItemTextProps(item) as object, value),
              h("button", mergeAttrs(api.value.getItemDeleteTriggerProps(item), { class: r.item_delete.base }), "×"),
            ]),
            h("input", mergeAttrs(api.value.getItemInputProps(item), { class: r.item_input.base })),
          ])
        }),
        slot(),
      ],
    })
  },
})
/** Without a TagsInputLabel, pass an aria-label. */
export const TagsInputInput = part("TagsInputInput", "input", {
  recipe: r.input,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getInputProps() })
  },
})
export const TagsInputError = part("TagsInputError", "p", { recipe: r.error, defaults: { role: "alert" } })
