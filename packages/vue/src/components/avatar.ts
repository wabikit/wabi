import { recipes } from "../generated/recipes"
import { part } from "../lib/part"

const r = recipes.avatar
export const Avatar = part("Avatar", "span", { recipe: r.root })
/** Covers AvatarFallback once loaded. */
export const AvatarImage = part("AvatarImage", "img", { recipe: r.image, defaults: { alt: "" } })
export const AvatarFallback = part("AvatarFallback", "span", { recipe: r.fallback })
