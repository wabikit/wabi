import * as accordion from "@zag-js/accordion"
import * as carousel from "@zag-js/carousel"
import * as checkbox from "@zag-js/checkbox"
import * as collapsible from "@zag-js/collapsible"
import * as colorPicker from "@zag-js/color-picker"
import * as combobox from "@zag-js/combobox"
import * as datePicker from "@zag-js/date-picker"
import * as dialog from "@zag-js/dialog"
import * as fileUpload from "@zag-js/file-upload"
import * as hoverCard from "@zag-js/hover-card"
import * as menu from "@zag-js/menu"
import * as navigationMenu from "@zag-js/navigation-menu"
import * as numberInput from "@zag-js/number-input"
import * as pinInput from "@zag-js/pin-input"
import * as popover from "@zag-js/popover"
import * as radioGroup from "@zag-js/radio-group"
import * as ratingGroup from "@zag-js/rating-group"
import * as select from "@zag-js/select"
import * as slider from "@zag-js/slider"
import * as splitter from "@zag-js/splitter"
import * as zagSwitch from "@zag-js/switch"
import * as tabs from "@zag-js/tabs"
import * as tagsInput from "@zag-js/tags-input"
import * as toggle from "@zag-js/toggle"
import * as toggleGroup from "@zag-js/toggle-group"
import * as tooltip from "@zag-js/tooltip"
import * as treeView from "@zag-js/tree-view"
import type { Machine } from "./bridge"
import { drawCalendar, parseDates } from "./calendar"
import { naming, positioner, same, syncOpen, visibility, whenVisible, type Attrs, type Kind } from "./shared"
import { sidebar } from "./sidebar"
import { toaster } from "./toaster"

export type { Attrs, Kind }

/**
 * Unlike `api.setChecked`, it does not click the input: a change from code fires
 * no events, and that click would end the indeterminate state.
 */
const setChecked = (service: any, checked: boolean | "indeterminate") => service.send({ type: "CHECKED.SET", checked, isTrusted: true })

const numberFormat = (p: Attrs): Intl.NumberFormatOptions => ({
  style: p.format,
  ...(p.format === "currency" && { currency: p.currency }),
  ...(p.precision !== undefined && { minimumFractionDigits: p.precision, maximumFractionDigits: p.precision }),
})
/** Zag reads numbers as people of that locale write them: "1.5" means fifteen in German. */
const numberText = (p: Attrs) => new Intl.NumberFormat(p.locale ?? "en-US", { ...numberFormat(p), maximumFractionDigits: 20 }).format(p.value)

/** An item can outlive its entry in the collection for a moment, while a list changes. */
function withItem(api: any, { value }: Attrs, get: (item: any) => Attrs) {
  const item = api.collection.find(value)
  return item ? get(item) : undefined
}

const floating = (api: any) => ({ ...api.getContentProps(), ...visibility(api.open) })
/** The sidebar's tooltips only work while it is collapsed. */
const collapsedOnly = ({ parent }: Machine) => !!parent && !(parent.api.collapsed && parent.api.desktop)

const parseColor = (value: string) => {
  try {
    return colorPicker.parse(value)
  } catch {
    return colorPicker.parse("#000000")
  }
}
const colorText = (self: Machine): string => self.state.color.toString(self.props.format)

interface Command { value: string; label: string; disabled: boolean }
/** The items of a command palette, read from the page. */
const commands = (self: Machine): Command[] =>
  self.all("item").map(({ el, props }) => ({
    value: props.value, disabled: props.disabled, label: props.label ?? el.querySelector("[data-label]")?.textContent?.trim() ?? "",
  }))
const matching = (label: string, query = "") => label.toLowerCase().includes(query.trim().toLowerCase())

/** Tree parts come with the path of their node. */
const node = (method: string, extra?: (api: any, at: any, self: Machine) => Attrs) => (api: any, { indexPath }: Attrs, self: Machine) => {
  const at = { indexPath, node: api.collection.at(indexPath) }
  return at.node ? { ...api[method](at), ...extra?.(api, at, self) } : undefined
}
const ariaChecked = (api: any, at: any, self: Machine) => {
  if (!self.props.checkboxes) return {}
  const { checked } = api.getNodeState(at)
  return { "aria-checked": checked === "indeterminate" ? "mixed" : checked }
}

