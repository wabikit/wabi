import * as combobox from "@zag-js/combobox"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, input, model, output, signal } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { Icon } from "../lib/icons"
import { Overlay } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.combobox
const changeDetection = ChangeDetectionStrategy.OnPush

export interface ComboboxOption { value: string; label: string; disabled?: boolean }

/**
 * Use [(value)] or a form; "" means nothing is selected. Typing filters `items`
 * by label. For server results set [filter]="false" and replace `items` on (search).
 */
@Component({
  selector: "[wabiCombobox]",
  changeDetection,
  providers: [accessor(() => WabiCombobox)],
  template: `
    <ng-content />
    @if (name()) { <input type="hidden" [name]="name()" [value]="value()" [disabled]="isDisabled()" /> }
  `,
})
export class WabiCombobox<T extends string = string> extends Control<T> {
  readonly id = input<string>()
  readonly items = input.required<readonly ComboboxOption[]>()
  readonly value = model<T>("" as T)
  readonly placeholder = input("Select an option...")
  readonly filter = input(true, { transform: booleanAttribute })
  /** Moves the content under <body>. Read once, when the content first renders. */
  readonly portal = input(true, { transform: booleanAttribute })
  /** The text being typed. */
  readonly search = output<string>()

  protected readonly empty = "" as T
  private readonly query = signal("")
  private readonly collection = computed(() => {
    const wanted = this.query().trim().toLowerCase()
    return combobox.collection({
      items: this.filter() && wanted ? this.items().filter((item) => item.label.toLowerCase().includes(wanted)) : this.items(),
    })
  })
  /** @internal */
  readonly api = injectZag(combobox.machine, combobox.connect<any, ComboboxOption>, () => ({
    id: this.id(), collection: this.collection(), placeholder: this.placeholder(), disabled: this.isDisabled(),
    value: this.value() ? [this.value()] : [],
    onValueChange: ({ value }: { value: string[] }) => this.change((value[0] ?? "") as T),
    onOpenChange: ({ open }: { open: boolean }) => { if (!open) this.query.set("") },
    onInputValueChange: ({ inputValue, reason }: combobox.InputValueChangeDetails) => {
      if (reason !== "input-change") return
      this.query.set(inputValue)
      this.search.emit(inputValue)
    },
  })).api
  protected override model() { return this.value }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiComboboxLabel]" })
export class WabiComboboxLabel extends Part {
  private readonly root = injectRoot(WabiCombobox, "wabiCombobox")
  protected override recipe() { return r.label }
  protected override attrs() { return this.root.api().getLabelProps() }
}
@Directive({ selector: "[wabiComboboxControl]" })
export class WabiComboboxControl extends Part {
  private readonly root = injectRoot(WabiCombobox, "wabiCombobox")
  protected override recipe() { return r.control }
  protected override attrs() { return this.root.api().getControlProps() }
}
/** Without a wabiComboboxLabel, pass an aria-label. */
@Directive({ selector: "input[wabiComboboxInput]" })
export class WabiComboboxInput extends Part {
  private readonly root = injectRoot(WabiCombobox, "wabiCombobox")
  protected override recipe() { return r.input }
  protected override attrs() { return this.root.api().getInputProps() }
}
@Component({
  selector: "[wabiComboboxTrigger]", changeDetection, imports: [Icon],
  template: `<ng-content><svg wabiIcon="chevronDown" class="h-4 w-4"></svg></ng-content>`,
})
export class WabiComboboxTrigger extends Part {
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  private readonly root = injectRoot(WabiCombobox, "wabiCombobox")
  protected override recipe() { return r.trigger }
  protected override attrs() { return { ...this.root.api().getTriggerProps(), "aria-label": this.ariaLabel() ?? "Toggle options" } }
}
/** Hidden while it does not match the query. The label defaults to the one in [items]. */
@Component({
  selector: "[wabiComboboxItem]",
  changeDetection,
  imports: [Icon, Spread],
  template: `
    @if (item(); as item) {
      <span [wabiSpread]="root.api().getItemTextProps({ item })"><ng-content>{{ item.label }}</ng-content></span>
      <span [wabiSpread]="root.api().getItemIndicatorProps({ item })" [class]="indicator"><svg wabiIcon="check" class="h-4 w-4"></svg></span>
    }
  `,
})
export class WabiComboboxItem extends Part {
  readonly value = input.required<string>()
  protected readonly root = injectRoot(WabiCombobox, "wabiCombobox")
  protected readonly indicator = r.item_indicator.base
  protected readonly item = computed(() => this.root.api().collection.find(this.value()))
  protected override recipe() { return r.item }
  protected override attrs() {
    const item = this.item()
    return item ? { ...this.root.api().getItemProps({ item }), hidden: false } : { hidden: true }
  }
}
/** Renders every matching item unless given content. */
@Component({
  selector: "[wabiComboboxContent]",
  changeDetection,
  imports: [WabiComboboxItem],
  template: `<ng-content>@for (item of root.api().collection.items; track item.value) { <li wabiComboboxItem [value]="item.value"></li> }</ng-content>`,
})
export class WabiComboboxContent extends Overlay {
  protected readonly root = injectRoot(WabiCombobox, "wabiCombobox")
  protected override positioner = { recipe: r.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  // Nothing to show while no item matches.
  protected isOpen() { return this.root.api().open && this.root.api().collection.size > 0 }
  protected content() { return this.root.api().getContentProps() }
  protected override recipe() { return r.content }
}
/** Place it outside wabiComboboxContent and toggle it with @if. */
@Directive({ selector: "[wabiComboboxLoading]", host: { "aria-live": "polite", "aria-atomic": "true" } })
export class WabiComboboxLoading extends Part {
  protected override recipeClass() { return "px-2 py-1.5 text-sm text-muted-foreground" }
}
@Directive({ selector: "[wabiComboboxError]", host: { "aria-live": "polite", "aria-atomic": "true" } })
export class WabiComboboxError extends Part {
  protected override recipeClass() { return "px-2 py-1.5 text-sm text-destructive" }
}
