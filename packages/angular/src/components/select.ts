import * as select from "@zag-js/select"
import { ChangeDetectionStrategy, Component, computed, Directive, effect, input, model, signal, booleanAttribute } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { Icon } from "../lib/icons"
import { Overlay } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.select
const changeDetection = ChangeDetectionStrategy.OnPush

export interface SelectOption { value: string; label: string; disabled?: boolean }

/** Use [(value)] or a form; "" means nothing is selected. */
@Component({
  selector: "[wabiSelect]",
  changeDetection,
  imports: [Spread],
  providers: [accessor(() => WabiSelect)],
  // The real <select> submits the value with a form. Zag deselects every option
  // when empty, which drops the field: submit "" instead, like a native select.
  template: `
    <select [wabiSpread]="api().getHiddenSelectProps()">
      <option value="" [selected]="api().empty">{{ placeholder() }}</option>
      @for (item of items(); track item.value) {
        <option [value]="item.value" [selected]="api().value.includes(item.value)">{{ item.label }}</option>
      }
    </select>
    @if (name() && api().empty) { <input type="hidden" [name]="name()" value="" [disabled]="isDisabled()" /> }
    <ng-content />
  `,
})
export class WabiSelect<T extends string = string> extends Control<T> {
  readonly id = input<string>()
  readonly items = input.required<readonly SelectOption[]>()
  readonly value = model<T>("" as T)
  readonly placeholder = input("Select an option")
  /** Moves the content under <body>. Read once, when the content first renders. */
  readonly portal = input(true, { transform: booleanAttribute })

  protected readonly empty = "" as T
  private readonly collection = computed(() => select.collection({ items: this.items() }))
  /** @internal */
  readonly api = injectZag(select.machine, select.connect<any, SelectOption>, () => ({
    id: this.id(), collection: this.collection(), name: this.name(), disabled: this.isDisabled(),
    value: this.value() ? [this.value()] : [],
    onValueChange: ({ value }: { value: string[] }) => this.change((value[0] ?? "") as T),
  })).api
  /** @internal The trigger's aria-label, reused to name the listbox. */
  readonly label = signal<string | undefined>(undefined)

  protected override model() { return this.value }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}

/** Pass an aria-label: the visible text is the selected value, not a name. */
@Component({
  selector: "[wabiSelectTrigger]",
  changeDetection,
  imports: [Icon, Spread],
  template: `
    <ng-content />
    <span [wabiSpread]="root.api().getIndicatorProps()" [class]="indicator"><svg wabiIcon="chevronDown" class="h-4 w-4"></svg></span>
  `,
})
export class WabiSelectTrigger extends Part {
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  protected readonly root = injectRoot(WabiSelect, "wabiSelect")
  protected readonly indicator = r.trigger_indicator.base

  constructor() {
    super()
    effect(() => this.root.label.set(this.ariaLabel()))
  }
  protected override recipe() { return r.trigger }
  protected override attrs() { return { ...this.root.api().getTriggerProps(), "aria-label": this.ariaLabel() } }
}

@Component({ selector: "[wabiSelectValue]", changeDetection, template: `{{ root.api().valueAsString || root.placeholder() }}` })
export class WabiSelectValue extends Part {
  protected readonly root = injectRoot(WabiSelect, "wabiSelect")
  protected override recipe() { return r.value }
  protected override attrs() { return this.root.api().getValueTextProps() }
}

@Component({
  selector: "[wabiSelectContent]",
  changeDetection,
  // The host is the listbox and holds focus. A focusable <ul> with list
  // semantics in between would cut the options off from it.
  template: `<ul data-scope="select" data-part="list" role="presentation" [class]="list"><ng-content /></ul>`,
})
export class WabiSelectContent extends Overlay {
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  private readonly root = injectRoot(WabiSelect, "wabiSelect")
  protected readonly list = r.list.base
  protected override positioner = { recipe: r.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return { "aria-label": this.ariaLabel() ?? this.root.label(), ...this.root.api().getContentProps() } }
  protected override recipe() { return r.content }
}

/** The label defaults to the one in wabiSelect's [items]. */
@Component({
  selector: "[wabiSelectItem]",
  changeDetection,
  imports: [Icon, Spread],
  template: `
    <span [wabiSpread]="root.api().getItemIndicatorProps({ item: item() })" [class]="indicator"><svg wabiIcon="check" class="h-4 w-4"></svg></span>
    <span [wabiSpread]="root.api().getItemTextProps({ item: item() })"><ng-content>{{ item().label }}</ng-content></span>
  `,
})
export class WabiSelectItem extends Part {
  readonly value = input.required<string>()
  protected readonly root = injectRoot(WabiSelect, "wabiSelect")
  protected readonly indicator = r.item_indicator.base
  protected readonly item = computed(() => {
    const item = this.root.api().collection.find(this.value())
    if (!item) throw new Error(`[wabi] wabiSelectItem "${this.value()}" is missing from wabiSelect's [items]`)
    return item
  })
  protected override recipe() { return r.item }
  protected override attrs() { return this.root.api().getItemProps({ item: this.item() }) }
}

/** Heading inside the list; a listbox may not own a bare <li>. */
@Directive({ selector: "[wabiSelectLabel]", host: { role: "presentation" } })
export class WabiSelectLabel extends Part {
  protected override recipe() { return r.label }
}
