import * as tooltip from "@zag-js/tooltip"
import {
  afterNextRender, afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, DestroyRef, Directive, type ElementRef, effect,
  inject, input, model, signal, untracked, viewChild,
} from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { Overlay } from "../lib/overlay"
import { injectRoot, Part } from "../lib/part"
import { IdGenerator, injectZag } from "../lib/zag"

const r = recipes.sidebar
const changeDetection = ChangeDetectionStrategy.OnPush
type Side = "left" | "right"

const isEditable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))

/** Cmd/Ctrl+B toggles it. The collapsed state is stored under `persistKey` ("" disables it). */
@Component({
  selector: "[wabiSidebarProvider]", exportAs: "wabiSidebarProvider", changeDetection,
  host: { "[attr.data-state]": "collapsed() ? 'collapsed' : 'expanded'", "[attr.data-mobile]": "mobileOpen() ? 'open' : 'closed'", "[attr.data-variant]": "variant()" },
  template: `<div aria-hidden="true" data-wabi-backdrop [class]="backdrop" (click)="mobileOpen.set(false)"></div><ng-content />`,
})
export class WabiSidebarProvider extends Part {
  readonly variant = input<"sidebar" | "floating" | "inset">("sidebar")
  /** Use [(collapsed)]. */
  readonly collapsed = model(false)
  readonly persistKey = input("wabi-sidebar")
  readonly mobileOpen = signal(false)
  readonly isDesktop = signal(true)
  /** @internal */
  readonly panel = signal<HTMLElement | undefined>(undefined)
  /** @internal */
  readonly panelId = inject(IdGenerator).next()
  protected readonly backdrop = r.backdrop.base
  private opener: Element | null = null

  constructor() {
    super()
    const destroyRef = inject(DestroyRef)
    let first = true
    // On mobile the open panel is modal: everything beside it is inert.
    afterRenderEffect(() => {
      const open = this.mobileOpen()
      if (first) {
        first = false
        return
      }
      const panel = untracked(this.panel)
      if (open) this.opener = document.activeElement
      for (const child of this.element.children) {
        if (child !== panel && !child.hasAttribute("data-wabi-backdrop")) child.toggleAttribute("inert", open)
      }
      if (open) panel?.focus()
      else (this.opener as HTMLElement | null)?.focus()
    })
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && this.mobileOpen()) this.mobileOpen.set(false)
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b" && !isEditable(event.target)) {
        event.preventDefault()
        this.toggle()
      }
    }
    afterNextRender({
      read: () => {
        const stored = this.persistKey() ? localStorage.getItem(this.persistKey()) : null
        if (stored !== null && (stored === "true") !== this.collapsed()) this.collapsed.set(stored === "true")
        const media = window.matchMedia("(min-width: 1024px)")
        const onMedia = () => {
          this.isDesktop.set(media.matches)
          if (media.matches) this.mobileOpen.set(false)
        }
        onMedia()
        media.addEventListener("change", onMedia)
        document.addEventListener("keydown", onKeydown)
        destroyRef.onDestroy(() => {
          media.removeEventListener("change", onMedia)
          document.removeEventListener("keydown", onKeydown)
        })
      },
    })
  }
  toggle() {
    if (!this.isDesktop()) {
      this.mobileOpen.update((open) => !open)
      return
    }
    this.collapsed.set(!this.collapsed())
    if (this.persistKey()) localStorage.setItem(this.persistKey(), String(this.collapsed()))
  }
  protected override recipeClass() { return this.variant() === "inset" ? `${r.provider.base} bg-sidebar` : r.provider.base }
}

@Directive()
abstract class SidebarPart extends Part {
  protected readonly sidebar = injectRoot(WabiSidebarProvider, "wabiSidebarProvider")
}

