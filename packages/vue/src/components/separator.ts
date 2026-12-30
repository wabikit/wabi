import type { PropType } from "vue"
import { recipes } from "../generated/recipes"
import { part } from "../lib/part"
import { classes } from "../lib/recipe"

export const Separator = part("Separator", "div", {
  props: {
    orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" },
    /** Decorative separators are hidden from assistive technology. */
    decorative: { type: Boolean, default: true },
  },
  setup: (props) => () => ({
    tag: props.decorative ? "div" : "hr",
    class: [classes(recipes.separator.root, props), !props.decorative && "border-0"],
    attrs: props.decorative ? { role: "none" } : { "aria-orientation": props.orientation },
  }),
})
