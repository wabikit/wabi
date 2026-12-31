import { booleanAttribute, ChangeDetectionStrategy, Component, computed, DestroyRef, Directive, effect, inject, input, model, signal, untracked } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { injectRoot, Part } from "../lib/part"
import { WabiTableRow } from "./table"

const r = recipes.data_table
const changeDetection = ChangeDetectionStrategy.OnPush

/** Row selection for a wabiTable. Use [(selected)] with the row values. */
@Component({
  selector: "[wabiDataTable]", changeDetection,
  template: `<ng-content /><span role="status" class="sr-only">{{ announcement() }}</span>`,
})
export class WabiDataTable extends Part {
  readonly selected = model<string[]>([])
  protected readonly announcement = signal("")
  /** @internal Values of the rendered row checkboxes. */
  readonly rows = signal<readonly string[]>([])
  /** @internal */
  select(values: string[]) {
    this.selected.set(values)
    this.announcement.set(values.length === 0 ? "No rows selected" : `${values.length} row${values.length === 1 ? "" : "s"} selected`)
  }
}

/** Selects the row with that `value`, or every row with `selectAll`. */
@Directive({ selector: "input[wabiDataTableCheckbox]", host: { type: "checkbox" } })
export class WabiDataTableCheckbox extends Part {
  readonly value = input("")
  readonly selectAll = input(false, { transform: booleanAttribute })
  /** Names the row for screen readers. */
  readonly rowLabel = input<string>()

  private readonly root = injectRoot(WabiDataTable, "wabiDataTable")
  private readonly count = computed(() => this.root.rows().filter((value) => this.root.selected().includes(value)).length)
  private readonly checked = computed(() =>
    this.selectAll() ? this.count() > 0 && this.count() === this.root.rows().length : this.root.selected().includes(this.value()))

  constructor() {
    super()
    const row = inject(WabiTableRow, { optional: true })
    effect((onCleanup) => {
      if (this.selectAll()) return
      const value = this.value()
      untracked(() => this.root.rows.update((rows) => [...rows, value]))
      onCleanup(() => this.root.rows.update((rows) => rows.filter((other) => other !== value)))
    })
    effect(() => { if (!this.selectAll()) row?.checked.set(this.checked()) })
    inject(DestroyRef).onDestroy(() => row?.checked.set(false))
  }
  private toggle(on: boolean) {
    const next = new Set(this.root.selected())
    for (const value of this.selectAll() ? this.root.rows() : [this.value()]) on ? next.add(value) : next.delete(value)
    this.root.select([...next])
  }
  protected override recipe() { return r.checkbox }
  protected override attrs() {
    return {
      value: this.value(),
      checked: this.checked(),
      indeterminate: this.selectAll() && !this.checked() && this.count() > 0,
      "aria-label": this.selectAll() ? "Select all rows" : `Select row ${this.rowLabel() ?? this.value()}`,
      onChange: (event: Event) => this.toggle((event.target as HTMLInputElement).checked),
    }
  }
}

/** A sort control: put it on a link, or on a button and listen to (click). */
@Component({
  selector: "[wabiDataTableColumnHeader]", changeDetection, imports: [Icon],
  template: `
    <ng-content />
    @switch (sorted()) {
      @case ("asc") { <svg wabiIcon="chevronUp" class="h-3.5 w-3.5"></svg><span class="sr-only">, sorted ascending</span> }
      @case ("desc") { <svg wabiIcon="chevronDown" class="h-3.5 w-3.5"></svg><span class="sr-only">, sorted descending</span> }
      @default { <svg wabiIcon="sort" class="h-3.5 w-3.5 opacity-50"></svg> }
    }
  `,
})
export class WabiDataTableColumnHeader extends Part {
  readonly sorted = input<"asc" | "desc">()
  protected override recipe() { return r.column_header }
  protected override defaults(): Record<string, string> { return this.element.tagName === "BUTTON" ? { type: "button" } : {} }
}
