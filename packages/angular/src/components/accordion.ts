import * as accordion from "@zag-js/accordion"
import * as collapsible from "@zag-js/collapsible"
import { booleanAttribute, ChangeDetectionStrategy, Component, Directive, input, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { visibility } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const r = recipes.accordion
const changeDetection = ChangeDetectionStrategy.OnPush

/** Use [(value)] with the open values. */
@Directive({ selector: "[wabiAccordion]" })
export class WabiAccordion extends Part {
  readonly id = input<string>()
  readonly value = model<string[]>([])
  readonly multiple = input(false, { transform: booleanAttribute })
  readonly collapsible = input(true, { transform: booleanAttribute })
  readonly disabled = input(false, { transform: booleanAttribute })
  /** @internal */
  readonly api = injectZag(accordion.machine, accordion.connect, () => ({
    id: this.id(), value: this.value(), multiple: this.multiple(), collapsible: this.collapsible(), disabled: this.disabled(),
    onValueChange: ({ value }) => this.value.set(value),
  })).api
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiAccordionItem]" })
export class WabiAccordionItem extends Part {
  readonly value = input.required<string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  /** @internal */
  readonly root = injectRoot(WabiAccordion, "wabiAccordion")
  /** @internal */
  readonly props = () => ({ value: this.value(), disabled: this.disabled() })
  protected override recipe() { return r.item }
  protected override attrs() { return this.root.api().getItemProps(this.props()) }
}
/** Goes on the heading around the trigger: <h3 wabiAccordionHeader>. */
@Directive({ selector: "[wabiAccordionHeader]" })
export class WabiAccordionHeader extends Part {
  protected override recipeClass() { return "flex" }
}
@Component({
  selector: "[wabiAccordionTrigger]", changeDetection, imports: [Icon],
  template: `<ng-content /><svg wabiIcon="chevronDown" [class]="icon"></svg>`,
})
export class WabiAccordionTrigger extends Part {
  private readonly item = injectRoot(WabiAccordionItem, "wabiAccordionItem")
  protected readonly icon = r.trigger_icon.base
  protected override recipe() { return r.trigger }
  protected override attrs() { return this.item.root.api().getItemTriggerProps(this.item.props()) }
}
@Component({
  selector: "[wabiAccordionContent]", changeDetection,
  template: `<div class="overflow-hidden"><div class="pb-4 pt-0"><ng-content /></div></div>`,
})
export class WabiAccordionContent extends Part {
  private readonly item = injectRoot(WabiAccordionItem, "wabiAccordionItem")
  protected override recipe() { return r.content }
  protected override attrs() {
    const api = this.item.root.api()
    return { ...api.getItemContentProps(this.item.props()), ...visibility(api.value.includes(this.item.value())) }
  }
}

const c = recipes.collapsible
@Directive({ selector: "[wabiCollapsible]", exportAs: "wabiCollapsible" })
export class WabiCollapsible extends Part {
  readonly id = input<string>()
  /** Use [(open)]. */
  readonly open = model(false)
  readonly disabled = input(false, { transform: booleanAttribute })
  /** @internal */
  readonly api = injectZag(collapsible.machine, collapsible.connect, () => ({
    id: this.id(), open: this.open(), disabled: this.disabled(),
    onOpenChange: ({ open }) => this.open.set(open),
  })).api
  protected override recipe() { return c.root }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiCollapsibleTrigger]" })
export class WabiCollapsibleTrigger extends Part {
  private readonly root = injectRoot(WabiCollapsible, "wabiCollapsible")
  protected override recipe() { return c.trigger }
  protected override attrs() { return this.root.api().getTriggerProps() }
}
@Component({
  selector: "[wabiCollapsibleContent]", changeDetection,
  template: `<div class="overflow-hidden"><ng-content /></div>`,
})
export class WabiCollapsibleContent extends Part {
  private readonly root = injectRoot(WabiCollapsible, "wabiCollapsible")
  protected override recipe() { return c.content }
  protected override attrs() { return { ...this.root.api().getContentProps(), ...visibility(this.root.api().open) } }
}
