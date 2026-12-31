import * as ratingGroup from "@zag-js/rating-group"
import { booleanAttribute, ChangeDetectionStrategy, Component, Directive, input, model, numberAttribute } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const r = recipes.rating_group
const changeDetection = ChangeDetectionStrategy.OnPush

@Component({
  selector: "[wabiRatingGroupItem]",
  changeDetection,
  template: `
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="absolute inset-0 h-full w-full"><path [attr.d]="star" /></svg>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class="absolute inset-0 h-full w-full text-yellow-400 opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]"><path [attr.d]="star" /></svg>
  `,
})
export class WabiRatingGroupItem extends Part {
  readonly index = input.required({ transform: numberAttribute })
  private readonly root = injectRoot(WabiRatingGroup, "wabiRatingGroup")
  protected readonly star = "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
  protected override recipe() { return r.item }
  protected override attrs() { return this.root.api().getItemProps({ index: this.index() }) }
}

/** Without a wabiRatingGroupLabel, pass an aria-label. Renders every star unless given content. */
@Component({
  selector: "[wabiRatingGroupControl]",
  changeDetection,
  imports: [WabiRatingGroupItem],
  template: `<ng-content>@for (index of root.api().items; track index) { <span wabiRatingGroupItem [index]="index"></span> }</ng-content>`,
})
export class WabiRatingGroupControl extends Part {
  protected readonly root = injectRoot(WabiRatingGroup, "wabiRatingGroup")
  protected override recipe() { return r.control }
  protected override attrs() { return this.root.api().getControlProps() }
}

@Directive({ selector: "[wabiRatingGroupLabel]" })
export class WabiRatingGroupLabel extends Part {
  private readonly root = injectRoot(WabiRatingGroup, "wabiRatingGroup")
  protected override recipe() { return r.label }
  protected override attrs() { return this.root.api().getLabelProps() }
}

/** Use [(value)] or a form. Renders `count` stars unless given content. */
@Component({
  selector: "[wabiRatingGroup]",
  changeDetection,
  imports: [WabiRatingGroupControl],
  providers: [accessor(() => WabiRatingGroup)],
  template: `
    <ng-content><div wabiRatingGroupControl></div></ng-content>
    @if (name()) { <input type="hidden" [name]="name()" [value]="value() > 0 ? value() : ''" [disabled]="isDisabled()" /> }
  `,
})
export class WabiRatingGroup extends Control<number> {
  readonly id = input<string>()
  readonly value = model(0)
  readonly count = input(5, { transform: numberAttribute })
  readonly allowHalf = input(false, { transform: booleanAttribute })
  readonly readOnly = input(false, { transform: booleanAttribute })
  protected readonly empty = 0
  /** @internal */
  readonly api = injectZag(ratingGroup.machine, ratingGroup.connect, () => ({
    id: this.id(), value: this.value(), count: this.count(), allowHalf: this.allowHalf(), readOnly: this.readOnly(), disabled: this.isDisabled(),
    onValueChange: ({ value }) => this.change(value),
  })).api
  protected override model() { return this.value }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
