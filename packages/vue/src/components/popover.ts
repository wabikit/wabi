import * as hoverCard from "@zag-js/hover-card"
import * as popover from "@zag-js/popover"
import * as tooltip from "@zag-js/tooltip"
import type { PropTypes } from "@zag-js/vue"
import { computed, type ComputedRef } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { popup } from "../lib/overlay"
import { part } from "../lib/part"
import { openEmits, openProps, portalProp, useZag } from "../lib/zag"

interface Context<Api> { api: ComputedRef<Api>; portal: ComputedRef<boolean> }
const delays = { openDelay: { type: Number, default: 700 }, closeDelay: { type: Number, default: 300 } }

const popoverContext = createContext<Context<popover.Api<PropTypes>>>("Popover")
export const Popover = part("Popover", "div", {
  props: { ...openProps, ...portalProp, modal: Boolean },
  emits: openEmits,
  setup(props, { emit }) {
    const { api } = useZag(popover.machine, popover.connect, () => ({
      id: props.id, open: props.open, defaultOpen: props.defaultOpen, modal: props.modal, portalled: props.portal,
      onOpenChange: ({ open }) => emit("update:open", open),
    }))
    popoverContext.provide({ api, portal: computed(() => props.portal) })
    return (slot) => ({ class: "inline-block", attrs: { id: props.id }, children: slot({ isOpen: api.value.open, close: () => api.value.setOpen(false) }) })
  },
})
export const PopoverTrigger = part("PopoverTrigger", "button", {
  setup() {
    const { api } = popoverContext.use()
    return () => ({ attrs: api.value.getTriggerProps() })
  },
})
export const PopoverContent = popup("PopoverContent", recipes.popover.content, recipes.popover.positioner, popoverContext.use)
export const PopoverClose = part("PopoverClose", "button", {
  recipe: { ...recipes.button.root, defaults: { appearance: "outline", size: "md" } },
  setup(_, { attrs }) {
    const { api } = popoverContext.use()
    // Zag names it "close", which would hide the visible text.
    return () => ({ attrs: { ...api.value.getCloseTriggerProps(), "aria-label": attrs["aria-label"] ?? null } })
  },
})

const tooltipContext = createContext<Context<tooltip.Api<PropTypes>>>("Tooltip")
export const Tooltip = part("Tooltip", "div", {
  props: { ...openProps, ...portalProp, ...delays, disabled: Boolean },
  emits: openEmits,
  setup(props, { emit }) {
    const { api } = useZag(tooltip.machine, tooltip.connect, () => ({
      id: props.id, open: props.open, defaultOpen: props.defaultOpen, openDelay: props.openDelay, closeDelay: props.closeDelay, disabled: props.disabled,
      onOpenChange: ({ open }) => emit("update:open", open),
    }))
    tooltipContext.provide({ api, portal: computed(() => props.portal) })
    return () => ({ class: "inline-block", attrs: { id: props.id } })
  },
})
export const TooltipTrigger = part("TooltipTrigger", "button", {
  defaults: { type: "button" },
  setup() {
    const { api } = tooltipContext.use()
    return () => ({ attrs: api.value.getTriggerProps() })
  },
})
export const TooltipContent = popup("TooltipContent", recipes.tooltip.content, recipes.tooltip.positioner, tooltipContext.use)

const hoverCardContext = createContext<Context<hoverCard.Api<PropTypes>>>("HoverCard")
export const HoverCard = part("HoverCard", "div", {
  props: { ...openProps, ...portalProp, ...delays },
  emits: openEmits,
  setup(props, { emit }) {
    const { api } = useZag(hoverCard.machine, hoverCard.connect, () => ({
      id: props.id, open: props.open, defaultOpen: props.defaultOpen, openDelay: props.openDelay, closeDelay: props.closeDelay,
      onOpenChange: ({ open }) => emit("update:open", open),
    }))
    hoverCardContext.provide({ api, portal: computed(() => props.portal) })
    return () => ({ class: "inline-block", attrs: { id: props.id } })
  },
})
export const HoverCardTrigger = part("HoverCardTrigger", "button", {
  recipe: recipes.hover_card.trigger,
  defaults: { type: "button", "aria-haspopup": "true" },
  setup() {
    const { api } = hoverCardContext.use()
    return () => ({ attrs: { ...api.value.getTriggerProps(), "aria-expanded": api.value.open } })
  },
})
export const HoverCardContent = popup("HoverCardContent", recipes.hover_card.content, recipes.hover_card.positioner, hoverCardContext.use)
