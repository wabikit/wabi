import * as slider from "@zag-js/slider"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { mergeAttrs, part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.slider
const context = createContext<{ api: ComputedRef<slider.Api<PropTypes>>; isVertical: () => boolean }>("Slider")

type SliderValue = number | number[]
const toArray = (value?: SliderValue) => (value === undefined ? undefined : Array.isArray(value) ? value : [value])
const valueType = [Number, Array] as unknown as PropType<SliderValue>

/** Use v-model with a number, or [min, max] for a range (submitted as name[min] and name[max]). */
export const Slider = part("Slider", "div", {
  props: {
    id: String, name: String,
    modelValue: valueType, defaultValue: valueType,
    min: { type: Number, default: 0 }, max: { type: Number, default: 100 }, step: { type: Number, default: 1 },
    orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    disabled: Boolean,
  },
  emits: { "update:modelValue": (_value: any) => true },
  setup(props, { emit }) {
    const isRange = Array.isArray(props.modelValue ?? props.defaultValue)
    const { api } = useZag(slider.machine, slider.connect, () => ({
      id: props.id, value: toArray(props.modelValue), defaultValue: toArray(props.defaultValue) ?? [props.min],
      min: props.min, max: props.max, step: props.step, orientation: props.orientation, disabled: props.disabled,
      thumbAlignment: "center" as const,
      onValueChange: ({ value }) => emit("update:modelValue", isRange ? value : value[0]),
    }))
    context.provide({ api, isVertical: () => props.orientation === "vertical" })
    return (slot) => ({
      class: props.orientation === "vertical" ? "relative flex flex-col items-center h-48 w-5" : "relative flex flex-col w-full",
      attrs: api.value.getRootProps(),
      children: [
        slot(),
        ...(props.name ? api.value.value : []).map((value, i) =>
          h("input", { type: "hidden", name: isRange ? `${props.name}[${i ? "max" : "min"}]` : props.name, value, disabled: props.disabled })),
      ],
    })
  },
})
export const SliderLabel = part("SliderLabel", "label", {
  recipe: r.label,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getLabelProps() })
  },
})
export const SliderControl = part("SliderControl", "div", {
  props: { marks: { type: Array as PropType<(number | { value: number; label?: string })[]>, default: () => [] } },
  setup(props) {
    const { api, isVertical } = context.use()
    return (slot) => {
      const vertical = isVertical()
      const marks = props.marks.map((mark) => (typeof mark === "number" ? { value: mark, label: undefined } : mark))
      return {
        class: ["relative flex w-full items-center", vertical && "h-full flex-col", marks.length > 0 && (vertical ? "mr-12" : "mb-8")],
        attrs: api.value.getControlProps(),
        children: [
          slot(),
          marks.length > 0 &&
            h("div", { class: vertical ? "absolute left-full inset-y-0 ml-2 pointer-events-none" : "absolute top-full left-0 w-full mt-1 pointer-events-none" }, [
              h("div", mergeAttrs(api.value.getMarkerGroupProps(), { class: "relative w-full h-full" }), marks.map((mark) =>
                h("div", mergeAttrs(api.value.getMarkerProps(mark), { class: ["absolute flex items-center", !vertical && "flex-col"] }), [
                  h("span", { class: ["block rounded-full bg-muted-foreground", vertical ? "h-0.5 w-2" : "h-2 w-0.5"] }),
                  mark.label && h("span", { class: ["block text-xs text-muted-foreground whitespace-nowrap", vertical ? "ml-2" : "mt-1"] }, mark.label),
                ]))),
            ]),
        ],
      }
    }
  },
})
export const SliderTrack = part("SliderTrack", "div", {
  recipe: r.track,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getTrackProps() })
  },
})
export const SliderRange = part("SliderRange", "div", {
  recipe: r.range,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getRangeProps() })
  },
})
/** Without a SliderLabel, pass an aria-label. */
export const SliderThumb = part("SliderThumb", "span", {
  recipe: r.thumb,
  props: { index: { type: Number, default: 0 } },
  setup(props, { attrs }) {
    const { api } = context.use()
    return () => ({ attrs: { ...api.value.getThumbProps(props), ...(attrs["aria-label"] ? { "aria-label": attrs["aria-label"], "aria-labelledby": null } : {}) } })
  },
})
