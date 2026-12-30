import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

const r = recipes.card
export const Card = part("Card", "div", { recipe: r.root })
export const CardHeader = part("CardHeader", "div", { recipe: r.header })
export const CardTitle = part("CardTitle", "h3", {
  recipe: r.title,
  props: { /** Heading level, 1 to 6. */ level: { type: Number, default: 3 } },
  setup: (props) => () => ({ tag: `h${Math.min(6, Math.max(1, props.level))}` }),
})
export const CardDescription = part("CardDescription", "p", { recipe: r.description })
export const CardContent = part("CardContent", "div", { recipe: r.content })
export const CardFooter = part("CardFooter", "div", { recipe: r.footer })
