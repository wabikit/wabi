import { ChangeDetectionStrategy, Component, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.form

@Directive({ selector: "[wabiForm]" })
export class WabiForm extends Part {
  protected override recipe() { return r.root }
}
@Directive({ selector: "[wabiFormField]" })
export class WabiFormField extends Part {
  protected override recipe() { return r.field }
}
@Directive({ selector: "[wabiFormLabel]" })
export class WabiFormLabel extends Part {
  protected override recipe() { return r.label }
}
@Directive({ selector: "[wabiFormDescription]" })
export class WabiFormDescription extends Part {
  protected override recipe() { return r.description }
}
/** Hidden while it has neither `text` nor content. */
@Component({
  selector: "[wabiFormMessage]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: "alert" },
  template: `{{ text() }}<ng-content />`,
})
export class WabiFormMessage extends Part {
  readonly text = input<string | null>()
  protected override recipeClass() { return `${r.message.base} empty:hidden` }
}
