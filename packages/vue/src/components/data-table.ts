import { computed, h, onBeforeUnmount, onMounted, ref, shallowReactive, watch, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { chevronDown, chevronUp, sortIcon } from "../lib/icons"
import { part } from "../lib/part"

const r = recipes.data_table

interface DataTableContext {
  /** Values of the mounted, enabled row checkboxes. */
  rows: Set<string>
  selected: ComputedRef<Set<string>>
  select: (values: string[]) => void
}
const context = createContext<DataTableContext>("DataTable")

/** Row selection for a <Table>. Use v-model:selected with the row values. */
export const DataTable = part("DataTable", "div", {
  props: { selected: Array as PropType<string[]>, defaultSelected: { type: Array as PropType<string[]>, default: () => [] } },
  emits: { "update:selected": (_values: string[]) => true },
  setup(props, { emit }) {
    const rows = shallowReactive(new Set<string>())
    const local = ref(props.defaultSelected)
    const announcement = ref("")
    context.provide({
      rows,
      selected: computed(() => new Set(props.selected ?? local.value)),
      select(values) {
        local.value = values
        const count = values.length
        announcement.value = count === 0 ? "No rows selected" : `${count} row${count === 1 ? "" : "s"} selected`
        emit("update:selected", values)
      },
    })
    return (slot) => ({ children: [slot(), h("span", { role: "status", class: "sr-only" }, announcement.value)] })
  },
})

export const DataTableCheckbox = part("DataTableCheckbox", "input", {
  recipe: r.checkbox,
  props: { value: String, selectAll: Boolean, rowLabel: String },
  setup(props) {
    const { rows, selected, select } = context.use()
    const el = ref<HTMLInputElement>()
    const checked = computed(() =>
      props.selectAll ? rows.size > 0 && [...rows].every((v) => selected.value.has(v)) : selected.value.has(props.value!),
    )
    if (!props.selectAll) {
      watch(() => props.value!, (value, old) => { if (old) rows.delete(old); rows.add(value) }, { immediate: true })
      onBeforeUnmount(() => rows.delete(props.value!))
      // TableRow styles data-state="selected"; the row belongs to the caller, so mark its element.
      onMounted(() =>
        watch(checked, (on) => {
          const row = el.value?.closest("tr")
          row?.toggleAttribute("data-state", on)
          if (on) row?.setAttribute("data-state", "selected")
          if (on) row?.setAttribute("aria-selected", "true")
          else row?.removeAttribute("aria-selected")
        }, { immediate: true, flush: "post" }),
      )
    }
    const toggle = (on: boolean) => {
      const next = new Set(selected.value)
      for (const value of props.selectAll ? rows : [props.value!]) on ? next.add(value) : next.delete(value)
      select([...next])
    }
    return () => ({
      attrs: {
        ref: el,
        type: "checkbox",
        value: props.value,
        checked: checked.value,
        indeterminate: props.selectAll && !checked.value && [...rows].some((v) => selected.value.has(v)),
        "aria-label": props.selectAll ? "Select all rows" : `Select row ${props.rowLabel ?? props.value}`,
        onChange: (event: Event) => toggle((event.target as HTMLInputElement).checked),
      },
    })
  },
})

const sortIcons = { asc: chevronUp, desc: chevronDown }
const sortText = { asc: ", sorted ascending", desc: ", sorted descending" }

/** A sort control: a link with `href`, otherwise a button that emits click. */
export const DataTableColumnHeader = part("DataTableColumnHeader", "a", {
  recipe: r.column_header,
  props: { href: String, sorted: String as PropType<"asc" | "desc"> },
  setup: (props) => (slot) => ({
    tag: props.href === undefined ? "button" : "a",
    attrs: props.href === undefined ? { type: "button" } : { href: props.href },
    children: [
      slot(),
      props.sorted ? sortIcons[props.sorted]("h-3.5 w-3.5") : sortIcon("h-3.5 w-3.5 opacity-50"),
      props.sorted && h("span", { class: "sr-only" }, sortText[props.sorted]),
    ],
  }),
})
