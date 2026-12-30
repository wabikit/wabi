import * as menu from "@zag-js/menu"
import type { PropTypes } from "@zag-js/vue"
import { computed, h, onBeforeUnmount, onMounted, ref, type ComputedRef } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { checkIcon, chevronRight, dotIcon } from "../lib/icons"
import { popup } from "../lib/overlay"
import { part } from "../lib/part"
import { openEmits, openProps, optionalBoolean, portalProp, useZag } from "../lib/zag"

interface MenuContext {
  api: ComputedRef<menu.Api<PropTypes>>
  service: menu.Service
  portal: ComputedRef<boolean>
  /** Runs when an item with that value is chosen, at any depth. */
  handlers: Map<string, () => void>
  onSelect: (value: string) => void
  parent?: MenuContext
}
interface RadioContext { value: ComputedRef<string | undefined>; select: (value: string) => void }

const itemProps = { value: { type: String, required: true as const }, disabled: Boolean }

/** DropdownMenu and ContextMenu only differ in their trigger and recipes. */
function createMenu(prefix: "DropdownMenu" | "ContextMenu", r: typeof recipes.dropdown_menu | typeof recipes.context_menu) {
  const context = createContext<MenuContext>(prefix)
  const radioContext = createContext<RadioContext>(`${prefix}RadioGroup`)

  const useHandler = (value: () => string, run: () => void) => {
    const { handlers } = context.use()
    onMounted(() => handlers.set(value(), run))
    onBeforeUnmount(() => handlers.delete(value()))
  }
  const indicator = (checked: boolean, icon: ReturnType<typeof checkIcon>) =>
    h("span", { hidden: !checked, class: r.item_indicator.base }, [icon])

  const Root = part(prefix, "div", {
    props: { ...openProps, ...portalProp },
    emits: { ...openEmits, select: (_value: string) => true },
    setup(props, { emit }) {
      const handlers = new Map<string, () => void>()
      const onSelect = (value: string) => {
        handlers.get(value)?.()
        emit("select", value)
      }
      const { api, service } = useZag(menu.machine, menu.connect, () => ({
        id: props.id, open: props.open, defaultOpen: props.defaultOpen,
        onSelect: ({ value }) => onSelect(value),
        onOpenChange: ({ open }) => emit("update:open", open),
      }))
      context.provide({ api, service, handlers, onSelect, portal: computed(() => props.portal) })
      return () => ({ class: "inline-block", attrs: { id: props.id } })
    },
  })

  const Trigger = part(`${prefix}Trigger`, "button", {
    defaults: { type: "button" },
    setup() {
      const { api } = context.use()
      return () => ({ attrs: prefix === "ContextMenu" ? api.value.getContextTriggerProps() : api.value.getTriggerProps() })
    },
  })

  const Item = part(`${prefix}Item`, "div", {
    recipe: r.item,
    props: itemProps,
    emits: { select: () => true },
    setup(props, { emit }) {
      const { api } = context.use()
      useHandler(() => props.value, () => emit("select"))
      return () => ({ attrs: api.value.getItemProps(props) })
    },
  })

  /** Use v-model:checked. */
  const CheckboxItem = part(`${prefix}CheckboxItem`, "div", {
    recipe: r.checkbox_item,
    props: { ...itemProps, checked: optionalBoolean, defaultChecked: Boolean },
    emits: { "update:checked": (_checked: boolean) => true },
    setup(props, { emit }) {
      const { api } = context.use()
      const local = ref(props.defaultChecked)
      const checked = computed(() => props.checked ?? local.value)
      useHandler(() => props.value, () => {
        const next = !checked.value
        local.value = next
        emit("update:checked", next)
      })
      return (slot) => ({
        attrs: api.value.getOptionItemProps({ type: "checkbox", value: props.value, disabled: props.disabled, checked: checked.value }),
        children: [indicator(checked.value, checkIcon()), slot()],
      })
    },
  })

  /** Use v-model with the value of the chosen RadioItem. */
  const RadioGroup = part(`${prefix}RadioGroup`, "div", {
    props: { modelValue: String, defaultValue: String },
    emits: { "update:modelValue": (_value: string) => true },
    defaults: { role: "group" },
    setup(props, { emit }) {
      const local = ref(props.defaultValue)
      radioContext.provide({
        value: computed(() => props.modelValue ?? local.value),
        select(value) {
          local.value = value
          emit("update:modelValue", value)
        },
      })
      return () => ({})
    },
  })
  const RadioItem = part(`${prefix}RadioItem`, "div", {
    recipe: r.radio_item,
    props: itemProps,
    setup(props) {
      const { api } = context.use()
      const group = radioContext.use()
      useHandler(() => props.value, () => group.select(props.value))
      return (slot) => {
        const checked = group.value.value === props.value
        return {
          attrs: api.value.getOptionItemProps({ type: "radio", value: props.value, disabled: props.disabled, checked }),
          children: [indicator(checked, dotIcon("h-4 w-4")), slot()],
        }
      }
    },
  })

  const Sub = part(`${prefix}Sub`, "div", {
    setup() {
      const parent = context.use()
      const { api, service } = useZag(menu.machine, menu.connect, () => ({ onSelect: ({ value }) => parent.onSelect(value) }))
      onMounted(() => {
        parent.api.value.setChild(service)
        api.value.setParent(parent.service)
      })
      context.provide({ ...parent, api, service, parent })
      return () => ({ class: "contents" })
    },
  })
  const SubTrigger = part(`${prefix}SubTrigger`, "div", {
    recipe: r.sub_trigger,
    setup() {
      const { api, parent } = context.use()
      if (!parent) throw new Error(`[wabi] ${prefix}SubTrigger must be used inside <${prefix}Sub>`)
      return (slot) => ({
        attrs: parent.api.value.getTriggerItemProps(api.value),
        children: [slot(), chevronRight("ml-auto h-4 w-4 shrink-0")],
      })
    },
  })

  return {
    Root, Trigger, Item, CheckboxItem, RadioGroup, RadioItem, Sub, SubTrigger,
    Content: popup(`${prefix}Content`, r.content, r.positioner, context.use),
    SubContent: popup(`${prefix}SubContent`, r.sub_content, r.positioner, context.use),
    Label: part(`${prefix}Label`, "div", { recipe: r.label, defaults: { role: "none" } }),
    Separator: part(`${prefix}Separator`, "div", { recipe: r.separator, defaults: { role: "separator" } }),
    Shortcut: part(`${prefix}Shortcut`, "span", { recipe: r.shortcut }),
  }
}

export const {
  Root: DropdownMenu, Trigger: DropdownMenuTrigger, Content: DropdownMenuContent, Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem, RadioGroup: DropdownMenuRadioGroup, RadioItem: DropdownMenuRadioItem,
  Sub: DropdownMenuSub, SubTrigger: DropdownMenuSubTrigger, SubContent: DropdownMenuSubContent,
  Label: DropdownMenuLabel, Separator: DropdownMenuSeparator, Shortcut: DropdownMenuShortcut,
} = createMenu("DropdownMenu", recipes.dropdown_menu)

/** Opens on right click or long press on the trigger. */
export const {
  Root: ContextMenu, Trigger: ContextMenuTrigger, Content: ContextMenuContent, Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem, RadioGroup: ContextMenuRadioGroup, RadioItem: ContextMenuRadioItem,
  Sub: ContextMenuSub, SubTrigger: ContextMenuSubTrigger, SubContent: ContextMenuSubContent,
  Label: ContextMenuLabel, Separator: ContextMenuSeparator, Shortcut: ContextMenuShortcut,
} = createMenu("ContextMenu", recipes.context_menu)
