import { parseDate, type DateValue } from "@internationalized/date"
import * as datePicker from "@zag-js/date-picker"
import type { PropTypes } from "@zag-js/vue"
import { h, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { calendarIcon, chevronLeft, chevronRight } from "../lib/icons"
import { usePortal, visibility } from "../lib/overlay"
import { mergeAttrs, part } from "../lib/part"
import { portalProp, useTypedText, useZag } from "../lib/zag"

const r = recipes.date_picker

type Dates = string | string[]
const datesType = [String, Array] as PropType<Dates>
const props = {
  id: String, name: String,
  /** ISO dates ("2026-01-31"): a string for "single", otherwise an array. */
  modelValue: datesType, defaultValue: datesType,
  selectionMode: { type: String as PropType<"single" | "multiple" | "range">, default: "single" },
  min: String, max: String, locale: { type: String, default: "en-US" },
  disabled: Boolean, readOnly: Boolean,
}
const emits = { "update:modelValue": (_value: any) => true, "update:open": (_open: boolean) => true }

const parse = (value?: Dates) =>
  value === undefined ? undefined : (Array.isArray(value) ? value : [value]).filter(Boolean).map((date) => parseDate(date))

type Api = ComputedRef<datePicker.Api<PropTypes>>

function useDatePicker(own: any, emit: (event: any, ...args: any[]) => void, inline: boolean) {
  return useZag(datePicker.machine, datePicker.connect, () => ({
    id: own.id, inline, locale: own.locale, selectionMode: own.selectionMode,
    value: parse(own.modelValue), defaultValue: parse(own.defaultValue),
    min: own.min ? parseDate(own.min) : undefined, max: own.max ? parseDate(own.max) : undefined,
    disabled: own.disabled, readOnly: own.readOnly,
    onValueChange: ({ value }: { value: DateValue[] }) => {
      const dates = value.map(String)
      emit("update:modelValue", own.selectionMode === "single" ? (dates[0] ?? "") : dates)
    },
    onOpenChange: ({ open }: { open: boolean }) => emit("update:open", open),
  })).api
}

function renderHiddenInputs(own: any, api: Api) {
  if (!own.name) return []
  const dates = api.value.value.map(String)
  const input = (name: string, value = "") => h("input", { type: "hidden", name, value, disabled: own.disabled })
  if (own.selectionMode === "range") return [input(`${own.name}[start]`, dates[0]), input(`${own.name}[end]`, dates[1])]
  if (own.selectionMode === "multiple") return dates.map((date) => input(`${own.name}[]`, date))
  return [input(own.name, dates[0])]
}

/** Days, or the months and years reached from the title button. */
function renderCalendar(api: Api) {
  const { view } = api.value
  const title = view === "day"
    ? api.value.visibleRangeText.start
    : view === "month" ? String(api.value.visibleRange.start.year) : `${api.value.getDecade().start} – ${api.value.getDecade().end}`
  const viewTrigger = api.value.getViewTriggerProps({ view }) as Record<string, unknown>
  const header = h("div", mergeAttrs(api.value.getViewControlProps({ view }), { class: r.view_control.base }), [
    h("button", mergeAttrs(api.value.getPrevTriggerProps({ view }), { class: r.nav_button.base }), [chevronLeft()]),
    h("button", mergeAttrs(viewTrigger, { "aria-label": `${title}. ${viewTrigger["aria-label"]}`, class: r.view_trigger.base }), title),
    h("button", mergeAttrs(api.value.getNextTriggerProps({ view }), { class: r.nav_button.base }), [chevronRight()]),
  ])
  const table = mergeAttrs(api.value.getTableProps({ view }), { key: view, class: "w-full border-collapse" })
  if (view === "day") {
    return [header, h("table", table, [
      h("thead", api.value.getTableHeadProps({ view }) as object, [
        h("tr", api.value.weekDays.map((day) => h("th", { key: day.long, scope: "col", "aria-label": day.long, class: r.week_day.base }, day.narrow))),
      ]),
      h("tbody", api.value.weeks.map((week) =>
        h("tr", { key: String(week[0]) }, week.map((value) =>
          h("td", mergeAttrs(api.value.getDayTableCellProps({ value }), { key: String(value), class: r.day_cell.base }), [
            h("button", mergeAttrs({ type: "button" }, dayTrigger(api, value), { class: r.day.base }), String(value.day)),
          ]))))),
    ])]
  }
  const rows = view === "month" ? api.value.getMonthsGrid({ columns: 4, format: "short" }) : api.value.getYearsGrid({ columns: 4 })
  return [header, h("table", table, [
    h("tbody", rows.map((row, i) =>
      h("tr", { key: i }, row.map((cell) => {
        const [outer, inner] = view === "month"
          ? [api.value.getMonthTableCellProps(cell), api.value.getMonthTableCellTriggerProps(cell)]
          : [api.value.getYearTableCellProps(cell), api.value.getYearTableCellTriggerProps(cell)]
        return h("td", mergeAttrs(outer, { key: cell.value, class: "p-0 text-center" }), [
          h("button", mergeAttrs({ type: "button" }, inner, { class: [r.day.base, "w-14"] }), cell.label),
        ])
      })))),
  ])]
}
const dayTrigger = (api: Api, value: DateValue) => api.value.getDayTableCellTriggerProps({ value })

/** An always visible calendar. Use v-model. */
export const Calendar = part("Calendar", "div", {
  recipe: r.calendar,
  props, emits,
  setup(own, { emit }) {
    const api = useDatePicker(own, emit, true)
    return () => ({ attrs: api.value.getRootProps(), children: [...renderCalendar(api), ...renderHiddenInputs(own, api)] })
  },
})

/** A field that opens a calendar. Use v-model. */
export const DatePicker = part("DatePicker", "div", {
  recipe: r.root,
  props: { ...props, ...portalProp, placeholder: String },
  emits,
  setup(own, { attrs, emit }) {
    const api = useDatePicker(own, emit, false)
    const teleport = usePortal(() => own.portal)
    const typedText = useTypedText()
    return () => {
      // Zag parses one date per input; a range or list in one field is display only.
      const input = own.selectionMode === "single"
        ? typedText(api.value.getInputProps())
        : { readonly: true, disabled: own.disabled, value: api.value.valueAsString.filter(Boolean).join(own.selectionMode === "range" ? " – " : ", "), onClick: () => api.value.setOpen(true) }
      return {
        forwarded: ["aria-label"],
        attrs: api.value.getRootProps(),
        children: [
          h("div", mergeAttrs(api.value.getControlProps(), { class: r.control.base }), [
            h("input", mergeAttrs({ type: "text" }, input, { placeholder: own.placeholder, "aria-label": attrs["aria-label"] ?? "Choose date", class: r.input.base })),
            h("button", mergeAttrs(api.value.getTriggerProps(), { "aria-label": "Open calendar", class: r.trigger.base }), [calendarIcon("h-[18px] w-[18px]")]),
          ]),
          ...renderHiddenInputs(own, api),
          teleport(
            h("div", mergeAttrs(api.value.getPositionerProps(), { class: r.positioner.base }), [
              h("div", mergeAttrs(api.value.getContentProps(), visibility(api.value.open), { "aria-label": "Calendar", class: r.content.base }), renderCalendar(api)),
            ]),
          ),
        ],
      }
    }
  },
})