export const kinds: Record<string, Kind> = {
  sidebar,
  toaster,

  dialog: {
    machine: dialog.machine,
    connect: dialog.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open, modal: p.modal,
      ...(p.alert && { role: "alertdialog", closeOnInteractOutside: false }),
      onOpenChange: ({ open }: dialog.OpenChangeDetails) => emit("open", open),
    }),
    sync: syncOpen,
    parts: {
      trigger: "getTriggerProps",
      backdrop: (api) => ({ ...api.getBackdropProps(), hidden: false }),
      positioner,
      content: (api, p) => ({ ...api.getContentProps(), role: p.role, ...visibility(api.open) }),
      title: "getTitleProps",
      description: "getDescriptionProps",
      close: "getCloseTriggerProps",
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
    start: (self) => {
      if (!self.parent) return
      self.parent.api.setChild(self.service)
      self.api.setParent(self.parent.service)
    },
    // A submenu has no `open` of its own on the Rust side.
    sync: (api, p) => { if (p.open !== undefined) syncOpen(api, p) },
    parts: {
      trigger: "getTriggerProps",
      contextTrigger: "getContextTriggerProps",
      subTrigger: (api, _, self) => self.parent!.api.getTriggerItemProps(api),
      positioner,
      content: (api) => ({ ...api.getContentProps(), ...visibility(api.open) }),
      item: "getItemProps",
      option: "getOptionItemProps",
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
      root: "getRootProps",
      hiddenSelect: "getHiddenSelectProps",
      trigger: (api) => ({ ...api.getTriggerProps(), "aria-labelledby": null }),
      indicator: "getIndicatorProps",
      valueText: "getValueTextProps",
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
    sync: (api, p, self) => {
      if (api.indeterminate !== p.indeterminate || (!p.indeterminate && api.checked !== p.checked)) {
        setChecked(self.service, p.indeterminate ? "indeterminate" : p.checked)
      }
    },
    parts: {
      root: "getRootProps",
      hiddenInput: (api, p) => ({ ...api.getHiddenInputProps(), checked: api.checked, indeterminate: api.indeterminate, ...naming(p) }),
      control: "getControlProps",
      indicator: "getIndicatorProps",
      label: "getLabelProps",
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
    sync: (api, { checked }, self) => { if (api.checked !== checked) setChecked(self.service, checked) },
    parts: {
      root: "getRootProps",
      hiddenInput: (api, p) => ({ ...api.getHiddenInputProps(), checked: api.checked, role: "switch", ...naming(p) }),
      control: "getControlProps",
      thumb: "getThumbProps",
      label: "getLabelProps",
    },
  },

  accordion: {
    machine: accordion.machine,
    connect: accordion.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultValue: p.value, multiple: p.multiple, collapsible: p.collapsible, disabled: p.disabled,
      onValueChange: ({ value }: accordion.ValueChangeDetails) => emit("value", value),
    }),
    sync: (api, { value }) => { if (!same(api.value, value)) api.setValue(value) },
    parts: {
      root: "getRootProps",
      item: "getItemProps",
      trigger: "getItemTriggerProps",
      content: (api, p) => ({ ...api.getItemContentProps(p), ...visibility(api.value.includes(p.value)) }),
    },
  },

  collapsible: {
    machine: collapsible.machine,
    connect: collapsible.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open, disabled: p.disabled,
      onOpenChange: ({ open }: collapsible.OpenChangeDetails) => emit("open", open),
    }),
    sync: syncOpen,
    parts: { root: "getRootProps", trigger: "getTriggerProps", content: floating },
  },

  tabs: {
    machine: tabs.machine,
    connect: tabs.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultValue: p.value || null, activationMode: p.activationMode,
      onValueChange: ({ value }: tabs.ValueChangeDetails) => emit("value", value),
    }),
    sync: (api, { value }) => { if ((api.value ?? "") !== value) value ? api.setValue(value) : api.clearValue() },
    parts: { root: "getRootProps", list: "getListProps", trigger: "getTriggerProps", content: "getContentProps" },
  },

  carousel: {
    machine: carousel.machine,
    connect: carousel.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), slideCount: p.slideCount, slidesPerPage: p.slidesPerPage, slidesPerMove: p.slidesPerMove, loop: p.loop,
      orientation: p.orientation, autoplay: p.autoplay, defaultPage: p.page,
      onPageChange: ({ page }: carousel.PageChangeDetails) => emit("page", page),
    }),
    sync: (api, { page }) => { if (api.page !== page) api.scrollTo(page) },
    // Snap points measured while hidden are all zero.
    start: (self) => whenVisible(self, () => self.api.refresh()),
    parts: {
      root: "getRootProps", itemGroup: "getItemGroupProps", item: "getItemProps", control: "getControlProps",
      prev: "getPrevTriggerProps", next: "getNextTriggerProps", indicatorGroup: "getIndicatorGroupProps", indicator: "getIndicatorProps",
    },
  },

  splitter: {
    machine: splitter.machine,
    connect: splitter.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), panels: p.panels, orientation: p.orientation, defaultSize: p.size.length ? p.size : undefined,
      onResize: ({ size }: splitter.ResizeDetails) => emit("size", size),
    }),
    sync: (api, { size }, self) => { if (size.length && !same(self.service.context.get("size"), size)) api.setSizes(size) },
    // Zag cannot size panels while hidden.
    start: (self) => whenVisible(self, () => { if (!self.state.sized) self.service.send({ type: "ROOT.RESIZE" }), (self.state.sized = self.service.context.get("size").length > 0) }),
    parts: {
      root: "getRootProps",
      panel: "getPanelProps",
      resizeTrigger: (api, p) => ({ ...api.getResizeTriggerProps({ id: p.id }), "aria-label": p.ariaLabel }),
    },
  },

  // Each panel sits under <body>, pinned below its trigger, so no ancestor clips it.
  navigationMenu: {
    machine: navigationMenu.machine,
    connect: navigationMenu.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), orientation: p.orientation,
      onValueChange: ({ value }: navigationMenu.ValueChangeDetails) => emit("open", value),
    }),
    start: (self) => {
      const reposition = () => { if (self.api.value) self.render() }
      window.addEventListener("scroll", reposition, true)
      window.addEventListener("resize", reposition)
      return () => {
        window.removeEventListener("scroll", reposition, true)
        window.removeEventListener("resize", reposition)
      }
    },
    parts: {
      root: "getRootProps", list: "getListProps", item: "getItemProps", trigger: "getTriggerProps", link: "getLinkProps",
      content: (api, p, self, el) => {
        const trigger = self.all("trigger").find(({ props }) => props.value === p.value)?.el
        const open = api.value === p.value
        if (open && trigger) {
          const rect = trigger.getBoundingClientRect()
          const maxLeft = window.innerWidth - el.offsetWidth - 8
          self.state[p.value] = { top: `${rect.bottom + 6}px`, left: `${Math.max(8, Math.min(rect.left, maxLeft))}px` }
        }
        return { ...api.getContentProps(p), style: { position: "fixed", top: "0px", left: "0px", ...self.state[p.value] }, ...visibility(open) }
      },
    },
  },

  popover: {
    machine: popover.machine,
    connect: popover.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open, modal: p.modal, portalled: p.portal,
      onOpenChange: ({ open }: popover.OpenChangeDetails) => emit("open", open),
    }),
    sync: syncOpen,
    parts: {
      trigger: "getTriggerProps", positioner, content: floating,
      // Zag names it "close", which would hide the visible text.
      close: (api, p) => ({ ...api.getCloseTriggerProps(), "aria-label": p.ariaLabel ?? null }),
    },
  },

  tooltip: {
    machine: tooltip.machine,
    connect: tooltip.connect,
    follows: true,
    props: (p, emit, self) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open, openDelay: p.openDelay, closeDelay: p.closeDelay, disabled: p.disabled || collapsedOnly(self),
      onOpenChange: ({ open }: tooltip.OpenChangeDetails) => emit("open", open),
    }),
    sync: syncOpen,
    parts: { trigger: "getTriggerProps", positioner, content: floating },
  },

  hoverCard: {
    machine: hoverCard.machine,
    connect: hoverCard.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), defaultOpen: p.open, openDelay: p.openDelay, closeDelay: p.closeDelay,
      onOpenChange: ({ open }: hoverCard.OpenChangeDetails) => emit("open", open),
    }),
    sync: syncOpen,
    parts: { trigger: (api) => ({ ...api.getTriggerProps(), "aria-expanded": api.open }), positioner, content: floating },
  },

  // A list inside a dialog: the dialog is its parent and owns opening and closing.
  command: {
    machine: combobox.machine,
    connect: combobox.connect,
    follows: true,
    props: (p, emit, self) => {
      const { open } = self.parent!.api
      if (open && !self.state.open) self.state.query = ""
      self.state.open = open
      return {
        collection: combobox.collection({
          items: commands(self).filter(({ label }) => matching(label, self.state.query)), isItemDisabled: (item) => item.disabled,
        }),
        open, disableLayer: true, closeOnSelect: false, value: [], inputValue: self.state.query ?? "",
        selectionBehavior: "preserve", inputBehavior: "autohighlight",
        onInputValueChange: ({ inputValue, reason }: combobox.InputValueChangeDetails) => {
          if (reason !== "input-change") return
          self.state.query = inputValue
          self.refresh()
        },
        onSelect: ({ itemValue }: combobox.SelectionDetails) => {
          self.parent!.api.setOpen(false)
          emit("select", itemValue)
        },
      }
    },
    parts: {
      root: "getRootProps",
      label: "getLabelProps",
      input: (api, _, self) => {
        const props = api.getInputProps()
        return {
          ...props,
          // The combobox keeps Escape for itself; here it closes the dialog.
          onKeyDown: (event: KeyboardEvent) => {
            if (event.key === "Escape") self.parent!.api.setOpen(false)
            props.onKeyDown?.(event)
          },
        }
      },
      list: (api) => ({ ...api.getContentProps(), hidden: false }),
      item: (api, { value }) => {
        const item = api.collection.find(value)
        return item
          ? { ...api.getItemProps({ item }), hidden: false, style: {} }
          : { role: "option", "aria-selected": false, hidden: true, style: { display: "none" } }
      },
      empty: (api) => ({ hidden: api.collection.size > 0 }),
    },
  },

  combobox: {
    machine: combobox.machine,
    connect: combobox.connect,
    props: (p, emit, self) => ({
      ...(p.id && { id: p.id }), placeholder: p.placeholder, disabled: p.disabled, defaultValue: p.value ? [p.value] : [],
      collection: combobox.collection<Command>({ items: p.filter ? p.items.filter(({ label }: Command) => matching(label, self.state.query)) : p.items }),
      onValueChange: ({ value }: combobox.ValueChangeDetails) => emit("value", value[0] ?? ""),
      onOpenChange: ({ open }: combobox.OpenChangeDetails) => {
        if (open || !self.state.query) return
        self.state.query = ""
        self.refresh()
      },
      onInputValueChange: ({ inputValue, reason }: combobox.InputValueChangeDetails) => {
        if (reason !== "input-change") return
        self.state.query = inputValue
        self.refresh()
        emit("search", inputValue)
      },
    }),
    sync: (api, { value }) => { if ((api.value[0] ?? "") !== value) api.setValue(value ? [value] : []) },
    // Nothing to show while no item matches.
    before: (api, self) => { self.state.visible = api.open && api.collection.size > 0 },
    parts: {
      root: "getRootProps",
      label: "getLabelProps", control: "getControlProps", input: "getInputProps", positioner,
      trigger: (api, p) => ({ ...api.getTriggerProps(), "aria-label": p.ariaLabel }),
      content: (api, _, self) => ({ ...api.getContentProps(), ...visibility(self.state.visible) }),
      item: (api, p) => withItem(api, p, (item) => ({ ...api.getItemProps({ item }), hidden: false })) ?? { hidden: true },
      itemText: (api, p) => withItem(api, p, (item) => api.getItemTextProps({ item })),
      itemIndicator: (api, p) => withItem(api, p, (item) => api.getItemIndicatorProps({ item })),
    },
  },

  datePicker: {
    machine: datePicker.machine,
    connect: datePicker.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), inline: p.inline, locale: p.locale, selectionMode: p.selectionMode, defaultValue: parseDates(p.value),
      min: parseDates([p.min])[0], max: parseDates([p.max])[0], disabled: p.disabled, readOnly: p.readOnly, defaultOpen: p.open,
      onValueChange: ({ value }: datePicker.ValueChangeDetails) => emit("value", value.map(String)),
      onOpenChange: ({ open }: datePicker.OpenChangeDetails) => emit("open", open),
    }),
    sync: (api, p) => {
      const dates = parseDates(p.value)
      if (!same(api.value.map(String), dates.map(String))) api.setValue(dates)
      if (!p.inline) syncOpen(api, p)
    },
    parts: {
      root: "getRootProps", control: "getControlProps", positioner,
      input: (api, p, self) => {
        const naming = { placeholder: p.placeholder, "aria-label": p.ariaLabel }
        const { selectionMode, disabled } = self.props
        if (selectionMode === "single") return { ...api.getInputProps(), ...naming }
        // Zag parses one date per input; a range or list in one field is display only.
        return {
          readOnly: true, disabled, onClick: () => api.setOpen(true),
          value: api.valueAsString.filter(Boolean).join(selectionMode === "range" ? " – " : ", "), ...naming,
        }
      },
      trigger: (api) => ({ ...api.getTriggerProps(), "aria-label": "Open calendar" }),
      content: (api) => ({ ...floating(api), "aria-label": "Calendar" }),
      calendar: (api, classes, _, el) => drawCalendar(el, api, classes),
    },
  },

  colorPicker: {
    machine: colorPicker.machine,
    connect: colorPicker.connect,
    props: (p, emit, self) => {
      const { state } = self
      // Hue and saturation do not survive a trip through "rgb(0, 0, 0)", and the hue
      // slider needs them, so keep the color in the picker's own space.
      const space = p.format === "hsla" ? "hsla" : "hsba"
      if (!state.color || (state.value !== p.value && state.color.toString(p.format) !== p.value)) state.color = parseColor(p.value)
      state.value = p.value
      state.color = state.color.toFormat(space)
      return {
        ...(p.id && { id: p.id }), value: state.color, format: space, disabled: p.disabled, defaultOpen: p.open,
        onValueChange: ({ value }: colorPicker.ValueChangeDetails) => {
          const before = colorText(self)
          state.color = value.toFormat(space)
          self.refresh()
          if (colorText(self) !== before) emit("value", colorText(self))
        },
        onOpenChange: ({ open }: colorPicker.OpenChangeDetails) => emit("open", open),
      }
    },
    sync: syncOpen,
    before: (_, self) => {
      const text = colorText(self)
      if (self.state.text !== text) self.emit("text", (self.state.text = text))
    },
    parts: {
      root: "getRootProps",
      label: "getLabelProps", control: "getControlProps", valueText: "getValueTextProps", positioner, content: floating,
      trigger: (api, _, self) => {
        const props = api.getTriggerProps()
        // Name it after the label and the current color, not the label alone.
        return { ...props, "aria-label": `select color. current color is ${colorText(self)}`, "aria-labelledby": `${props["aria-labelledby"]} ${props.id}` }
      },
      area: "getAreaProps", areaBackground: "getAreaBackgroundProps", areaThumb: "getAreaThumbProps",
      channelSlider: "getChannelSliderProps", channelTrack: "getChannelSliderTrackProps", channelThumb: "getChannelSliderThumbProps",
      channelInput: "getChannelInputProps",
      swatchGroup: "getSwatchGroupProps", swatchTrigger: "getSwatchTriggerProps", swatch: "getSwatchProps", swatchIndicator: "getSwatchIndicatorProps",
    },
  },

  fileUpload: {
    machine: fileUpload.machine,
    connect: fileUpload.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), name: p.name, accept: p.accept, maxFiles: p.maxFiles, maxFileSize: p.maxSize, disabled: p.disabled,
      defaultAcceptedFiles: p.files,
      onFileAccept: ({ files }: fileUpload.FileAcceptDetails) => emit("files", files),
      onFileReject: ({ files }: fileUpload.FileRejectDetails) => { if (files.length > 0) emit("rejected", files) },
    }),
    sync: (api, { files }) => { if (!same(api.acceptedFiles, files)) files.length ? api.setFiles(files) : api.clearFiles() },
    parts: {
      root: "getRootProps", hiddenInput: "getHiddenInputProps", trigger: "getTriggerProps",
      // With a trigger inside it is only a drop area; without one, the button itself.
      dropzone: (api, p, self, el) => {
        const props = api.getDropzoneProps()
        return self.all("trigger").some((trigger) => el.contains(trigger.el))
          ? { ...props, role: "group", tabIndex: null, "aria-label": p.ariaLabel ?? "File drop area" }
          : { ...props, "aria-label": p.ariaLabel ?? null }
      },
      remove: (api, { file }) => ({ ...api.getItemDeleteTriggerProps({ file }), "aria-label": `Remove ${file.name}` }),
    },
  },

  numberInput: {
    machine: numberInput.machine,
    connect: numberInput.connect,
    props: (p, emit) => ({
      ids: p.id ? { input: p.id } : undefined,
      defaultValue: p.value === undefined ? "" : numberText(p), min: p.min, max: p.max, step: p.step, locale: p.locale,
      allowMouseWheel: p.allowMouseWheel, invalid: p.invalid, disabled: p.disabled,
      formatOptions: numberFormat(p),
      onValueChange: ({ valueAsNumber }: numberInput.ValueChangeDetails) => emit("value", Number.isNaN(valueAsNumber) ? undefined : valueAsNumber),
    }),
    // Compares numbers, so "1." on the way to "1.5" stays as typed.
    sync: (api, p) => {
      const current = Number.isNaN(api.valueAsNumber) ? undefined : api.valueAsNumber
      if (current !== p.value) p.value === undefined ? api.clearValue() : api.setValue(numberText(p))
    },
    parts: {
      root: "getRootProps", control: "getControlProps", decrement: "getDecrementTriggerProps", increment: "getIncrementTriggerProps",
      input: (api, p) => ({ ...api.getInputProps(), "aria-label": p.ariaLabel, placeholder: p.placeholder }),
    },
  },

  pinInput: {
    machine: pinInput.machine,
    connect: pinInput.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), count: p.length, type: p.type, mask: p.mask, otp: p.otp, placeholder: p.placeholder, disabled: p.disabled,
      invalid: p.invalid, required: p.required, defaultValue: slots(p),
      translations: { inputLabel: (index: number, length: number) => `Digit ${index + 1} of ${length}` },
      onValueChange: ({ value }: pinInput.ValueChangeDetails) => emit("value", value.join("")),
      onValueComplete: ({ valueAsString }: pinInput.ValueChangeDetails) => emit("complete", valueAsString),
    }),
    sync: (api, p) => { if (api.value.join("") !== p.value) api.setValue(slots(p)) },
    parts: { root: "getRootProps", input: "getInputProps" },
  },

  radioGroup: {
    machine: radioGroup.machine,
    connect: radioGroup.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), name: p.name, disabled: p.disabled, defaultValue: p.value || null,
      onValueChange: ({ value }: radioGroup.ValueChangeDetails) => emit("value", value ?? ""),
    }),
    sync: (api, { value }) => { if ((api.value ?? "") !== value) value ? api.setValue(value) : api.clearValue() },
    parts: {
      root: "getRootProps", item: "getItemProps", hiddenInput: "getItemHiddenInputProps", control: "getItemControlProps", text: "getItemTextProps",
      indicator: (api, p) => ({ "data-state": api.getItemState(p).checked ? "checked" : "unchecked" }),
    },
  },

  ratingGroup: {
    machine: ratingGroup.machine,
    connect: ratingGroup.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), count: p.count, allowHalf: p.allowHalf, readOnly: p.readOnly, disabled: p.disabled, defaultValue: p.value,
      onValueChange: ({ value }: ratingGroup.ValueChangeDetails) => emit("value", value),
    }),
    sync: (api, { value }) => { if (api.value !== value) api.setValue(value) },
    parts: { root: "getRootProps", label: "getLabelProps", control: "getControlProps", item: "getItemProps" },
  },

  slider: {
    machine: slider.machine,
    connect: slider.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), min: p.min, max: p.max, step: p.step, orientation: p.orientation, disabled: p.disabled,
      thumbAlignment: "center", defaultValue: p.value,
      onValueChange: ({ value }: slider.ValueChangeDetails) => emit("value", value),
    }),
    sync: (api, { value }) => { if (!same(api.value, value)) api.setValue(value) },
    parts: {
      root: "getRootProps", label: "getLabelProps", control: "getControlProps", track: "getTrackProps", range: "getRangeProps",
      markerGroup: "getMarkerGroupProps", marker: "getMarkerProps",
      thumb: (api, p) => ({ ...api.getThumbProps({ index: p.index }), ...(p.ariaLabel && { "aria-label": p.ariaLabel, "aria-labelledby": null }) }),
    },
  },

  toggle: {
    machine: toggle.machine,
    connect: toggle.connect,
    props: (p, emit) => ({ disabled: p.disabled, defaultPressed: p.pressed, onPressedChange: (pressed: boolean) => emit("pressed", pressed) }),
    sync: (api, { pressed }) => { if (api.pressed !== pressed) api.setPressed(pressed) },
    parts: { root: "getRootProps" },
  },

  toggleGroup: {
    machine: toggleGroup.machine,
    connect: toggleGroup.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), multiple: p.multiple, disabled: p.disabled, defaultValue: p.value,
      onValueChange: ({ value }: toggleGroup.ValueChangeDetails) => emit("value", value),
    }),
    sync: (api, { value }) => { if (!same(api.value, value)) api.setValue(value) },
    parts: { root: "getRootProps", item: "getItemProps" },
  },

  tagsInput: {
    machine: tagsInput.machine,
    connect: tagsInput.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), max: p.max, editable: p.editable, disabled: p.disabled, defaultValue: p.value,
      onValueChange: ({ value }: tagsInput.ValueChangeDetails) => emit("value", value),
    }),
    sync: (api, { value }) => { if (!same(api.value, value)) api.setValue(value) },
    parts: {
      root: "getRootProps", label: "getLabelProps", control: "getControlProps", input: "getInputProps", item: "getItemProps",
      itemPreview: "getItemPreviewProps", itemText: "getItemTextProps", itemDelete: "getItemDeleteTriggerProps", itemInput: "getItemInputProps",
    },
  },

  treeView: {
    machine: treeView.machine,
    connect: treeView.connect,
    props: (p, emit) => ({
      ...(p.id && { id: p.id }), selectionMode: p.selectionMode,
      collection: treeView.collection<any>({ rootNode: { value: "ROOT", label: "", children: p.items }, nodeToString: ({ label }) => label, isNodeDisabled: ({ disabled }) => disabled }),
      defaultExpandedValue: p.expanded, defaultSelectedValue: p.selected, defaultCheckedValue: p.checked,
      onExpandedChange: ({ expandedValue }: any) => emit("expanded", expandedValue),
      onSelectionChange: ({ selectedValue }: any) => emit("selected", selectedValue),
      onCheckedChange: ({ checkedValue }: any) => emit("checked", checkedValue),
    }),
    sync: (api, p) => {
      if (!same(api.expandedValue, p.expanded)) api.setExpandedValue(p.expanded)
      if (!same(api.selectedValue, p.selected)) api.setSelectedValue(p.selected)
      if (!same(api.checkedValue, p.checked)) api.setChecked(p.checked)
    },
    parts: {
      root: "getRootProps",
      label: "getLabelProps",
      tree: (api, _, self) => {
        const props = api.getTreeProps()
        return {
          ...props,
          onKeyDown: (event: KeyboardEvent) => {
            // Zag's Space selects, which would leave the checkboxes to the mouse.
            const row = (event.target as Element).closest<HTMLElement>("[data-part=branch-control], [data-part=item]")
            if (self.props.checkboxes && event.key === " " && row && !("disabled" in row.dataset)) {
              event.preventDefault()
              api.toggleChecked(row.dataset.value!, row.dataset.part === "branch-control")
            }
            props.onKeyDown?.(event)
          },
        }
      },
      branch: node("getBranchProps", ariaChecked), branchControl: node("getBranchControlProps"), branchText: node("getBranchTextProps"),
      branchIndicator: node("getBranchIndicatorProps"), branchContent: node("getBranchContentProps"),
      // The row itself is the keyboard target; this is only a mouse affordance.
      branchTrigger: node("getBranchTriggerProps", () => ({ role: null, "aria-hidden": "true" })),
      item: node("getItemProps", ariaChecked), itemText: node("getItemTextProps"), itemIndicator: node("getItemIndicatorProps"),
      // Mouse only: the state is on the treeitem and Space toggles it. A checkbox
      // role here would nest it inside the row's button.
      checkbox: node("getNodeCheckboxProps", () => ({ role: null, tabIndex: null, "aria-checked": null, "aria-hidden": "true" })),
    },
  },
}

/** One entry per slot: a shorter code leaves the last ones empty. */
function slots({ value, length }: Attrs) { return Array.from({ length }, (_, i) => value[i] ?? "") }
