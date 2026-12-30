import { h, Comment } from "vue"
import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

const r = recipes.form
export const Form = part("Form", "form", { recipe: r.root })
export const FormField = part("FormField", "div", { recipe: r.field })
export const FormLabel = part("FormLabel", "label", { recipe: r.label })
export const FormDescription = part("FormDescription", "p", { recipe: r.description })
/** Renders nothing without `text` or slot content. */
export const FormMessage = part("FormMessage", "p", {
  recipe: r.message,
  props: { text: String },
  defaults: { role: "alert" },
  setup: (props) => (slot) => {
    const children = props.text || slot()
    return children ? { children } : { wrap: () => h(Comment) }
  },
})
