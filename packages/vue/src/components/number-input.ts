import * as numberInput from "@zag-js/number-input"
import * as pinInput from "@zag-js/pin-input"
import { computed, h, ref, watch, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { mergeAttrs, part } from "../lib/part"
import { classes } from "../lib/recipe"
import { useTypedText, useZag } from "../lib/zag"

const sizes = recipes.number_input.root.variants.size
const triggerWidth = { sm: "w-8", md: "w-10", lg: "w-11" }

/** Use v-model with a number; null when empty. */
export const NumberInput = part("NumberInput", "div", {
  props: {
    id: String, name: String,
    modelValue: { type: Number as PropType<number | null>, default: undefined },
    defaultValue: Number,
    min: Number, max: Number, step: { type: Number, default: 1 },
    precision: Number,
    format: { type: String as PropType<"decimal" | "currency" | "percent">, default: "decimal" },
    currency: { type: String, default: "USD" },
    locale: String,
    size: { type: String as PropType<keyof typeof sizes>, default: "md" },
    allowMouseWheel: Boolean, invalid: Boolean, disabled: Boolean,
  },
  emits: { "update:modelValue": (_value: number | null) => true },
  setup(props, { attrs, emit }) {
    // Zag works on the text being typed ("1." on the way to "1.5"), so keep that
    // text and only replace it when the caller sets a different number.
    const formatOptions = computed<Intl.NumberFormatOptions>(() => ({
      style: props.format,
      ...(props.format === "currency" && { currency: props.currency }),
      ...(props.precision !== undefined && { minimumFractionDigits: props.precision, maximumFractionDigits: props.precision }),
    }))
    // Zag reads the text as people of the locale write it: "1.5" is fifteen in German.
    const toText = (value?: number | null) =>
      value == null ? "" : new Intl.NumberFormat(props.locale ?? "en-US", { ...formatOptions.value, maximumFractionDigits: 20 }).format(value)
    const text = ref(toText(props.modelValue ?? props.defaultValue))
    const number = ref(props.modelValue ?? props.defaultValue ?? null)
    watch(() => props.modelValue, (value) => {
      if (value === undefined || value === number.value) return
      number.value = value
      text.value = toText(value)
    })
    watch(() => [props.locale, formatOptions.value], () => { text.value = toText(number.value) })
    const { api } = useZag(numberInput.machine, numberInput.connect, () => ({
      ids: props.id ? { input: props.id } : undefined,
      value: text.value, min: props.min, max: props.max, step: props.step, formatOptions: formatOptions.value, locale: props.locale,
      allowMouseWheel: props.allowMouseWheel, invalid: props.invalid, disabled: props.disabled,
      onValueChange: ({ value, valueAsNumber }) => {
        text.value = value
        const next = Number.isNaN(valueAsNumber) ? null : valueAsNumber
        if (next === number.value) return
        number.value = next
        emit("update:modelValue", next)
      },
    }))
    const typedText = useTypedText()
    const trigger = () =>
      `${triggerWidth[props.size]} h-full shrink-0 inline-flex items-center justify-center select-none ` +
      "text-lg leading-none text-muted-foreground transition-colors motion-reduce:transition-none " +
      "hover:bg-accent hover:text-accent-foreground active:bg-accent/80 disabled:pointer-events-none disabled:opacity-50"
    return () => ({
      forwarded: ["aria-label", "placeholder"],
      class: "inline-flex w-fit",
      attrs: api.value.getRootProps(),
      children: [
        h("div", mergeAttrs(api.value.getControlProps(), { class: classes(recipes.number_input.root, { size: props.size }) }), [
          h("button", mergeAttrs(api.value.getDecrementTriggerProps(), { class: trigger() }), "−"),
          h("input", mergeAttrs(typedText(api.value.getInputProps()), {
            "aria-label": attrs["aria-label"], placeholder: attrs.placeholder,
            class: `flex-1 w-full min-w-0 border-x border-input bg-transparent text-center px-2 ${props.size === "lg" ? "text-base" : "text-sm"} ` +
              "placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed",
          })),
          h("button", mergeAttrs(api.value.getIncrementTriggerProps(), { class: trigger() }), "+"),
        ]),
        // The visible input holds formatted text ("$1,200"); submit the number.
        props.name && h("input", { type: "hidden", name: props.name, value: number.value ?? "", disabled: props.disabled }),
      ],
    })
  },
})

/** Use v-model with the code as a string. */
export const InputOTP = part("InputOTP", "div", {
  recipe: recipes.input_otp.root,
  props: {
    id: String, name: String, modelValue: String, defaultValue: String,
    length: { type: Number, default: 6 },
    type: { type: String as PropType<"numeric" | "alphanumeric" | "alphabetic">, default: "numeric" },
    mask: Boolean, otp: { type: Boolean, default: true },
    placeholder: { type: String, default: "○" },
    disabled: Boolean, invalid: Boolean, required: Boolean,
  },
  emits: { "update:modelValue": (_value: string) => true, complete: (_value: string) => true },
  defaults: { role: "group", "aria-label": "One-time passcode" },
  setup(props, { emit }) {
    // One entry per slot: joining would lose which slots are empty.
    const toSlots = (value = "") => Array.from({ length: props.length }, (_, i) => value[i] ?? "")
    const slots = ref(toSlots(props.modelValue ?? props.defaultValue))
    watch(() => props.modelValue, (value) => {
      if (value !== undefined && value !== slots.value.join("")) slots.value = toSlots(value)
    })
    const { api } = useZag(pinInput.machine, pinInput.connect, () => ({
      id: props.id, count: props.length, type: props.type, mask: props.mask, otp: props.otp, placeholder: props.placeholder,
      disabled: props.disabled, invalid: props.invalid, required: props.required, value: slots.value,
      translations: { inputLabel: (index: number, length: number) => `Digit ${index + 1} of ${length}` },
      onValueChange: ({ value }) => {
        slots.value = value
        emit("update:modelValue", value.join(""))
      },
      onValueComplete: ({ valueAsString }) => emit("complete", valueAsString),
    }))
    return () => ({
      attrs: api.value.getRootProps(),
      children: [
        ...Array.from({ length: props.length }, (_, index) =>
          h("input", mergeAttrs(api.value.getInputProps({ index }), { key: index, class: recipes.input_otp.slot.base }))),
        props.name && h("input", { type: "hidden", name: props.name, value: slots.value.join(""), disabled: props.disabled }),
      ],
    })
  },
})
