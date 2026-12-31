import { booleanAttribute, computed, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.separator

/** Use an <hr> with [decorative]="false" when the split means something. */
@Directive({
  selector: "[wabiSeparator]",
  host: { "[attr.role]": "decorative() ? 'none' : 'separator'", "[attr.aria-orientation]": "decorative() ? null : orientation()" },
})
export class WabiSeparator extends Part {
  readonly orientation = input<"horizontal" | "vertical">("horizontal")
  /** Decorative separators are hidden from assistive technology. */
  readonly decorative = input(true, { transform: booleanAttribute })
  protected override recipeClass() { return `${r.root.base} ${r.root.variants.orientation[this.orientation()]} border-0` }
}
