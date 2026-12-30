import * as colorPicker from "@zag-js/color-picker"
import type { PropTypes } from "@zag-js/vue"
import { computed, h, shallowRef, watch, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { cn } from "../lib/cn"
import { createContext } from "../lib/context"
import { popup } from "../lib/overlay"
import { mergeAttrs, part } from "../lib/part"
import { portalProp, useTypedText, useZag } from "../lib/zag"

const r = recipes.color_picker
const context = createContext<{ api: ComputedRef<colorPicker.Api<PropTypes>>; text: ComputedRef<string>; portal: ComputedRef<boolean> }>("ColorPicker")
const channel = { channel: { type: String as PropType<colorPicker.ColorChannel>, required: true as const } }

const parse = (value: string) => {
  try {
    return colorPicker.parse(value)
  } catch {
    return colorPicker.parse("#000000")
  }
}

/** Use v-model with a CSS color. It is written back in `format`. */
export const ColorPicker = part("ColorPicker", "div", {
  recipe: r.root,
  props: {
    id: String, name: String, modelValue: String, defaultValue: { type: String, default: "#000000" },
    format: { type: String as PropType<"rgba" | "hsla" | "hsba">, default: "rgba" }, disabled: Boolean, ...portalProp,
  },
  emits: { "update:modelValue": (_value: string) => true, "update:open": (_open: boolean) => true },
  setup(props, { emit }) {
    // Hue and saturation do not survive a trip through "rgb(0, 0, 0)", and the
    // hue slider needs them, so keep the color in the picker's own space.
    const space = computed((): colorPicker.ColorFormat => (props.format === "hsla" ? "hsla" : "hsba"))
    const inSpace = (color: colorPicker.Color) => color.toFormat(space.value)
    const color = shallowRef(inSpace(parse(props.modelValue ?? props.defaultValue)))
    const text = computed(() => color.value.toString(props.format))
    watch(() => props.modelValue, (value) => {
      if (value !== undefined && value !== text.value) color.value = inSpace(parse(value))
    })
    const { api } = useZag(colorPicker.machine, colorPicker.connect, () => ({
      id: props.id, value: color.value, format: space.value, disabled: props.disabled,
      onValueChange: ({ value }) => {
        const before = text.value
        color.value = inSpace(value)
        if (text.value !== before) emit("update:modelValue", text.value)
      },
      onOpenChange: ({ open }) => emit("update:open", open),
    }))
    context.provide({ api, text, portal: computed(() => props.portal) })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [slot(), props.name && h("input", { type: "hidden", name: props.name, value: text.value, disabled: props.disabled })],
    })
  },
})
export const ColorPickerLabel = part("ColorPickerLabel", "label", {
  recipe: r.label,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getLabelProps() })
  },
})
export const ColorPickerControl = part("ColorPickerControl", "div", {
  recipe: r.control,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getControlProps() })
  },
})
export const ColorPickerTrigger = part("ColorPickerTrigger", "button", {
  recipe: r.trigger,
  setup() {
    const { api, text } = context.use()
    return () => {
      const trigger = api.value.getTriggerProps() as Record<string, unknown>
      // Name it after the label and the current color, not the label alone.
      return { attrs: { ...trigger, "aria-label": `select color. current color is ${text.value}`, "aria-labelledby": `${trigger["aria-labelledby"]} ${trigger.id}` } }
    }
  },
})
export const ColorPickerValueSwatch = part("ColorPickerValueSwatch", "span", {
  recipe: r.value_swatch,
  setup() {
    const { text } = context.use()
    return () => ({ attrs: { "aria-hidden": "true", style: { background: text.value } } })
  },
})
export const ColorPickerValueText = part("ColorPickerValueText", "span", {
  recipe: r.value_text,
  setup() {
    const { api, text } = context.use()
    return () => ({ attrs: api.value.getValueTextProps(), children: text.value })
  },
})
export const ColorPickerContent = popup("ColorPickerContent", r.content, r.positioner, context.use)
export const ColorPickerArea = part("ColorPickerArea", "div", {
  recipe: r.area,
  setup() {
    const { api } = context.use()
    return () => ({
      attrs: api.value.getAreaProps(),
      children: [
        h("div", mergeAttrs(api.value.getAreaBackgroundProps(), { class: r.area_background.base })),
        // Zag already centers it with an inline transform.
        h("div", mergeAttrs(api.value.getAreaThumbProps(), { class: cn(r.area_thumb.base, "translate-none") })),
      ],
    })
  },
})
export const ColorPickerChannelSlider = part("ColorPickerChannelSlider", "div", {
  recipe: r.channel_slider,
  props: channel,
  setup(props) {
    const { api } = context.use()
    return () => ({
      attrs: api.value.getChannelSliderProps(props),
      children: [
        // Zag sets position: relative inline, which cancels inset-0.
        h("div", mergeAttrs(api.value.getChannelSliderTrackProps(props), { class: cn(r.slider_track.base, "h-full w-full") })),
        h("div", mergeAttrs(api.value.getChannelSliderThumbProps(props), { class: r.slider_thumb.base })),
      ],
    })
  },
})
export const ColorPickerChannelInput = part("ColorPickerChannelInput", "input", {
  recipe: r.channel_input,
  props: { channel: { type: String as PropType<colorPicker.ExtendedColorChannel>, default: "hex" } },
  setup(props) {
    const { api } = context.use()
    const typedText = useTypedText()
    return () => ({ attrs: typedText(api.value.getChannelInputProps(props)) })
  },
})
export const ColorPickerSwatchGroup = part("ColorPickerSwatchGroup", "div", {
  recipe: r.swatch_group,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getSwatchGroupProps() })
  },
})
export const ColorPickerSwatch = part("ColorPickerSwatch", "button", {
  recipe: r.swatch,
  props: { value: { type: String, required: true as const } },
  setup(props) {
    const { api } = context.use()
    return () => ({
      attrs: api.value.getSwatchTriggerProps(props),
      children: [
        h("div", mergeAttrs(api.value.getSwatchProps(props), { class: "h-full w-full rounded" })),
        h("div", mergeAttrs(api.value.getSwatchIndicatorProps(props), { class: r.swatch_indicator.base }), "✓"),
      ],
    })
  },
})
