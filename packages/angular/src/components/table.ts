import { booleanAttribute, Directive, input, signal } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Part } from "../lib/part"

const r = recipes.table

/** Scrolls a wide table sideways. */
@Directive({ selector: "[wabiTableContainer]" })
export class WabiTableContainer extends Part {
  protected override recipe() { return r.wrapper }
}
@Directive({ selector: "[wabiTable]" })
export class WabiTable extends Part {
  protected override recipe() { return r.root }
}
@Directive({ selector: "[wabiTableHeader]" })
export class WabiTableHeader extends Part {
  protected override recipe() { return r.header }
}
@Directive({ selector: "[wabiTableBody]" })
export class WabiTableBody extends Part {
  protected override recipe() { return r.body }
}
@Directive({ selector: "[wabiTableFooter]" })
export class WabiTableFooter extends Part {
  protected override recipe() { return r.footer }
}
@Directive({
  selector: "[wabiTableRow]",
  host: { "[attr.data-state]": "isSelected() ? 'selected' : null", "[attr.aria-selected]": "isSelected() ? 'true' : null" },
})
export class WabiTableRow extends Part {
  readonly selected = input(false, { transform: booleanAttribute })
  /** @internal Set by the row's wabiDataTableCheckbox. */
  readonly checked = signal(false)
  protected isSelected() { return this.selected() || this.checked() }
  protected override recipe() { return r.row }
}
@Directive({ selector: "[wabiTableHead]", host: { scope: "col" } })
export class WabiTableHead extends Part {
  protected override recipe() { return r.head }
}
@Directive({ selector: "[wabiTableCell]" })
export class WabiTableCell extends Part {
  protected override recipe() { return r.cell }
}
@Directive({ selector: "[wabiTableCaption]" })
export class WabiTableCaption extends Part {
  protected override recipe() { return r.caption }
}
