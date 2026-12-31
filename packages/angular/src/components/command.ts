import * as combobox from "@zag-js/combobox"
import {
  afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, effect, type ElementRef, input, output,
  signal, untracked, viewChild,
} from "@angular/core"
import type * as dialog from "@zag-js/dialog"
import { recipes } from "../generated/recipes"
import { injectRoot, Part, provideRoot } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag, type PropTypes } from "../lib/zag"
import { DialogOverlay, DialogPart, DialogRoot } from "./dialog"

const r = recipes.command
const changeDetection = ChangeDetectionStrategy.OnPush

interface CommandEntry { value: string; label: string; disabled: boolean; el: HTMLElement; run: () => void }

/** A command palette: a dialog with a filtered list. Use [(open)]. */
@Directive({ selector: "[wabiCommand]", exportAs: "wabiCommand", providers: [provideRoot(DialogRoot, () => WabiCommand)] })
export class WabiCommand extends DialogRoot {}
@Directive({ selector: "[wabiCommandTrigger]" })
export class WabiCommandTrigger extends DialogPart {
  protected override recipe() { return r.trigger }
  protected get(api: dialog.Api<PropTypes>) { return api.getTriggerProps() }
}

@Component({
  selector: "[wabiCommandDialog]",
  changeDetection,
  imports: [Spread],
  template: `<div [wabiSpread]="api().getRootProps()"><label [wabiSpread]="api().getLabelProps()" class="sr-only">{{ label() }}</label><ng-content /></div>`,
})
export class WabiCommandDialog extends DialogOverlay {
  readonly label = input("Command palette")
  /** The value of the chosen item. */
  readonly selected = output<string>()

  private readonly entries = signal<CommandEntry[]>([])
  private readonly query = signal("")
  private readonly matching = computed(() => {
    const wanted = this.query().trim().toLowerCase()
    return this.entries().filter((entry) => entry.label.toLowerCase().includes(wanted))
  })
  private readonly collection = computed(() =>
    combobox.collection({ items: this.matching(), itemToValue: (e) => e.value, itemToString: (e) => e.label, isItemDisabled: (e) => e.disabled }))
  /** @internal */
  readonly isEmpty = computed(() => this.matching().length === 0)
  /** @internal */
  readonly api = injectZag(combobox.machine, combobox.connect<any, CommandEntry>, () => ({
    collection: this.collection(),
    // The list is always visible inside the dialog, which owns closing.
    open: this.root.api().open, disableLayer: true, closeOnSelect: false,
    value: [], inputValue: this.query(), selectionBehavior: "preserve" as const, inputBehavior: "autohighlight" as const,
    onInputValueChange: ({ inputValue, reason }: combobox.InputValueChangeDetails) => { if (reason === "input-change") this.query.set(inputValue) },
    onSelect: ({ itemValue }: combobox.SelectionDetails) => {
      this.close()
      this.entries().find((entry) => entry.value === itemValue)?.run()
      this.selected.emit(itemValue)
    },
  })).api

  constructor() {
    super()
    effect(() => { if (this.root.api().open) this.query.set("") })
  }
  /** @internal */
  close() { this.root.api().setOpen(false) }
  /** @internal Arrow keys follow this order, so keep it equal to the order on the page. */
  register(entry: CommandEntry) {
    this.entries.update((entries) =>
      [...entries.filter((e) => e.value !== entry.value), entry]
        .sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)))
  }
  /** @internal */
  unregister(value: string) { this.entries.update((entries) => entries.filter((entry) => entry.value !== value)) }

  protected override backdrop = { recipe: r.backdrop, attrs: () => this.root.api().getBackdropProps() }
  protected override positioner = { recipe: r.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected override recipe() { return r.dialog }
  protected override content() { return { ...super.content(), "aria-label": this.label() } }
}

@Directive({ selector: "input[wabiCommandInput]", host: { placeholder: "Type a command or search..." } })
export class WabiCommandInput extends Part {
  private readonly root = injectRoot(WabiCommandDialog, "wabiCommandDialog")
  protected override recipe() { return r.input }
  protected override attrs() {
    const props = this.root.api().getInputProps()
    return {
      ...props,
      // The combobox keeps Escape for itself; here it closes the dialog.
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === "Escape") this.root.close()
        props["onKeyDown"]?.(event)
      },
    }
  }
}
@Directive({ selector: "[wabiCommandList]" })
export class WabiCommandList extends Part {
  private readonly root = injectRoot(WabiCommandDialog, "wabiCommandDialog")
  protected override recipe() { return r.list }
  protected override attrs() { return { ...this.root.api().getContentProps(), hidden: false } }
}
/** Hidden while none of its items match. Use <div> for groups and items: templates cannot nest <li> in <li>. */
@Component({
  selector: "[wabiCommandGroup]",
  changeDetection,
  host: { role: "group", "[attr.aria-label]": "heading()" },
  template: `
    @if (heading()) { <div aria-hidden="true" [class]="headingClass">{{ heading() }}</div> }
    <div role="presentation"><ng-content /></div>
  `,
})
export class WabiCommandGroup extends Part {
  readonly heading = input<string>()
  protected readonly headingClass = r.heading.base
  protected override recipeClass() { return `${r.group.base} [&:not(:has([role=option]:not([hidden])))]:hidden` }
}
@Component({
  selector: "[wabiCommandItem]",
  changeDetection,
  template: `
    <span #text class="flex items-center gap-2"><ng-content>{{ label() }}</ng-content></span>
    @if (shortcut()) { <span [class]="shortcutClass">{{ shortcut() }}</span> }
  `,
})
export class WabiCommandItem extends Part {
  readonly value = input.required<string>()
  /** Text to search; defaults to the content. */
  readonly label = input<string>()
  readonly shortcut = input<string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  readonly selected = output<void>()

  private readonly root = injectRoot(WabiCommandDialog, "wabiCommandDialog")
  private readonly text = viewChild.required<ElementRef<HTMLElement>>("text")
  protected readonly shortcutClass = r.shortcut.base

  constructor() {
    super()
    afterRenderEffect((onCleanup) => {
      const value = this.value()
      const label = this.label() ?? this.text().nativeElement.textContent!.trim()
      const entry = { value, label, disabled: this.disabled(), el: this.element, run: () => this.selected.emit() }
      untracked(() => this.root.register(entry))
      onCleanup(() => this.root.unregister(value))
    })
  }
  protected override recipe() { return r.item }
  protected override attrs() {
    const item = this.root.api().collection.find(this.value())
    return item
      ? { ...this.root.api().getItemProps({ item }), hidden: false, style: {} }
      : { role: "option", "aria-selected": false, hidden: true, style: { display: "none" } }
  }
}
/** Shown when nothing matches. Place it outside wabiCommandList. */
@Component({ selector: "[wabiCommandEmpty]", changeDetection, host: { role: "status" }, template: `@if (root.isEmpty()) { <ng-content /> }` })
export class WabiCommandEmpty extends Part {
  protected readonly root = injectRoot(WabiCommandDialog, "wabiCommandDialog")
  protected override recipeClass() { return this.root.isEmpty() ? r.empty.base : `${r.empty.base} sr-only` }
}
