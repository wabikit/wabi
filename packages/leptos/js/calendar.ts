import { parseDate, type DateValue } from "@internationalized/date"
import { createSpread } from "../../angular/src/lib/spread"
import type { Attrs } from "./shared"

/** ISO dates; empty and malformed ones are skipped. */
export const parseDates = (values: (string | undefined)[]): DateValue[] =>
  values.flatMap((value) => {
    try {
      return value ? [parseDate(value)] : []
    } catch {
      return []
    }
  })

const spreads = new WeakMap<Element, (attrs: Attrs) => void>()

/** The child at `index`, created unless there is one with that tag, with these attributes. */
function put(parent: Element, index: number, tag: string, attrs: Attrs = {}, text?: string) {
  let el = parent.children[index] as HTMLElement | undefined
  if (el?.localName !== tag) {
    const created = document.createElement(tag)
    el ? el.replaceWith(created) : parent.append(created)
    spreads.set((el = created), createSpread(created))
  }
  spreads.get(el)!(attrs)
  if (text !== undefined && el.textContent !== text) el.textContent = text
  return el
}
const trim = (parent: Element, length: number) => { while (parent.children.length > length) parent.lastElementChild!.remove() }

const arrow = (path: string) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="${path}"/></svg>`
const ARROWS = { prev: arrow("m15 18-6-6 6-6"), next: arrow("m9 18 6-6-6-6") }

/**
 * Days, or the months and years reached from the title button. Zag works out the
 * weeks and their names in each language, so this one view is drawn here, not in Rust.
 */
export function drawCalendar(host: HTMLElement, api: any, classes: Attrs): undefined {
  const { view } = api
  const title =
    view === "day" ? api.visibleRangeText.start : view === "month" ? String(api.visibleRange.start.year) : `${api.getDecade().start} – ${api.getDecade().end}`

  const control = put(host, 0, "div", { ...api.getViewControlProps({ view }), class: classes.viewControl })
  const prev = put(control, 0, "button", { ...api.getPrevTriggerProps({ view }), class: classes.navButton })
  const viewTrigger = api.getViewTriggerProps({ view })
  put(control, 1, "button", { ...viewTrigger, "aria-label": `${title}. ${viewTrigger["aria-label"]}`, class: classes.viewTrigger }, title)
  const next = put(control, 2, "button", { ...api.getNextTriggerProps({ view }), class: classes.navButton })
  if (!prev.firstChild) prev.innerHTML = ARROWS.prev
  if (!next.firstChild) next.innerHTML = ARROWS.next

  // The cells of another view must not inherit what was going on in this one.
  if (host.dataset.view !== view) host.children[1]?.remove()
  host.dataset.view = view
  const table = put(host, 1, "table", { ...api.getTableProps({ view }), class: "w-full border-collapse" })
  if (view === "day") {
    const head = put(put(table, 0, "thead", api.getTableHeadProps({ view })), 0, "tr")
    api.weekDays.forEach((day: any, i: number) => put(head, i, "th", { scope: "col", "aria-label": day.long, class: classes.weekDay }, day.narrow))
  }
  const body = put(table, view === "day" ? 1 : 0, "tbody")
  const rows: { outer: Attrs; inner: Attrs; label: string }[][] =
    view === "day"
      ? api.weeks.map((week: DateValue[]) => week.map((value) => ({
          outer: { ...api.getDayTableCellProps({ value }), class: classes.dayCell },
          inner: { ...api.getDayTableCellTriggerProps({ value }), class: classes.day }, label: String(value.day),
        })))
      : (view === "month" ? api.getMonthsGrid({ columns: 4, format: "short" }) : api.getYearsGrid({ columns: 4 })).map((row: any[]) => row.map((cell) => ({
          outer: { ...(view === "month" ? api.getMonthTableCellProps(cell) : api.getYearTableCellProps(cell)), class: "p-0 text-center" },
          inner: { ...(view === "month" ? api.getMonthTableCellTriggerProps(cell) : api.getYearTableCellTriggerProps(cell)), class: `${classes.day} w-14` },
          label: String(cell.label),
        })))
  rows.forEach((cells, r) => {
    const row = put(body, r, "tr")
    cells.forEach(({ outer, inner, label }, c) => put(put(row, c, "td", outer), 0, "button", { type: "button", ...inner }, label))
    trim(row, cells.length)
  })
  trim(body, rows.length)
}
