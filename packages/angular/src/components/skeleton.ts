import { Directive } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.skeleton

@Directive({ selector: "[wabiSkeleton]", host: { role: "status", "aria-busy": "true", "aria-label": "Loading…" } })
export class WabiSkeleton extends Part {
  protected override recipe() { return r.root }
}
