import * as menu from "@zag-js/menu"
import {
  afterNextRender, booleanAttribute, ChangeDetectionStrategy, Component, Directive, effect, input, model, output,
  type Signal,
} from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { Overlay, OverlayRoot } from "../lib/overlay"
import { injectRoot, Part, provideRoot } from "../lib/part"
import { injectZag, type PropTypes } from "../lib/zag"

interface MenuZag { readonly api: Signal<menu.Api<PropTypes>>; readonly service: menu.Service }

/** A menu or submenu, as its parts see it. */
export abstract class MenuLevel {
  abstract readonly zag: MenuZag
  abstract readonly portal: Signal<boolean>
  /** Runs when an item with that value is chosen, at any depth. */
  abstract readonly handlers: Map<string, () => void>
  abstract choose(value: string): void
  readonly parent?: MenuLevel
}

const ROOT = "wabiDropdownMenu or wabiContextMenu"

@Directive()
abstract class MenuRoot extends OverlayRoot implements MenuLevel {
  /** The value of the chosen item, at any depth. */
  readonly selected = output<string>()
  /** @internal */
  readonly handlers = new Map<string, () => void>()
  /** @internal */
  readonly zag: MenuZag = injectZag(menu.machine, menu.connect, () => ({
    id: this.id(), open: this.open(),
    onSelect: ({ value }) => this.choose(value),
    onOpenChange: ({ open }) => this.open.set(open),
  }))
  /** @internal */
  choose(value: string) {
    this.handlers.get(value)?.()
    this.selected.emit(value)
  }
  protected override recipeClass() { return "inline-block" }
}

@Directive()
abstract class MenuPart extends Part {
  protected readonly level = injectRoot(MenuLevel, ROOT)
}

@Directive()
abstract class MenuItem extends MenuPart {
  readonly value = input.required<string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  protected abstract run(): void

  constructor() {
    super()
    effect((onCleanup) => {
      const value = this.value()
      this.level.handlers.set(value, () => this.run())
      onCleanup(() => this.level.handlers.delete(value))
    })
  }
  protected override attrs(): object {
    return this.level.zag.api().getItemProps({ value: this.value(), disabled: this.disabled() })
  }
}

@Directive()
abstract class MenuOption extends MenuItem {
  protected abstract readonly type: "checkbox" | "radio"
  protected abstract isChecked(): boolean
  protected override attrs() {
    return this.level.zag.api().getOptionItemProps({ type: this.type, value: this.value(), disabled: this.disabled(), checked: this.isChecked() })
  }
}

@Directive()
abstract class CheckboxItem extends MenuOption {
  /** Use [(checked)]. */
  readonly checked = model(false)
  protected readonly type = "checkbox"
  protected isChecked() { return this.checked() }
  protected run() { this.checked.set(!this.checked()) }
}

@Directive({ host: { role: "group" } })
export abstract class MenuRadioGroup<T extends string = string> extends Part {
  /** Use [(value)] with the value of the chosen item. */
  readonly value = model<T>("" as T)
}

@Directive()
abstract class RadioItem extends MenuOption {
  private readonly group = injectRoot(MenuRadioGroup, "wabiDropdownMenuRadioGroup or wabiContextMenuRadioGroup")
  protected readonly type = "radio"
  protected isChecked() { return this.group.value() === this.value() }
  protected run() { this.group.value.set(this.value()) }
}

@Directive()
abstract class MenuSub extends Part implements MenuLevel {
  /** @internal */
  readonly parent = injectRoot(MenuLevel, ROOT, true)
  /** @internal */
  readonly portal = this.parent.portal
  /** @internal */
  readonly handlers = this.parent.handlers
  /** @internal */
  readonly zag: MenuZag = injectZag(menu.machine, menu.connect, () => ({ onSelect: ({ value }) => this.choose(value) }))

  constructor() {
    super()
    afterNextRender({
      read: () => {
        this.parent.zag.api().setChild(this.zag.service)
        this.zag.api().setParent(this.parent.zag.service)
      },
    })
  }
  /** @internal */
  choose(value: string) { this.parent.choose(value) }
  protected override recipeClass() { return "contents" }
}

