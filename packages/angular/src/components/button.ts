import { computed, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.button.root
export type ButtonAppearance = keyof typeof r.variants.appearance
export type ButtonSize = keyof typeof r.variants.size

/** With size="icon" there is no visible text: pass an aria-label. */
@Directive({ selector: "[wabiButton]" })
export class WabiButton extends Part {
  readonly appearance = input<ButtonAppearance>()
  readonly size = input<ButtonSize>()
  protected override recipe() { return r }
  protected override selection = computed(() => ({ appearance: this.appearance(), size: this.size() }))
}
