import { parseDate, type DateValue } from "@internationalized/date"
import * as datePicker from "@zag-js/date-picker"
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, input, model, type Signal } from "@angular/core"
import { recipes } from "../generated/recipes"
import { accessor, Control } from "../lib/control"
import { Icon } from "../lib/icons"
import { Overlay } from "../lib/overlay"
import { injectRoot } from "../lib/part"
import { Spread } from "../lib/spread.directive"
import { injectZag, type Attrs, type PropTypes } from "../lib/zag"

const r = recipes.date_picker
const changeDetection = ChangeDetectionStrategy.OnPush

const parse = (value: string | string[]) => ([] as string[]).concat(value).filter(Boolean).map((date) => parseDate(date))

/** Shared by Calendar and DatePicker. */
@Directive()
export abstract class DateControl<T extends string | string[]> extends Control<T> {
  readonly id = input<string>()
  /** ISO dates ("2026-01-31"): a string for "single", otherwise an array. Use [(value)] or a form. */
  readonly value = model<T>("" as T)
  readonly selectionMode = input<"single" | "multiple" | "range">("single")
  readonly min = input<string>()
  readonly max = input<string>()
  readonly locale = input("en-US")
  readonly readOnly = input(false, { transform: booleanAttribute })
  /** Use [(open)]. */
  readonly open = model(false)

  protected get empty() { return (this.selectionMode() === "single" ? "" : []) as T }
  protected readonly inline: boolean = false
  /** @internal */
  readonly api: Signal<datePicker.Api<PropTypes>> = injectZag(datePicker.machine, datePicker.connect, () => ({
    id: this.id(), inline: this.inline, locale: this.locale(), selectionMode: this.selectionMode(),
    value: this.dates(), min: this.min() ? parseDate(this.min()!) : undefined, max: this.max() ? parseDate(this.max()!) : undefined,
    disabled: this.isDisabled(), readOnly: this.readOnly(), ...(!this.inline && { open: this.open() }),
    onValueChange: ({ value }: { value: DateValue[] }) => {
      const dates = value.map(String)
      this.change((this.selectionMode() === "single" ? (dates[0] ?? "") : dates) as T)
    },
    onOpenChange: ({ open }: { open: boolean }) => this.open.set(open),
  })).api
  private readonly dates = computed(() => parse(this.value()))

  protected readonly fields = computed(() => {
    const name = this.name()
    if (!name) return []
    const dates = this.dates().map(String)
    if (this.selectionMode() === "range") return [{ name: `${name}[start]`, value: dates[0] ?? "" }, { name: `${name}[end]`, value: dates[1] ?? "" }]
    if (this.selectionMode() === "multiple") return dates.map((value) => ({ name: `${name}[]`, value }))
    return [{ name, value: dates[0] ?? "" }]
  })
  protected override model() { return this.value }
  protected override attrs() { return this.api().getRootProps() }
}

/** Days, or the months and years reached from the title button. */
@Component({
  selector: "[wabiCalendarView]", changeDetection, imports: [Icon, Spread],
  host: { class: "contents" },
  template: `
    <div [wabiSpread]="api().getViewControlProps({ view: view() })" [class]="r.view_control.base">
      <button [wabiSpread]="api().getPrevTriggerProps({ view: view() })" [class]="r.nav_button.base"><svg wabiIcon="chevronLeft" class="h-4 w-4"></svg></button>
      <button [wabiSpread]="viewTrigger()" [class]="r.view_trigger.base">{{ title() }}</button>
      <button [wabiSpread]="api().getNextTriggerProps({ view: view() })" [class]="r.nav_button.base"><svg wabiIcon="chevronRight" class="h-4 w-4"></svg></button>
    </div>
    @if (view() === "day") {
      <table [wabiSpread]="api().getTableProps({ view: 'day' })" class="w-full border-collapse">
        <thead [wabiSpread]="api().getTableHeadProps({ view: 'day' })">
          <tr>
            @for (day of api().weekDays; track day.long) { <th scope="col" [attr.aria-label]="day.long" [class]="r.week_day.base">{{ day.narrow }}</th> }
          </tr>
        </thead>
        <tbody>
          @for (week of api().weeks; track week[0]!.toString()) {
            <tr>
              @for (value of week; track value.toString()) {
                <td [wabiSpread]="api().getDayTableCellProps({ value })" [class]="r.day_cell.base">
                  <button type="button" [wabiSpread]="api().getDayTableCellTriggerProps({ value })" [class]="r.day.base">{{ value.day }}</button>
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    } @else {
      <table [wabiSpread]="api().getTableProps({ view: view() })" class="w-full border-collapse">
        <tbody>
          @for (row of cells(); track $index) {
            <tr>
              @for (cell of row; track cell.value) {
                <td [wabiSpread]="cell.outer" class="p-0 text-center">
                  <button type="button" [wabiSpread]="cell.inner" [class]="r.day.base + ' w-14'">{{ cell.label }}</button>
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    }
  `,
})
export class CalendarView {
  readonly wabiCalendarView = input.required<datePicker.Api<PropTypes>>()
  protected readonly r = r
  protected readonly api = this.wabiCalendarView
  protected readonly view = computed(() => this.api().view)
  protected readonly title = computed(() => {
    const api = this.api()
    if (api.view === "day") return api.visibleRangeText.start
    return api.view === "month" ? String(api.visibleRange.start.year) : `${api.getDecade().start} – ${api.getDecade().end}`
  })
  protected readonly viewTrigger = computed(() => {
    const props = this.api().getViewTriggerProps({ view: this.view() }) as Attrs
    return { ...props, "aria-label": `${this.title()}. ${props["aria-label"]}` }
  })
  protected readonly cells = computed(() => {
    const api = this.api()
    if (api.view === "month") {
      return api.getMonthsGrid({ columns: 4, format: "short" }).map((row) =>
        row.map((cell) => ({ ...cell, outer: api.getMonthTableCellProps(cell), inner: api.getMonthTableCellTriggerProps(cell) })))
    }
    return api.getYearsGrid({ columns: 4 }).map((row) =>
      row.map((cell) => ({ ...cell, outer: api.getYearTableCellProps(cell), inner: api.getYearTableCellTriggerProps(cell) })))
  })
}

