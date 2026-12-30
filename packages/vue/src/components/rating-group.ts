import * as ratingGroup from "@zag-js/rating-group"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.rating_group
const context = createContext<{ api: ComputedRef<ratingGroup.Api<PropTypes>> }>("RatingGroup")

const star = "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
const svg = (attrs: object) => h("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", ...attrs }, [h("path", { d: star })])

/** Use v-model. Renders `count` stars unless given a slot. */
export const RatingGroup = part("RatingGroup", "div", {
  recipe: r.root,
  props: {
    id: String, name: String, modelValue: Number, defaultValue: Number,
    count: { type: Number, default: 5 }, allowHalf: Boolean, readOnly: Boolean, disabled: Boolean,
  },
  emits: { "update:modelValue": (_value: number) => true },
  setup(props, { emit }) {
    const { api } = useZag(ratingGroup.machine, ratingGroup.connect, () => ({
      id: props.id, value: props.modelValue, defaultValue: props.defaultValue,
      count: props.count, allowHalf: props.allowHalf, readOnly: props.readOnly, disabled: props.disabled,
      onValueChange: ({ value }) => emit("update:modelValue", value),
    }))
    context.provide({ api })
    return (slot) => ({
      attrs: api.value.getRootProps(),
      children: [
        slot() ?? h(RatingGroupControl),
        props.name && h("input", { type: "hidden", name: props.name, value: api.value.value > 0 ? api.value.value : "", disabled: props.disabled }),
      ],
    })
  },
})
export const RatingGroupLabel = part("RatingGroupLabel", "label", {
  recipe: r.label,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getLabelProps() })
  },
})
/** Without a RatingGroupLabel, pass an aria-label. */
export const RatingGroupControl = part("RatingGroupControl", "div", {
  recipe: r.control,
  setup() {
    const { api } = context.use()
    return (slot) => ({
      attrs: api.value.getControlProps(),
      children: slot() ?? api.value.items.map((index) => h(RatingGroupItem, { key: index, index })),
    })
  },
})
export const RatingGroupItem = part("RatingGroupItem", "span", {
  recipe: r.item,
  props: { index: { type: Number, required: true as const } },
  setup(props) {
    const { api } = context.use()
    return () => ({
      attrs: api.value.getItemProps(props),
      children: [
        svg({ fill: "none", stroke: "currentColor", "stroke-width": 2, class: "absolute inset-0 h-full w-full" }),
        svg({
          fill: "currentColor",
          class: "absolute inset-0 h-full w-full text-yellow-400 opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]",
        }),
      ],
    })
  },
})
