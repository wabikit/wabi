import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

export const Skeleton = part("Skeleton", "div", {
  recipe: recipes.skeleton.root,
  defaults: { role: "status", "aria-busy": "true", "aria-label": "Loading…" },
})
