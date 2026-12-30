import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

const r = recipes.alert
export const Alert = part("Alert", "div", { recipe: r.root, defaults: { role: "alert", "aria-atomic": "true" } })
export const AlertTitle = part("AlertTitle", "h5", { recipe: r.title })
export const AlertDescription = part("AlertDescription", "div", { recipe: r.description })
