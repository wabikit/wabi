import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

const field = { modelValue: [String, Number], invalid: Boolean }
const emits = { "update:modelValue": (_value: string) => true }

const setup = (
  props: { modelValue?: string | number; invalid: boolean },
  { emit }: { emit: (event: string, value: string) => void },
) => () => ({
  attrs: {
    value: props.modelValue,
    "aria-invalid": props.invalid ? "true" : undefined,
    onInput: (event: Event) => emit("update:modelValue", (event.target as HTMLInputElement).value),
  },
})

export const Input = part("Input", "input", { recipe: recipes.input.root, props: field, emits, defaults: { type: "text" }, setup })
export const Textarea = part("Textarea", "textarea", { recipe: recipes.textarea.root, props: field, emits, setup })
export const Label = part("Label", "label", { recipe: recipes.label.root })
