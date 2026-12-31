import * as tagsInput from "@zag-js/tags-input"
import { booleanAttribute, ChangeDetectionStrategy, Component, Directive, input, model, numberAttribute } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.tags_input
const changeDetection = ChangeDetectionStrategy.OnPush

/** Without a wabiTagsInputLabel, pass an aria-label. */
@Directive({ selector: "input[wabiTagsInputInput]" })
export class WabiTagsInputInput extends Part {
  private readonly root = injectRoot(WabiTagsInput, "wabiTagsInput")
  protected override recipe() { return r.input }
  protected override attrs() { return this.root.api().getInputProps() }
}
/** Renders the tags, then its content (the wabiTagsInputInput). */
@Component({
  selector: "[wabiTagsInputControl]",
  changeDetection,
  imports: [Spread],
  template: `
    @for (value of root.api().value; track $index + '-' + value; let index = $index) {
      <span [wabiSpread]="root.api().getItemProps({ value, index })" [class]="r.item.base">
        <span [wabiSpread]="root.api().getItemPreviewProps({ value, index })" class="inline-flex items-center gap-1">
          <span [wabiSpread]="root.api().getItemTextProps({ value, index })">{{ value }}</span>
          <button [wabiSpread]="root.api().getItemDeleteTriggerProps({ value, index })" [class]="r.item_delete.base">×</button>
        </span>
        <input [wabiSpread]="root.api().getItemInputProps({ value, index })" [class]="r.item_input.base" />
      </span>
    }
    <ng-content />
  `,
})
export class WabiTagsInputControl extends Part {
  protected readonly r = r
  protected readonly root = injectRoot(WabiTagsInput, "wabiTagsInput")
  protected override recipe() { return r.control }
  protected override attrs() { return this.root.api().getControlProps() }
}
@Directive({ selector: "[wabiTagsInputLabel]" })
export class WabiTagsInputLabel extends Part {
  private readonly root = injectRoot(WabiTagsInput, "wabiTagsInput")
  protected override recipe() { return r.label }
  protected override attrs() { return this.root.api().getLabelProps() }
}
@Directive({ selector: "[wabiTagsInputError]", host: { role: "alert" } })
export class WabiTagsInputError extends Part {
  protected override recipe() { return r.error }
}

/** Use [(value)] or a form with an array of strings. */
@Component({
  selector: "[wabiTagsInput]",
  changeDetection,
  imports: [WabiTagsInputControl, WabiTagsInputInput],
  providers: [accessor(() => WabiTagsInput)],
  template: `
    <ng-content><div wabiTagsInputControl><input wabiTagsInputInput [attr.placeholder]="placeholder()" [attr.aria-label]="ariaLabel()" /></div></ng-content>
    @if (name(); as name) {
      @for (tag of value(); track $index) { <input type="hidden" [name]="name + '[]'" [value]="tag" [disabled]="isDisabled()" /> }
    }
  `,
})
export class WabiTagsInput extends Control<string[]> {
  readonly id = input<string>()
  readonly value = model<string[]>([])
  readonly max = input(undefined, { transform: (value: unknown) => (value == null ? undefined : numberAttribute(value)) })
  readonly editable = input(true, { transform: booleanAttribute })
  readonly placeholder = input<string>()
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  protected readonly empty = []
  /** @internal */
  readonly api = injectZag(tagsInput.machine, tagsInput.connect, () => ({
    id: this.id(), value: this.value(), max: this.max(), editable: this.editable(), disabled: this.isDisabled(),
    onValueChange: ({ value }) => this.change(value),
  })).api
  protected override model() { return this.value }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
