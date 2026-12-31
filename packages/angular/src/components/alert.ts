import { computed, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.alert

@Directive({ selector: "[wabiAlert]", host: { role: "alert", "aria-atomic": "true" } })
export class WabiAlert extends Part {
  readonly appearance = input<keyof typeof r.root.variants.appearance>()
  protected override recipe() { return r.root }
  protected override selection = computed(() => ({ appearance: this.appearance() }))
}
@Directive({ selector: "[wabiAlertTitle]" })
export class WabiAlertTitle extends Part {
  protected override recipe() { return r.title }
}
@Directive({ selector: "[wabiAlertDescription]" })
export class WabiAlertDescription extends Part {
  protected override recipe() { return r.description }
}
