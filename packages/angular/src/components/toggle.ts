import * as toggle from "@zag-js/toggle"
import * as toggleGroup from "@zag-js/toggle-group"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, input, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const t = recipes.toggle.root

/** Use [(pressed)] or a form. */
@Directive({ selector: "button[wabiToggle]", providers: [accessor(() => WabiToggle)] })
export class WabiToggle extends Control<boolean> {
  readonly pressed = model(false)
  readonly appearance = input<keyof typeof t.variants.appearance>()
  readonly size = input<keyof typeof t.variants.size>()
  protected readonly empty = false
  private readonly api = injectZag(toggle.machine, toggle.connect, () => ({
    pressed: this.pressed(), disabled: this.isDisabled(),
    onPressedChange: (pressed: boolean) => this.change(pressed),
  })).api
  protected override model() { return this.pressed }
  protected override recipe() { return t }
  protected override selection = computed(() => ({ appearance: this.appearance(), size: this.size() }))
  protected override attrs() { return this.api().getRootProps() }
}

/** Use [(value)] or a form with the array of pressed values. */
@Component({
  selector: "[wabiToggleGroup]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [accessor(() => WabiToggleGroup)],
  template: `
    <ng-content />
    @if (name(); as name) {
      @for (item of value(); track $index) { <input type="hidden" [name]="multiple() ? name + '[]' : name" [value]="item" [disabled]="isDisabled()" /> }
    }
  `,
})
export class WabiToggleGroup<T extends string = string> extends Control<T[]> {
  readonly id = input<string>()
  readonly value = model<T[]>([])
  readonly multiple = input(false, { transform: booleanAttribute })
  protected readonly empty = []
  /** @internal */
  readonly api = injectZag(toggleGroup.machine, toggleGroup.connect, () => ({
    id: this.id(), multiple: this.multiple(), disabled: this.isDisabled(), value: this.value(),
    onValueChange: ({ value }) => this.change(value as T[]),
  })).api
  protected override model() { return this.value }
  protected override recipe() { return recipes.toggle_group.root }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiToggleGroupItem]" })
export class WabiToggleGroupItem extends Part {
  readonly value = input.required<string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  private readonly root = injectRoot(WabiToggleGroup, "wabiToggleGroup")
  protected override recipe() { return recipes.toggle_group.item }
  protected override attrs() { return this.root.api().getItemProps({ value: this.value(), disabled: this.disabled() }) }
}