const HIDDEN_FIELDS = `@for (field of fields(); track $index) { <input type="hidden" [name]="field.name" [value]="field.value" [disabled]="isDisabled()" /> }`

/** An always visible calendar. */
@Component({
  selector: "[wabiCalendar]", changeDetection, imports: [CalendarView],
  providers: [accessor(() => WabiCalendar)],
  template: `<div [wabiCalendarView]="api()"></div>${HIDDEN_FIELDS}`,
})
export class WabiCalendar<T extends string | string[] = string> extends DateControl<T> {
  protected override readonly inline = true
  protected override recipe() { return r.calendar }
}

@Directive({ selector: "[wabiDatePickerPopup]" })
export class DatePickerPopup extends Overlay {
  private readonly root = injectRoot(WabiDatePicker, "wabiDatePicker")
  protected override positioner = { recipe: r.positioner, attrs: () => this.root.api().getPositionerProps() }
  protected portal() { return this.root.portal() }
  protected isOpen() { return this.root.api().open }
  protected content() { return { ...this.root.api().getContentProps(), "aria-label": "Calendar" } }
  protected override recipe() { return r.content }
}

/** A field that opens a calendar. aria-label and placeholder go to the field. */
@Component({
  selector: "[wabiDatePicker]", changeDetection, imports: [CalendarView, DatePickerPopup, Icon, Spread],
  providers: [accessor(() => WabiDatePicker)],
  host: { "[attr.aria-label]": "null", "[attr.placeholder]": "null" },
  template: `
    <div [wabiSpread]="api().getControlProps()" [class]="r.control.base">
      <input type="text" [wabiSpread]="inputProps()" [class]="r.input.base" />
      <button [wabiSpread]="triggerProps()" [class]="r.trigger.base"><svg wabiIcon="calendar" class="h-[18px] w-[18px]"></svg></button>
    </div>
    ${HIDDEN_FIELDS}
    <div wabiDatePickerPopup><div [wabiCalendarView]="api()"></div></div>
  `,
})
export class WabiDatePicker<T extends string | string[] = string> extends DateControl<T> {
  /** Moves the calendar under <body>. Read once, when it first renders. */
  readonly portal = input(true, { transform: booleanAttribute })
  readonly placeholder = input<string>()
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  protected readonly r = r
  protected readonly inputProps = computed(() => {
    const naming = { placeholder: this.placeholder(), "aria-label": this.ariaLabel() ?? "Choose date" }
    if (this.selectionMode() === "single") return { ...this.api().getInputProps(), ...naming }
    // Zag parses one date per input; a range or list in one field is display only.
    return {
      readOnly: true, disabled: this.isDisabled(), onClick: () => this.api().setOpen(true),
      value: this.api().valueAsString.filter(Boolean).join(this.selectionMode() === "range" ? " – " : ", "), ...naming,
    }
  })
  protected readonly triggerProps = computed(() => ({ ...this.api().getTriggerProps(), "aria-label": "Open calendar" }))
  protected override recipe() { return r.root }
}
