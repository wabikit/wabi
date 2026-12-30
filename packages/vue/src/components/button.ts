import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

/** With size="icon" there is no visible text: pass an aria-label. */
export const Button = part("Button", "button", { recipe: recipes.button.root })
