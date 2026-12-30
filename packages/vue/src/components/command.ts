import * as combobox from "@zag-js/combobox"
import type { PropTypes } from "@zag-js/vue"
import { computed, h, onBeforeUnmount, onMounted, ref, shallowRef, watch, type ComputedRef } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { mergeAttrs, part } from "../lib/part"
import { useZag } from "../lib/zag"
import { dialogContext, dialogPart, dialogRoot, useDialogContent } from "./dialog"

const r = recipes.command

interface CommandEntry { value: string; label: string; disabled: boolean; el: HTMLElement; run: () => void }
interface CommandContext {
  api: ComputedRef<combobox.Api<PropTypes, CommandEntry>>
  register: (entry: CommandEntry) => void
  unregister: (value: string) => void
  isEmpty: ComputedRef<boolean>
}
const context = createContext<CommandContext>("CommandDialog")

/** A command palette: a dialog with a filtered list. Use v-model:open. */
export const Command = dialogRoot("Command")
export const CommandTrigger = dialogPart("CommandTrigger", "button", (api) => api.getTriggerProps(), r.trigger)

export const CommandDialog = part("CommandDialog", "div", {
  recipe: r.dialog,
  props: { label: { type: String, default: "Command palette" } },
  emits: { select: (_value: string) => true },
  setup(props, { emit }) {
    const { api: dialog } = dialogContext.use()
    const content = useDialogContent(r.backdrop, r.positioner)
    const entries = shallowRef<CommandEntry[]>([])
    const query = ref("")
    const matching = computed(() => {
      const wanted = query.value.trim().toLowerCase()
      return entries.value.filter((entry) => entry.label.toLowerCase().includes(wanted))
    })
    const collection = computed(() =>
      combobox.collection({ items: matching.value, itemToValue: (e) => e.value, itemToString: (e) => e.label, isItemDisabled: (e) => e.disabled }))

    const { api } = useZag(combobox.machine, combobox.connect, () => ({
      collection: collection.value,
      // The list is always visible inside the dialog, which owns closing.
      open: dialog.value.open, disableLayer: true, closeOnSelect: false,
      value: [], inputValue: query.value, selectionBehavior: "preserve" as const, inputBehavior: "autohighlight" as const,
      onInputValueChange: ({ inputValue, reason }) => { if (reason === "input-change") query.value = inputValue },
      onSelect: ({ itemValue }) => {
        dialog.value.setOpen(false)
        entries.value.find((entry) => entry.value === itemValue)?.run()
        emit("select", itemValue)
      },
    }))
    watch(() => dialog.value.open, (open) => { if (open) query.value = "" })

    context.provide({
      api: api as CommandContext["api"],
      isEmpty: computed(() => matching.value.length === 0),
      // Arrow keys follow this order, so keep it equal to the order on the page.
      register(entry) {
        const next = [...entries.value.filter((e) => e.value !== entry.value), entry]
        entries.value = next.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      },
      unregister: (value) => { entries.value = entries.value.filter((entry) => entry.value !== value) },
    })
    return (slot) => ({
      attrs: { ...content.attrs("dialog"), "aria-label": props.label },
      wrap: content.wrap,
      children: [h("div", api.value.getRootProps() as object, [
        h("label", mergeAttrs(api.value.getLabelProps(), { class: "sr-only" }), props.label),
        slot() as any,
      ])],
    })
  },
})
export const CommandInput = part("CommandInput", "input", {
  recipe: r.input,
  defaults: { placeholder: "Type a command or search..." },
  setup() {
    const { api } = context.use()
    const { api: dialog } = dialogContext.use()
    // The combobox keeps Escape for itself; here it closes the dialog.
    const onKeydown = (event: KeyboardEvent) => { if (event.key === "Escape") dialog.value.setOpen(false) }
    return () => ({ attrs: mergeAttrs({ onKeydown }, api.value.getInputProps()) })
  },
})
export const CommandList = part("CommandList", "ul", {
  recipe: r.list,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: { ...api.value.getContentProps(), hidden: false } })
  },
})
/** Hidden while none of its items match. */
export const CommandGroup = part("CommandGroup", "li", {
  recipe: r.group,
  props: { heading: String },
  defaults: { role: "group" },
  setup: (props) => (slot) => ({
    class: "[&:not(:has([role=option]:not([hidden])))]:hidden",
    attrs: { "aria-label": props.heading },
    children: [
      props.heading && h("div", { "aria-hidden": "true", class: r.heading.base }, props.heading),
      h("ul", { role: "presentation" }, slot() as any),
    ],
  }),
})
export const CommandItem = part("CommandItem", "li", {
  recipe: r.item,
  props: { value: { type: String, required: true as const }, /** Text to search; defaults to the content. */ label: String, shortcut: String, disabled: Boolean },
  emits: { select: () => true },
  setup(props, { emit }) {
    const { api, register, unregister } = context.use()
    const el = ref<HTMLElement>()
    const text = ref<HTMLElement>()
    onMounted(() =>
      watch(() => [props.value, props.label, props.disabled] as const, ([value, label, disabled], old) => {
        if (old && old[0] !== value) unregister(old[0])
        register({ value, disabled, label: label ?? text.value!.textContent!.trim(), el: el.value!, run: () => emit("select") })
      }, { immediate: true, flush: "post" }))
    onBeforeUnmount(() => unregister(props.value))
    return (slot) => {
      const item = api.value.collection.find(props.value)
      return {
        attrs: item ? { ...api.value.getItemProps({ item }), ref: el } : { ref: el, role: "option", "aria-selected": false, hidden: true, style: { display: "none" } },
        children: [
          h("span", { ref: text, class: "flex items-center gap-2" }, (slot() ?? props.label) as any),
          props.shortcut && h("span", { class: r.shortcut.base }, props.shortcut),
        ],
      }
    }
  },
})
/** Shown when nothing matches. Place it outside CommandList. */
export const CommandEmpty = part("CommandEmpty", "div", {
  recipe: r.empty,
  defaults: { role: "status" },
  setup() {
    const { isEmpty } = context.use()
    return (slot) => ({ class: !isEmpty.value && "sr-only", children: isEmpty.value ? slot() : null })
  },
})
