import * as checkbox from "@zag-js/checkbox"
import * as dialog from "@zag-js/dialog"
import * as menu from "@zag-js/menu"
import * as select from "@zag-js/select"
import * as zagSwitch from "@zag-js/switch"
import type { Machine } from "./bridge"

export type Attrs = Record<string, any>
type Emit = (name: string, value: unknown) => void

export interface Kind {
  machine: any
  connect: (service: any, normalize: any) => any
  /** Machine props for the props of the Rust component. */
  props: (props: Attrs, emit: Emit) => Attrs
  /** Brings the machine to a value that Rust changed. */
  sync?: (api: any, props: Attrs, service: any) => void
  parts: Record<string, (api: any, props: Attrs, self: Machine, el: HTMLElement) => Attrs | undefined>
}

/**
 * Visibility of overlays lives on data-state, not `hidden`: display:none would
 * cut the fade-out short. `inert` keeps closed content out of the tab order.
 */
const visibility = (open: boolean) => ({ hidden: false, inert: !open, "data-state": open ? "open" : "closed" })

// A closed positioner keeps its size and would swallow clicks meant for what it covers.
const positioner = (api: any) => {
  const props = api.getPositionerProps()
  return { ...props, hidden: false, style: api.open ? props.style : { ...props.style, pointerEvents: "none" } }
}

const opens = {
  sync: (api: any, { open }: Attrs) => { if (api.open !== open) api.setOpen(open) },
}

/**
 * Unlike `api.setChecked`, it does not click the input: a change from code fires
 * no events, and that click would end the indeterminate state.
 */
const setChecked = (service: any, checked: boolean | "indeterminate") => service.send({ type: "CHECKED.SET", checked, isTrusted: true })

/** Without a visible label, the label Zag points at does not exist. */
const naming = (p: Attrs) => ({ "aria-label": p.ariaLabel, ...((p.ariaLabel || !p.hasLabel) && { "aria-labelledby": null }) })

export const kinds: Record<string, Kind> = {
  dialog: {
    machine: dialog.machine,
    connect: dialog.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open, modal: p.modal,
      ...(p.alert && { role: "alertdialog", closeOnInteractOutside: false }),
      onOpenChange: ({ open }: dialog.OpenChangeDetails) => emit("open", open),
    }),
    ...opens,
    parts: {
      trigger: (api) => api.getTriggerProps(),
      backdrop: (api) => ({ ...api.getBackdropProps(), hidden: false }),
      positioner,
      content: (api, p) => ({ ...api.getContentProps(), role: p.role, ...visibility(api.open) }),
      title: (api) => api.getTitleProps(),
      description: (api) => api.getDescriptionProps(),
      close: (api) => api.getCloseTriggerProps(),
    },
  },

  menu: {
    machine: menu.machine,
    connect: menu.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open,
      onSelect: ({ value }: menu.SelectionDetails) => emit("select", value),
      onOpenChange: ({ open }: menu.OpenChangeDetails) => emit("open", open),
    }),
    // A submenu has no `open` of its own on the Rust side.
    sync: (api, p) => { if (p.open !== undefined) opens.sync(api, p) },
    parts: {
      trigger: (api) => api.getTriggerProps(),
      contextTrigger: (api) => api.getContextTriggerProps(),
      subTrigger: (api, _, self) => self.parent!.api.getTriggerItemProps(api),
      positioner,
      content: (api) => ({ ...api.getContentProps(), ...visibility(api.open) }),
      item: (api, p) => api.getItemProps(p),
      option: (api, p) => api.getOptionItemProps(p),
    },
  },

  select: {
    machine: select.machine,
    connect: select.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), collection: select.collection({ items: p.items }), name: p.name, disabled: p.disabled,
      defaultValue: p.value ? [p.value] : [],
      onValueChange: ({ value }: select.ValueChangeDetails) => emit("value", value[0] ?? ""),
    }),
    sync: (api, { value }) => { if ((api.value[0] ?? "") !== value) api.setValue(value ? [value] : []) },
    parts: {
      root: (api) => api.getRootProps(),
      hiddenSelect: (api) => api.getHiddenSelectProps(),
      trigger: (api) => ({ ...api.getTriggerProps(), "aria-labelledby": null }),
      indicator: (api) => api.getIndicatorProps(),
      valueText: (api) => api.getValueTextProps(),
      positioner,
      // The visible text of the trigger is a value, so its aria-label names the list too.
      content: (api, _, self, el) => ({
        ...api.getContentProps(), "aria-labelledby": null,
        "aria-label": el.getAttribute("aria-label") ?? self.find("trigger")?.getAttribute("aria-label"),
        ...visibility(api.open),
      }),
      item: (api, p) => withItem(api, p, (item) => api.getItemProps({ item })),
      itemText: (api, p) => withItem(api, p, (item) => api.getItemTextProps({ item })),
      itemIndicator: (api, p) => withItem(api, p, (item) => api.getItemIndicatorProps({ item })),
    },
  },

  checkbox: {
    machine: checkbox.machine,
    connect: checkbox.connect,
    props: (p, emit) => ({
      ids: p.id ? { hiddenInput: p.id } : undefined,
      name: p.name, value: p.value, disabled: p.disabled, required: p.required,
      defaultChecked: p.indeterminate ? "indeterminate" : p.checked,
      onCheckedChange: ({ checked }: checkbox.CheckedChangeDetails) => emit("checked", checked),
    }),
    sync: (api, p, service) => {
      if (api.indeterminate !== p.indeterminate || (!p.indeterminate && api.checked !== p.checked)) {
        setChecked(service, p.indeterminate ? "indeterminate" : p.checked)
      }
    },
    parts: {
      root: (api) => api.getRootProps(),
      hiddenInput: (api, p) => ({ ...api.getHiddenInputProps(), checked: api.checked, indeterminate: api.indeterminate, ...naming(p) }),
      control: (api) => api.getControlProps(),
      indicator: (api) => api.getIndicatorProps(),
      label: (api) => api.getLabelProps(),
    },
  },

  switch: {
    machine: zagSwitch.machine,
    connect: zagSwitch.connect,
    props: (p, emit) => ({
      ids: p.id ? { hiddenInput: p.id } : undefined,
      name: p.name, disabled: p.disabled, required: p.required, defaultChecked: p.checked,
      onCheckedChange: ({ checked }: zagSwitch.CheckedChangeDetails) => emit("checked", checked),
    }),
    sync: (api, { checked }, service) => { if (api.checked !== checked) setChecked(service, checked) },
    parts: {
      root: (api) => api.getRootProps(),
      hiddenInput: (api, p) => ({ ...api.getHiddenInputProps(), checked: api.checked, role: "switch", ...naming(p) }),
      control: (api) => api.getControlProps(),
      thumb: (api) => api.getThumbProps(),
      label: (api) => api.getLabelProps(),
    },
  },
}

/** An item can outlive its entry in the collection for a moment, while a list changes. */
function withItem(api: any, { value }: Attrs, get: (item: any) => Attrs) {
  const item = api.collection.find(value)
  return item ? get(item) : undefined
}
