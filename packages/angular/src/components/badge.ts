import { computed, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.badge

@Directive({ selector: "[wabiBadge]" })
export class WabiBadge extends Part {
  readonly appearance = input<keyof typeof r.root.variants.appearance>()
  protected override recipe() { return r.root }
  protected override selection = computed(() => ({ appearance: this.appearance() }))
}
