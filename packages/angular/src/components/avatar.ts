import { Directive } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.avatar

@Directive({ selector: "[wabiAvatar]" })
export class WabiAvatar extends Part {
  protected override recipe() { return r.root }
}
/** Covers wabiAvatarFallback once loaded. */
@Directive({ selector: "[wabiAvatarImage]", host: { alt: "" } })
export class WabiAvatarImage extends Part {
  protected override recipe() { return r.image }
}
@Directive({ selector: "[wabiAvatarFallback]" })
export class WabiAvatarFallback extends Part {
  protected override recipe() { return r.fallback }
}
