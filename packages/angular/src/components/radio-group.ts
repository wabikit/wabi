import * as radioGroup from "@zag-js/radio-group"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, input, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.radio_group

/** Use [(value)] or a form. Pass an aria-label. */
@Directive({ selector: "[wabiRadioGroup]", providers: [accessor(() => WabiRadioGroup)] })
export class WabiRadioGroup<T extends string = string> extends Control<T> {
  readonly id = input<string>()
  readonly value = model<T>("" as T)
  protected readonly empty = "" as T
  /** @internal */
  readonly api = injectZag(radioGroup.machine, radioGroup.connect, () => ({
    id: this.id(), name: this.name(), value: this.value() || null, disabled: this.isDisabled(),
    onValueChange: ({ value }) => this.change((value ?? "") as T),
  })).api
  protected override model() { return this.value }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}

@Component({
  selector: "label[wabiRadioGroupItem]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Spread],
  template: `
    <input [wabiSpread]="root.api().getItemHiddenInputProps(props())" />
    <span [wabiSpread]="root.api().getItemControlProps(props())" [class]="control">
      <span [attr.data-state]="root.api().getItemState(props()).checked ? 'checked' : 'unchecked'" [class]="indicator"></span>
    </span>
    <span [wabiSpread]="root.api().getItemTextProps(props())"><ng-content /></span>
  `,
})
export class WabiRadioGroupItem extends Part {
  readonly value = input.required<string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  protected readonly root = injectRoot(WabiRadioGroup, "wabiRadioGroup")
  protected readonly props = computed(() => ({ value: this.value(), disabled: this.disabled() }))
  protected readonly control = r.control.base
  protected readonly indicator = r.indicator.base
  protected override recipe() { return r.item }
  protected override attrs() { return this.root.api().getItemProps(this.props()) }
}
