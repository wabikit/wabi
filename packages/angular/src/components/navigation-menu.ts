import * as navigationMenu from "@zag-js/navigation-menu"
import { afterNextRender, afterRenderEffect, DestroyRef, Directive, inject, input, output, signal } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Overlay } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const r = recipes.navigation_menu

@Directive({ selector: "[wabiNavigationMenu]" })
export class WabiNavigationMenu extends Part {
  readonly id = input<string>()
  readonly orientation = input<"horizontal" | "vertical">("horizontal")
  /** The value of the open item, "" when none is. */
  readonly openChange = output<string>()
  /** @internal */
  readonly api = injectZag(navigationMenu.machine, navigationMenu.connect, () => ({
    id: this.id(), orientation: this.orientation(),
    onValueChange: ({ value }) => this.openChange.emit(value),
  })).api
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiNavigationMenuList]" })
export class WabiNavigationMenuList extends Part {
  private readonly root = injectRoot(WabiNavigationMenu, "wabiNavigationMenu")
  protected override recipe() { return r.list }
  protected override attrs() { return this.root.api().getListProps() }
}
@Directive({ selector: "[wabiNavigationMenuItem]" })
export class WabiNavigationMenuItem extends Part {
  readonly value = input.required<string>()
  /** @internal */
  readonly root = injectRoot(WabiNavigationMenu, "wabiNavigationMenu")
  /** @internal */
  readonly props = () => ({ value: this.value() })
  protected override recipe() { return r.item }
  protected override attrs() { return this.root.api().getItemProps(this.props()) }
}
@Directive({ selector: "[wabiNavigationMenuTrigger]", host: { type: "button" } })
export class WabiNavigationMenuTrigger extends Part {
  private readonly item = injectRoot(WabiNavigationMenuItem, "wabiNavigationMenuItem")
  protected override recipe() { return r.trigger }
  protected override attrs() { return this.item.root.api().getTriggerProps(this.item.props()) }
}
/** Moved under <body> and pinned below its trigger, so no ancestor clips it. */
@Directive({ selector: "[wabiNavigationMenuContent]" })
export class WabiNavigationMenuContent extends Overlay {
  private readonly item = injectRoot(WabiNavigationMenuItem, "wabiNavigationMenuItem")
  private readonly position = signal({ top: "0px", left: "0px" })

  constructor() {
    super()
    const reposition = () => {
      const { id } = this.item.root.api().getTriggerProps(this.item.props()) as { id: string }
      const trigger = document.getElementById(id)
      if (!this.isOpen() || !trigger) return
      const rect = trigger.getBoundingClientRect()
      const maxLeft = window.innerWidth - this.element.offsetWidth - 8
      this.position.set({ top: `${rect.bottom + 6}px`, left: `${Math.max(8, Math.min(rect.left, maxLeft))}px` })
    }
    afterRenderEffect({ mixedReadWrite: reposition })
    const destroyRef = inject(DestroyRef)
    afterNextRender({
      read: () => {
        window.addEventListener("scroll", reposition, true)
        window.addEventListener("resize", reposition)
        destroyRef.onDestroy(() => {
          window.removeEventListener("scroll", reposition, true)
          window.removeEventListener("resize", reposition)
        })
      },
    })
  }
  protected portal() { return true }
  protected isOpen() { return this.item.root.api().value === this.item.value() }
  protected content() {
    return { ...this.item.root.api().getContentProps(this.item.props()), style: { position: "fixed", ...this.position() } }
  }
  protected override recipe() { return r.content }
}
@Directive({ selector: "a[wabiNavigationMenuLink]" })
export class WabiNavigationMenuLink extends Part {
  private readonly item = injectRoot(WabiNavigationMenuItem, "wabiNavigationMenuItem")
  protected override recipe() { return r.link }
  protected override attrs() { return this.item.root.api().getLinkProps(this.item.props()) }
}
