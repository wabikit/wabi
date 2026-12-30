import { h } from "vue"
import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

export const Progress = part("Progress", "div", {
  recipe: recipes.progress.root,
  props: { value: { type: Number, default: 0 }, max: { type: Number, default: 100 } },
  defaults: { role: "progressbar", "aria-label": "Progress" },
  setup: (props) => () => {
    const percent = Math.min(100, Math.max(0, (props.value / props.max) * 100))
    return {
      attrs: { "aria-valuemin": 0, "aria-valuemax": props.max, "aria-valuenow": props.value },
      children: [h("div", { class: recipes.progress.bar.base, style: { transform: `translateX(-${100 - percent}%)` } })],
    }
  },
})
