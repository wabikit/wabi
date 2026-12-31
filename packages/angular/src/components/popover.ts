import * as hoverCard from "@zag-js/hover-card"
import * as popover from "@zag-js/popover"
import * as tooltip from "@zag-js/tooltip"
import { booleanAttribute, computed, Directive, input, numberAttribute } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Overlay, OverlayRoot } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"
import { WabiButton } from "./button"

/** Opens and closes by hovering, in milliseconds. */
@Directive()
abstract class DelayedRoot extends OverlayRoot {
  readonly openDelay = input(700, { transform: numberAttribute })
  readonly closeDelay = input(300, { transform: numberAttribute })
}

@Directive({ selector: "[wabiPopover]", exportAs: "wabiPopover" })
export class WabiPopover extends OverlayRoot {
  readonly modal = input(false, { transform: booleanAttribute })
  /** @internal */
  readonly api = injectZag(popover.machine, popover.connect, () => ({
    id: this.id(), open: this.open(), modal: this.modal(), portalled: this.portal(),
    onOpenChange: ({ open }) => this.open.set(open),
  })).api
  protected override recipeClass() { return "inline-block" }
}
@Directive({ selector: "[wabiPopoverTrigger]" })
export class WabiPopoverTrigger extends Part {
  private readonly root = injectRoot(WabiPopover, "wabiPopover")
  protected override attrs() { return this.root.api().getTriggerProps() }
}
@Directive({ selector: "[wabiPopoverContent]" })
export class WabiPopoverContent extends Overlay {
  private readonly root = injectRoot(WabiPopover, "wabiPopover")
  protected override positioner = { recipe: recipes.popover.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return this.root.api().getContentProps() }
  protected override recipe() { return recipes.popover.content }
}
/** Closes on click, unless a (click) listener calls preventDefault(). */
@Directive({ selector: "[wabiPopoverClose]" })
export class WabiPopoverClose extends WabiButton {
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  private readonly root = injectRoot(WabiPopover, "wabiPopover")
  protected override selection = computed(() => ({ appearance: this.appearance() ?? "outline", size: this.size() }))
  // Zag names it "close", which would hide the visible text.
  protected override attrs() { return { ...this.root.api().getCloseTriggerProps(), "aria-label": this.ariaLabel() ?? null } }
}

@Directive({ selector: "[wabiTooltip]", exportAs: "wabiTooltip" })
export class WabiTooltip extends DelayedRoot {
  readonly disabled = input(false, { transform: booleanAttribute })
  /** @internal */
  readonly api = injectZag(tooltip.machine, tooltip.connect, () => ({
    id: this.id(), open: this.open(), openDelay: this.openDelay(), closeDelay: this.closeDelay(), disabled: this.disabled(),
    onOpenChange: ({ open }) => this.open.set(open),
  })).api
  protected override recipeClass() { return "inline-block" }
}
@Directive({ selector: "[wabiTooltipTrigger]", host: { type: "button" } })
export class WabiTooltipTrigger extends Part {
  private readonly root = injectRoot(WabiTooltip, "wabiTooltip")
  protected override attrs() { return this.root.api().getTriggerProps() }
}
@Directive({ selector: "[wabiTooltipContent]" })
export class WabiTooltipContent extends Overlay {
  private readonly root = injectRoot(WabiTooltip, "wabiTooltip")
  protected override positioner = { recipe: recipes.tooltip.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return this.root.api().getContentProps() }
  protected override recipe() { return recipes.tooltip.content }
}

@Directive({ selector: "[wabiHoverCard]", exportAs: "wabiHoverCard" })
export class WabiHoverCard extends DelayedRoot {
  /** @internal */
  readonly api = injectZag(hoverCard.machine, hoverCard.connect, () => ({
    id: this.id(), open: this.open(), openDelay: this.openDelay(), closeDelay: this.closeDelay(),
    onOpenChange: ({ open }) => this.open.set(open),
  })).api
  protected override recipeClass() { return "inline-block" }
}
@Directive({ selector: "[wabiHoverCardTrigger]", host: { type: "button", "aria-haspopup": "true" } })
export class WabiHoverCardTrigger extends Part {
  private readonly root = injectRoot(WabiHoverCard, "wabiHoverCard")
  protected override recipe() { return recipes.hover_card.trigger }
  protected override attrs() { return ({ ...this.root.api().getTriggerProps(), "aria-expanded": this.root.api().open }) }
}
@Directive({ selector: "[wabiHoverCardContent]" })
export class WabiHoverCardContent extends Overlay {
  private readonly root = injectRoot(WabiHoverCard, "wabiHoverCard")
  protected override positioner = { recipe: recipes.hover_card.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return this.root.api().getContentProps() }
  protected override recipe() { return recipes.hover_card.content }
}