@Directive()
abstract class SubTrigger extends MenuPart {
  protected override attrs() {
    const { parent, zag } = this.level
    if (!parent) throw new Error("[wabi] A menu's SubTrigger must be used inside its Sub")
    return parent.zag.api().getTriggerItemProps(zag.api())
  }
}

@Directive()
abstract class MenuContent extends Overlay {
  protected readonly level = injectRoot(MenuLevel, ROOT)
  protected portal() { return this.level.portal() }
  protected isOpen() { return this.level.zag.api().open }
  protected content() { return this.level.zag.api().getContentProps() }
}

const changeDetection = ChangeDetectionStrategy.OnPush

const d = recipes.dropdown_menu
@Directive({ selector: "[wabiDropdownMenu]", exportAs: "wabiDropdownMenu", providers: [provideRoot(MenuLevel, () => WabiDropdownMenu)] })
export class WabiDropdownMenu extends MenuRoot {}
@Directive({ selector: "[wabiDropdownMenuTrigger]" })
export class WabiDropdownMenuTrigger extends MenuPart {
  protected override defaults() { return { type: "button" } }
  protected override attrs() { return this.level.zag.api().getTriggerProps() }
}
@Directive({ selector: "[wabiDropdownMenuItem]" })
export class WabiDropdownMenuItem extends MenuItem {
  readonly selected = output<void>()
  protected override recipe() { return d.item }
  protected run() { this.selected.emit() }
}
@Component({ selector: "[wabiDropdownMenuCheckboxItem]", changeDetection, imports: [Icon], template: `<span [hidden]="!isChecked()" [class]="indicator"><svg wabiIcon="check" class="h-4 w-4"></svg></span><ng-content />` })
export class WabiDropdownMenuCheckboxItem extends CheckboxItem {
  protected readonly indicator = d.item_indicator.base
  protected override recipe() { return d.checkbox_item }
}
@Directive({ selector: "[wabiDropdownMenuRadioGroup]", providers: [provideRoot(MenuRadioGroup, () => WabiDropdownMenuRadioGroup)] })
export class WabiDropdownMenuRadioGroup<T extends string = string> extends MenuRadioGroup<T> {}
@Component({ selector: "[wabiDropdownMenuRadioItem]", changeDetection, imports: [Icon], template: `<span [hidden]="!isChecked()" [class]="indicator"><svg wabiIcon="dot" class="h-4 w-4"></svg></span><ng-content />` })
export class WabiDropdownMenuRadioItem extends RadioItem {
  protected readonly indicator = d.item_indicator.base
  protected override recipe() { return d.radio_item }
}
@Directive({ selector: "[wabiDropdownMenuSub]", providers: [provideRoot(MenuLevel, () => WabiDropdownMenuSub)] })
export class WabiDropdownMenuSub extends MenuSub {}
@Component({
  selector: "[wabiDropdownMenuSubTrigger]", changeDetection, imports: [Icon],
  template: `<ng-content /><svg wabiIcon="chevronRight" class="ml-auto h-4 w-4 shrink-0"></svg>`,
})
export class WabiDropdownMenuSubTrigger extends SubTrigger {
  protected override recipe() { return d.sub_trigger }
}
@Directive({ selector: "[wabiDropdownMenuContent]" })
export class WabiDropdownMenuContent extends MenuContent {
  protected override positioner = { recipe: d.positioner, attrs: () => this.level.zag.api().getPositionerProps() }
  protected override recipe() { return d.content }
}
@Directive({ selector: "[wabiDropdownMenuSubContent]" })
export class WabiDropdownMenuSubContent extends MenuContent {
  protected override positioner = { recipe: d.positioner, attrs: () => this.level.zag.api().getPositionerProps() }
  protected override recipe() { return d.sub_content }
}
@Directive({ selector: "[wabiDropdownMenuLabel]", host: { role: "none" } })
export class WabiDropdownMenuLabel extends Part {
  protected override recipe() { return d.label }
}
@Directive({ selector: "[wabiDropdownMenuSeparator]", host: { role: "separator" } })
export class WabiDropdownMenuSeparator extends Part {
  protected override recipe() { return d.separator }
}
@Directive({ selector: "[wabiDropdownMenuShortcut]" })
export class WabiDropdownMenuShortcut extends Part {
  protected override recipe() { return d.shortcut }
}

