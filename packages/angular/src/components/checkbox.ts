import * as checkbox from "@zag-js/checkbox"
import * as zagSwitch from "@zag-js/switch"
import { afterNextRender, booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, type ElementRef, input, model, signal, viewChild } from "@angular/core"
import { recipes } from "../generated/recipes"
import { cn } from "../lib/cn"
import { accessor, Control } from "../lib/control"
import { Icon } from "../lib/icons"
import { Spread } from "../lib/spread.directive"
import { injectZag } from "../lib/zag"

const r = recipes.checkbox

/** A box and its label in one <label>. Classes and aria-label go to the control. */
@Directive({ host: { "[attr.aria-label]": "null", "[attr.id]": "null" } })
export abstract class BoxControl extends Control<boolean> {
  protected readonly empty = false
  /** The id of the input, for a separate <label for>. */
  readonly id = input<string>()
  readonly required = input(false, { transform: booleanAttribute })
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })

  protected readonly label = viewChild.required<ElementRef<HTMLElement>>("label")
  /** Without content there is no label to name the input or to take up space. */
  protected readonly hasLabel = signal(true)
  protected readonly naming = computed(() => ({
    "aria-label": this.ariaLabel(),
    ...((this.ariaLabel() || !this.hasLabel()) && { "aria-labelledby": null }),
  }))

  constructor() {
    super()
    afterNextRender({ read: () => this.hasLabel.set([...this.label().nativeElement.childNodes].some((node) => node.nodeType === 1 || node.textContent!.trim())) })
  }
  protected override callerClass() { return "" }
}

/** Use [(checked)] or a form. Label it with its content, a <label for> matching `id`, or aria-label. */
@Component({
  selector: "label[wabiCheckbox]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Spread],
  providers: [accessor(() => WabiCheckbox)],
  template: `
    <input [wabiSpread]="inputProps()" />
    <span [wabiSpread]="api().getControlProps()" [class]="box()">
      <span [wabiSpread]="api().getIndicatorProps()">
        @if (api().indeterminate) { <span class="block h-0.5 w-2 bg-current"></span> }
        @else { <svg wabiIcon="check" class="h-3 w-3"></svg> }
      </span>
    </span>
    <span #label [wabiSpread]="api().getLabelProps()" [class]="labelClass" [hidden]="!hasLabel()"><ng-content /></span>
  `,
})
export class WabiCheckbox extends BoxControl {
  readonly checked = model(false)
  /** Neither on nor off, until the next click. Use [(indeterminate)]. */
  readonly indeterminate = model(false)
  readonly value = input("1")

  protected readonly api = injectZag(checkbox.machine, checkbox.connect, () => ({
    ids: this.id() ? { hiddenInput: this.id() } : undefined,
    name: this.name(), value: this.value(), disabled: this.isDisabled(), required: this.required(),
    checked: this.indeterminate() ? "indeterminate" as const : this.checked(),
    onCheckedChange: ({ checked }) => {
      this.indeterminate.set(false)
      this.change(checked === true)
    },
  })).api
  protected readonly inputProps = computed(() => ({ ...this.api().getHiddenInputProps(), indeterminate: this.api().indeterminate, ...this.naming() }))
  protected readonly box = computed(() => cn(r.root.base, this.class()))
  protected readonly labelClass = r.label.base

  protected override model() { return this.checked }
  protected override recipe() { return r.wrapper }
  protected override attrs() { return this.api().getRootProps() }
}

const w = recipes.switch

/** Use [(checked)] or a form. Label it like wabiCheckbox. */
@Component({
  selector: "label[wabiSwitch]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Spread],
  providers: [accessor(() => WabiSwitch)],
  template: `
    <input [wabiSpread]="inputProps()" />
    <span [wabiSpread]="api().getControlProps()" [class]="track()"><span [wabiSpread]="api().getThumbProps()" [class]="thumb"></span></span>
    <span #label [wabiSpread]="api().getLabelProps()" [class]="labelClass" [hidden]="!hasLabel()"><ng-content /></span>
  `,
})
export class WabiSwitch extends BoxControl {
  readonly checked = model(false)
  protected readonly api = injectZag(zagSwitch.machine, zagSwitch.connect, () => ({
    ids: this.id() ? { hiddenInput: this.id() } : undefined,
    name: this.name(), disabled: this.isDisabled(), required: this.required(), checked: this.checked(),
    onCheckedChange: ({ checked }) => this.change(checked),
  })).api
  protected readonly inputProps = computed(() => ({ ...this.api().getHiddenInputProps(), role: "switch", ...this.naming() }))
  protected readonly track = computed(() => cn(w.root.base, this.class()))
  protected readonly thumb = w.thumb.base
  protected readonly labelClass = w.label.base

  protected override model() { return this.checked }
  protected override recipe() { return w.wrapper }
  protected override attrs() { return this.api().getRootProps() }
}