/** Must be a direct child of wabiSidebarProvider. */
@Directive({ selector: "[wabiSidebar]", host: { "aria-label": "Sidebar", tabindex: "-1" } })
export class WabiSidebar extends SidebarPart {
  readonly side = input<Side>("left")
  constructor() {
    super()
    this.sidebar.panel.set(this.element)
  }
  protected override recipeClass() { return `${r.root_base.base} ${r.root_side.variants.value[this.side()]}` }
  protected override attrs() {
    const { mobileOpen, isDesktop, panelId } = this.sidebar
    return {
      id: panelId, inert: !isDesktop() && !mobileOpen(),
      role: mobileOpen() ? "dialog" : undefined, "aria-modal": mobileOpen() ? "true" : undefined,
    }
  }
}
@Component({
  selector: "[wabiSidebarTrigger]", changeDetection, imports: [Icon],
  host: { type: "button", "aria-label": "Toggle sidebar" },
  template: `<ng-content><svg wabiIcon="panel" class="h-[18px] w-[18px]"></svg></ng-content>`,
})
export class WabiSidebarTrigger extends SidebarPart {
  protected override recipe() { return r.trigger }
  protected override attrs() {
    const { collapsed, mobileOpen, isDesktop, panelId } = this.sidebar
    return { "aria-controls": panelId, "aria-expanded": isDesktop() ? !collapsed() : mobileOpen(), onClick: () => this.sidebar.toggle() }
  }
}
/** Thin strip at the edge that toggles on click; mouse only, wabiSidebarTrigger is the accessible control. */
@Directive({ selector: "[wabiSidebarRail]", host: { type: "button", "aria-label": "Toggle sidebar", tabindex: "-1", "(click)": "sidebar.toggle()" } })
export class WabiSidebarRail extends SidebarPart {
  readonly side = input<Side>("left")
  protected override recipeClass() { return `${r.rail_base.base} ${r.rail_side.variants.value[this.side()]}` }
}
@Directive({ selector: "[wabiSidebarHeader]" })
export class WabiSidebarHeader extends Part {
  protected override recipe() { return r.header }
}
@Directive({ selector: "[wabiSidebarContent]" })
export class WabiSidebarContent extends Part {
  protected override recipe() { return r.content }
}
@Directive({ selector: "[wabiSidebarFooter]" })
export class WabiSidebarFooter extends Part {
  protected override recipe() { return r.footer }
}
/** The page beside the sidebar: use a <main>. */
@Directive({ selector: "[wabiSidebarInset]" })
export class WabiSidebarInset extends Part {
  protected override recipe() { return r.inset }
}
@Directive({ selector: "input[wabiSidebarInput]", host: { type: "search", "aria-label": "Search" } })
export class WabiSidebarInput extends Part {
  protected override recipe() { return r.input }
}
@Directive({ selector: "[wabiSidebarGroup]", host: { role: "group" } })
export class WabiSidebarGroup extends Part {
  protected override recipe() { return r.group }
}
/** A group that folds under its `label`. */
@Component({
  selector: "details[wabiSidebarCollapsibleGroup]", changeDetection, imports: [Icon],
  template: `
    <summary [class]="summary">
      <span>{{ label() }}</span>
      <svg wabiIcon="chevronRight" class="ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible-group:rotate-90"></svg>
    </summary>
    <ng-content />
  `,
})
export class WabiSidebarCollapsibleGroup extends Part {
  readonly label = input.required<string>()
  readonly open = input(true, { transform: booleanAttribute })
  protected readonly summary = r.group_summary.base
  protected override recipeClass() { return `${r.group.base} group/collapsible-group wabi-collapsible` }
  protected override attrs() { return { open: this.open() } }
}
@Directive({ selector: "[wabiSidebarGroupLabel]" })
export class WabiSidebarGroupLabel extends Part {
  protected override recipe() { return r.group_label }
}
@Directive({ selector: "[wabiSidebarMenu]" })
export class WabiSidebarMenu extends Part {
  protected override recipe() { return r.menu }
}
@Directive({ selector: "[wabiSidebarMenuItem]" })
export class WabiSidebarMenuItem extends Part {
  protected override recipe() { return r.menu_item }
}

