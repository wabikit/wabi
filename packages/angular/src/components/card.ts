import { computed, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.card

@Directive({ selector: "[wabiCard]" })
export class WabiCard extends Part {
  protected override recipe() { return r.root }
}
@Directive({ selector: "[wabiCardHeader]" })
export class WabiCardHeader extends Part {
  protected override recipe() { return r.header }
}
/** Put it on the heading level the page needs. */
@Directive({ selector: "[wabiCardTitle]" })
export class WabiCardTitle extends Part {
  protected override recipe() { return r.title }
}
@Directive({ selector: "[wabiCardDescription]" })
export class WabiCardDescription extends Part {
  protected override recipe() { return r.description }
}
@Directive({ selector: "[wabiCardContent]" })
export class WabiCardContent extends Part {
  /** Use "standalone" without a wabiCardHeader above. */
  readonly padding = input<keyof typeof r.content.variants.padding>()
  protected override selection = computed(() => ({ padding: this.padding() }))
  protected override recipe() { return r.content }
}
@Directive({ selector: "[wabiCardFooter]" })
export class WabiCardFooter extends Part {
  protected override recipe() { return r.footer }
}
