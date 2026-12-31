import { booleanAttribute, Directive, input } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

/** Works with [value] and (input), ngModel, reactive and signal forms, like any native field. */
@Directive({ host: { "[attr.aria-invalid]": "invalid() ? 'true' : null" } })
abstract class Field extends Part {
  readonly invalid = input(false, { transform: booleanAttribute })
}

@Directive({ selector: "input[wabiInput]", host: { type: "text" } })
export class WabiInput extends Field {
  protected override recipe() { return recipes.input.root }
}
@Directive({ selector: "textarea[wabiTextarea]" })
export class WabiTextarea extends Field {
  protected override recipe() { return recipes.textarea.root }
}
@Directive({ selector: "[wabiLabel]" })
export class WabiLabel extends Part {
  protected override recipe() { return recipes.label.root }
}