@Directive({ selector: "[wabiSidebarTooltip]" })
export class SidebarTooltip extends Overlay {
  private readonly root = injectRoot(WabiSidebarMenuButton, "wabiSidebarMenuButton")
  protected override positioner = { recipe: recipes.tooltip.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return true }
  protected isOpen() { return this.root.api().open }
  protected content() { return this.root.api().getContentProps() }
  protected override recipe() { return recipes.tooltip.content }
}
/** On a link or button. Wrap the text in a <span>: it is hidden while collapsed. `tooltip` replaces it then. */
@Component({
  selector: "[wabiSidebarMenuButton]", changeDetection, imports: [SidebarTooltip],
  host: { "[attr.aria-current]": "active() ? 'page' : null" },
  template: `<ng-content />@if (tooltip()) { <span wabiSidebarTooltip>{{ tooltip() }}</span> }`,
})
export class WabiSidebarMenuButton extends SidebarPart {
  readonly active = input(false, { transform: booleanAttribute })
  readonly tooltip = input<string>()
  /** @internal */
  readonly api = injectZag(tooltip.machine, tooltip.connect, () => ({
    openDelay: 0, closeDelay: 0, disabled: !this.tooltip() || !this.sidebar.collapsed() || !this.sidebar.isDesktop(),
  })).api
  protected override recipe() { return r.menu_button }
  protected override attrs() { return this.tooltip() ? this.api().getTriggerProps() : {} }
}
@Directive({ selector: "[wabiSidebarMenuAction]", host: { type: "button" } })
export class WabiSidebarMenuAction extends Part {
  protected override recipe() { return r.menu_action }
}
@Directive({ selector: "[wabiSidebarMenuBadge]" })
export class WabiSidebarMenuBadge extends Part {
  protected override recipe() { return r.menu_badge }
}
@Component({
  selector: "[wabiSidebarMenuSkeleton]", changeDetection,
  template: `@if (showIcon()) { <div [class]="icon"></div> }<div [class]="bar"></div>`,
})
export class WabiSidebarMenuSkeleton extends Part {
  readonly showIcon = input(true, { transform: booleanAttribute })
  protected readonly icon = r.menu_skeleton_icon.base
  protected readonly bar = r.menu_skeleton_bar.base
  protected override recipe() { return r.menu_skeleton }
}

/** Holds a wabiSidebarMenuSub, shown as a flyout on hover or focus while collapsed. Mark an icon with wabiSidebarIcon. */
@Component({
  selector: "details[wabiSidebarMenuCollapsible]", changeDetection, imports: [Icon],
  host: { "(mouseenter)": "enter()", "(mouseleave)": "leave()", "(focusin)": "enter()", "(focusout)": "leave()" },
  template: `
    <summary #trigger [class]="summary">
      <ng-content select="[wabiSidebarIcon]" />
      <span>{{ label() }}</span>
      <svg wabiIcon="chevronRight" class="chevron ml-auto h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible:rotate-90"></svg>
    </summary>
    <ng-content />
  `,
})
export class WabiSidebarMenuCollapsible extends SidebarPart {
  readonly label = input.required<string>()
  readonly open = input(false, { transform: booleanAttribute })
  protected readonly summary = r.menu_collapsible_summary.base
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>("trigger")
  private readonly flyout = signal(false)
  private timer: ReturnType<typeof setTimeout> | undefined

  constructor() {
    super()
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") this.close() }
    afterRenderEffect((onCleanup) => {
      const el = this.element.querySelector<HTMLElement>(":scope > ul")
      if (!this.flyout() || !el) return
      el.dataset["flyout"] = "open"
      const rect = this.trigger().nativeElement.getBoundingClientRect()
      const flip = rect.right + 8 + el.offsetWidth > window.innerWidth
      el.style.top = `${Math.round(rect.top)}px`
      el.style.left = `${Math.round(flip ? rect.left - el.offsetWidth - 8 : rect.right + 8)}px`
      document.addEventListener("keydown", onEscape)
      onCleanup(() => {
        el.dataset["flyout"] = "closed"
        el.style.top = el.style.left = ""
        document.removeEventListener("keydown", onEscape)
      })
    })
    effect(() => {
      this.sidebar.collapsed()
      untracked(() => this.close())
    })
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer))
  }
  private close() {
    clearTimeout(this.timer)
    this.flyout.set(false)
  }
  protected enter() {
    clearTimeout(this.timer)
    if (this.sidebar.collapsed() && this.sidebar.isDesktop()) this.flyout.set(true)
  }
  protected leave() {
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.close(), 150)
  }
  protected override recipe() { return r.menu_collapsible }
  // Closed <details> do not render their content, so the flyout needs it open.
  protected override attrs() { return { open: this.open() || this.flyout() || undefined } }
}
@Directive({ selector: "[wabiSidebarMenuSub]" })
export class WabiSidebarMenuSub extends Part {
  protected override recipe() { return r.menu_sub }
}
@Directive({ selector: "[wabiSidebarMenuSubItem]" })
export class WabiSidebarMenuSubItem extends Part {
  protected override recipe() { return r.menu_sub_item }
}
@Directive({ selector: "[wabiSidebarMenuSubButton]", host: { "[attr.aria-current]": "active() ? 'page' : null" } })
export class WabiSidebarMenuSubButton extends Part {
  readonly active = input(false, { transform: booleanAttribute })
  protected override recipe() { return r.menu_sub_button }
}