const c = recipes.context_menu
/** Opens on right click or long press on the trigger. */
@Directive({ selector: "[wabiContextMenu]", exportAs: "wabiContextMenu", providers: [provideRoot(MenuLevel, () => WabiContextMenu)] })
export class WabiContextMenu extends MenuRoot {}
@Directive({ selector: "[wabiContextMenuTrigger]" })
export class WabiContextMenuTrigger extends MenuPart {
  protected override defaults() { return { type: "button" } }
  protected override attrs() { return this.level.zag.api().getContextTriggerProps() }
}
@Directive({ selector: "[wabiContextMenuItem]" })
export class WabiContextMenuItem extends MenuItem {
  readonly selected = output<void>()
  protected override recipe() { return c.item }
  protected run() { this.selected.emit() }
}
@Component({ selector: "[wabiContextMenuCheckboxItem]", changeDetection, imports: [Icon], template: `<span [hidden]="!isChecked()" [class]="indicator"><svg wabiIcon="check" class="h-4 w-4"></svg></span><ng-content />` })
export class WabiContextMenuCheckboxItem extends CheckboxItem {
  protected readonly indicator = c.item_indicator.base
  protected override recipe() { return c.checkbox_item }
}
@Directive({ selector: "[wabiContextMenuRadioGroup]", providers: [provideRoot(MenuRadioGroup, () => WabiContextMenuRadioGroup)] })
export class WabiContextMenuRadioGroup<T extends string = string> extends MenuRadioGroup<T> {}
@Component({ selector: "[wabiContextMenuRadioItem]", changeDetection, imports: [Icon], template: `<span [hidden]="!isChecked()" [class]="indicator"><svg wabiIcon="dot" class="h-4 w-4"></svg></span><ng-content />` })
export class WabiContextMenuRadioItem extends RadioItem {
  protected readonly indicator = c.item_indicator.base
  protected override recipe() { return c.radio_item }
}
@Directive({ selector: "[wabiContextMenuSub]", providers: [provideRoot(MenuLevel, () => WabiContextMenuSub)] })
export class WabiContextMenuSub extends MenuSub {}
@Component({
  selector: "[wabiContextMenuSubTrigger]", changeDetection, imports: [Icon],
  template: `<ng-content /><svg wabiIcon="chevronRight" class="ml-auto h-4 w-4 shrink-0"></svg>`,
})
export class WabiContextMenuSubTrigger extends SubTrigger {
  protected override recipe() { return c.sub_trigger }
}
@Directive({ selector: "[wabiContextMenuContent]" })
export class WabiContextMenuContent extends MenuContent {
  protected override positioner = { recipe: c.positioner, attrs: () => this.level.zag.api().getPositionerProps() }
  protected override recipe() { return c.content }
}
@Directive({ selector: "[wabiContextMenuSubContent]" })
export class WabiContextMenuSubContent extends MenuContent {
  protected override positioner = { recipe: c.positioner, attrs: () => this.level.zag.api().getPositionerProps() }
  protected override recipe() { return c.sub_content }
}
@Directive({ selector: "[wabiContextMenuLabel]", host: { role: "none" } })
export class WabiContextMenuLabel extends Part {
  protected override recipe() { return c.label }
}
@Directive({ selector: "[wabiContextMenuSeparator]", host: { role: "separator" } })
export class WabiContextMenuSeparator extends Part {
  protected override recipe() { return c.separator }
}
@Directive({ selector: "[wabiContextMenuShortcut]" })
export class WabiContextMenuShortcut extends Part {
  protected override recipe() { return c.shortcut }
}
