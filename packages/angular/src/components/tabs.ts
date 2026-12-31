import * as tabs from "@zag-js/tabs"
import { booleanAttribute, Directive, input, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const r = recipes.tabs

/** Use [(value)] with the value of the open tab. */
@Directive({ selector: "[wabiTabs]" })
export class WabiTabs<T extends string = string> extends Part {
  readonly id = input<string>()
  readonly value = model<T>("" as T)
  readonly variant = input<"standard" | "pill" | "underline">("standard")
  readonly activationMode = input<"automatic" | "manual">("automatic")
  /** @internal */
  readonly api = injectZag(tabs.machine, tabs.connect, () => ({
    id: this.id(), value: this.value() || null, activationMode: this.activationMode(),
    onValueChange: ({ value }) => this.value.set(value as T),
  })).api
  protected override recipe() { return r.root }
  protected override attrs() { return { ...this.api().getRootProps(), "data-variant": this.variant() } }
}
@Directive({ selector: "[wabiTabsList]" })
export class WabiTabsList extends Part {
  private readonly root = injectRoot(WabiTabs, "wabiTabs")
  protected override recipe() { return r.list }
  protected override attrs() { return this.root.api().getListProps() }
}
@Directive({ selector: "[wabiTabsTrigger]" })
export class WabiTabsTrigger extends Part {
  readonly value = input.required<string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  private readonly root = injectRoot(WabiTabs, "wabiTabs")
  protected override recipe() { return r.trigger }
  protected override attrs() { return this.root.api().getTriggerProps({ value: this.value(), disabled: this.disabled() }) }
}
@Directive({ selector: "[wabiTabsContent]" })
export class WabiTabsContent extends Part {
  readonly value = input.required<string>()
  private readonly root = injectRoot(WabiTabs, "wabiTabs")
  protected override recipe() { return r.content }
  protected override attrs() { return this.root.api().getContentProps({ value: this.value() }) }
}
