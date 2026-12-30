import { computed, h, onBeforeUnmount, onMounted, ref, useId, watch, type ComputedRef, type PropType, type Ref } from "vue"
import { recipes } from "../generated/recipes"
import { cn } from "../lib/cn"
import { createContext } from "../lib/context"
import { chevronRight, panelIcon } from "../lib/icons"
import { part } from "../lib/part"
import { optionalBoolean } from "../lib/zag"
import { Tooltip, TooltipContent, TooltipTrigger } from "./popover"

const r = recipes.sidebar
type Side = "left" | "right"
const side = { side: { type: String as PropType<Side>, default: "left" } }

interface SidebarContext {
  collapsed: ComputedRef<boolean>
  mobileOpen: Ref<boolean>
  isDesktop: Ref<boolean>
  panel: Ref<HTMLElement | undefined>
  panelId: string
  toggle: () => void
}
const context = createContext<SidebarContext>("SidebarProvider")
/** For custom controls: { collapsed, mobileOpen, isDesktop, toggle }. */
export const useSidebar = context.use

const isEditable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))

/** Cmd/Ctrl+B toggles it. The collapsed state is stored under `persistKey` ("" disables it). */
export const SidebarProvider = part("SidebarProvider", "div", {
  recipe: r.provider,
  props: {
    variant: { type: String as PropType<"sidebar" | "floating" | "inset">, default: "sidebar" },
    collapsed: optionalBoolean, defaultCollapsed: Boolean,
    persistKey: { type: String, default: "wabi-sidebar" },
  },
  emits: { "update:collapsed": (_collapsed: boolean) => true },
  setup(props, { emit }) {
    const local = ref(props.defaultCollapsed)
    const collapsed = computed(() => props.collapsed ?? local.value)
    const mobileOpen = ref(false)
    const isDesktop = ref(true)
    const root = ref<HTMLElement>()
    const panel = ref<HTMLElement>()
    let opener: Element | null = null

    const setCollapsed = (value: boolean) => {
      local.value = value
      emit("update:collapsed", value)
    }
    const toggle = () => {
      if (!isDesktop.value) {
        mobileOpen.value = !mobileOpen.value
        return
      }
      setCollapsed(!collapsed.value)
      if (props.persistKey) localStorage.setItem(props.persistKey, String(collapsed.value))
    }

    // On mobile the open panel is modal: everything beside it is inert.
    watch(mobileOpen, (open) => {
      if (open) opener = document.activeElement
      for (const child of root.value?.children ?? []) {
        if (child !== panel.value && !child.hasAttribute("data-wabi-backdrop")) child.toggleAttribute("inert", open)
      }
      if (open) panel.value?.focus()
      else (opener as HTMLElement | null)?.focus()
    }, { flush: "post" })

    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileOpen.value) mobileOpen.value = false
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b" && !isEditable(event.target)) {
        event.preventDefault()
        toggle()
      }
    }
    let media: MediaQueryList | undefined
    const onMedia = () => {
      isDesktop.value = media!.matches
      if (media!.matches) mobileOpen.value = false
    }
    onMounted(() => {
      const stored = props.persistKey ? localStorage.getItem(props.persistKey) : null
      if (stored !== null && (stored === "true") !== collapsed.value) setCollapsed(stored === "true")
      media = window.matchMedia("(min-width: 1024px)")
      onMedia()
      media.addEventListener("change", onMedia)
      document.addEventListener("keydown", onKeydown)
    })
    onBeforeUnmount(() => {
      media?.removeEventListener("change", onMedia)
      document.removeEventListener("keydown", onKeydown)
    })

    context.provide({ collapsed, mobileOpen, isDesktop, panel, panelId: useId(), toggle })
    return (slot) => ({
      class: props.variant === "inset" && "bg-sidebar",
      attrs: {
        ref: root,
        "data-state": collapsed.value ? "collapsed" : "expanded",
        "data-mobile": mobileOpen.value ? "open" : "closed",
        "data-variant": props.variant,
      },
      children: [
        h("div", { "aria-hidden": "true", "data-wabi-backdrop": "", class: r.backdrop.base, onClick: () => (mobileOpen.value = false) }),
        slot(),
      ],
    })
  },
})

/** Must be a direct child of SidebarProvider. */
export const Sidebar = part("Sidebar", "aside", {
  props: side,
  defaults: { "aria-label": "Sidebar" },
  setup(props) {
    const { mobileOpen, isDesktop, panel, panelId } = context.use()
    return () => ({
      class: [r.root_base.base, r.root_side.variants.value[props.side]],
      attrs: {
        ref: panel, id: panelId, tabindex: -1,
        inert: !isDesktop.value && !mobileOpen.value,
        role: mobileOpen.value ? "dialog" : undefined,
        "aria-modal": mobileOpen.value ? "true" : undefined,
      },
    })
  },
})
export const SidebarTrigger = part("SidebarTrigger", "button", {
  recipe: r.trigger,
  defaults: { type: "button", "aria-label": "Toggle sidebar" },
  setup() {
    const { collapsed, mobileOpen, isDesktop, panelId, toggle } = context.use()
    return (slot) => ({
      attrs: { "aria-controls": panelId, "aria-expanded": isDesktop.value ? !collapsed.value : mobileOpen.value, onClick: toggle },
      children: slot() ?? [panelIcon("h-[18px] w-[18px]")],
    })
  },
})
/** Thin strip at the edge that toggles on click; mouse only, SidebarTrigger is the accessible control. */
export const SidebarRail = part("SidebarRail", "button", {
  props: side,
  defaults: { type: "button", "aria-label": "Toggle sidebar", tabindex: -1 },
  setup(props) {
    const { toggle } = context.use()
    return () => ({ class: [r.rail_base.base, r.rail_side.variants.value[props.side]], attrs: { onClick: toggle } })
  },
})
export const SidebarHeader = part("SidebarHeader", "div", { recipe: r.header })
export const SidebarContent = part("SidebarContent", "div", { recipe: r.content })
export const SidebarFooter = part("SidebarFooter", "div", { recipe: r.footer })
export const SidebarInset = part("SidebarInset", "main", { recipe: r.inset })
export const SidebarInput = part("SidebarInput", "input", { recipe: r.input, defaults: { type: "search", "aria-label": "Search" } })

export const SidebarGroup = part("SidebarGroup", "div", {
  recipe: r.group,
  props: { collapsible: Boolean, label: String, defaultOpen: { type: Boolean, default: true } },
  setup: (props) => (slot) =>
    props.collapsible
      ? {
          tag: "details",
          class: "group/collapsible-group wabi-collapsible",
          attrs: { open: props.defaultOpen },
          children: [
            h("summary", { class: r.group_summary.base }, [
              h("span", props.label),
              chevronRight("ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible-group:rotate-90"),
            ]),
            slot(),
          ],
        }
      : { attrs: { role: "group" } },
})
export const SidebarGroupLabel = part("SidebarGroupLabel", "div", { recipe: r.group_label })
export const SidebarMenu = part("SidebarMenu", "ul", { recipe: r.menu })
export const SidebarMenuItem = part("SidebarMenuItem", "li", { recipe: r.menu_item })

// The recipes hide the text while collapsed, which would leave links and
// buttons without a name. Hide it visually instead.
const keepName = "group-data-[state=collapsed]/sidebar:[&>span]:block group-data-[state=collapsed]/sidebar:[&>span]:sr-only"

const link = { href: String, active: Boolean }
const linkRendered = (props: { href?: string; active: boolean }) => ({
  tag: props.href === undefined ? "button" : "a",
  attrs: { href: props.href, type: props.href === undefined ? "button" : undefined, "aria-current": props.active ? "page" : undefined },
})
/** Wrap the text in a <span>: it is hidden while collapsed. `tooltip` replaces it then. */
export const SidebarMenuButton = part("SidebarMenuButton", "a", {
  recipe: r.menu_button,
  props: { ...link, tooltip: String },
  setup(props) {
    const { collapsed, isDesktop } = context.use()
    return () => ({
      ...linkRendered(props),
      class: keepName,
      wrap: (el) =>
        props.tooltip
          ? h(Tooltip, { class: "w-full", openDelay: 0, closeDelay: 0, disabled: !collapsed.value || !isDesktop.value }, () => [
              h(TooltipTrigger, { type: null as any, ...el.props, as: el.type as string }, () => el.children as any),
              h(TooltipContent, () => props.tooltip),
            ])
          : el,
    })
  },
})
export const SidebarMenuAction = part("SidebarMenuAction", "button", { recipe: r.menu_action, defaults: { type: "button" } })
export const SidebarMenuBadge = part("SidebarMenuBadge", "span", { recipe: r.menu_badge })
export const SidebarMenuSkeleton = part("SidebarMenuSkeleton", "div", {
  recipe: r.menu_skeleton,
  props: { showIcon: { type: Boolean, default: true } },
  setup: (props) => () => ({
    children: [props.showIcon && h("div", { class: r.menu_skeleton_icon.base }), h("div", { class: r.menu_skeleton_bar.base })],
  }),
})

/** Slots a SidebarMenuSub, shown as a flyout on hover or focus while collapsed. */
export const SidebarMenuCollapsible = part("SidebarMenuCollapsible", "details", {
  recipe: r.menu_collapsible,
  props: { label: { type: String, required: true as const }, icon: Function as PropType<() => any>, defaultOpen: Boolean },
  setup(props) {
    const { collapsed, isDesktop } = context.use()
    const root = ref<HTMLElement>()
    const trigger = ref<HTMLElement>()
    const flyout = ref(false)
    let timer: ReturnType<typeof setTimeout> | undefined
    const panel = () => root.value?.querySelector<HTMLElement>(":scope > ul")

    const close = () => {
      clearTimeout(timer)
      flyout.value = false
    }
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") close() }
    const enter = () => {
      clearTimeout(timer)
      if (collapsed.value && isDesktop.value) flyout.value = true
    }
    const leave = () => {
      clearTimeout(timer)
      timer = setTimeout(close, 150)
    }
    watch(flyout, (open) => {
      const el = panel()
      if (!el || !trigger.value) return
      el.dataset.flyout = open ? "open" : "closed"
      if (open) {
        const rect = trigger.value.getBoundingClientRect()
        const flip = rect.right + 8 + el.offsetWidth > window.innerWidth
        el.style.top = `${Math.round(rect.top)}px`
        el.style.left = `${Math.round(flip ? rect.left - el.offsetWidth - 8 : rect.right + 8)}px`
        document.addEventListener("keydown", onEscape)
      } else {
        el.style.top = el.style.left = ""
        document.removeEventListener("keydown", onEscape)
      }
    }, { flush: "post" })
    watch(collapsed, close)
    onBeforeUnmount(() => {
      clearTimeout(timer)
      document.removeEventListener("keydown", onEscape)
    })
    return (slot) => ({
      // Closed <details> do not render their content, so the flyout needs it open.
      attrs: { ref: root, open: props.defaultOpen || flyout.value || undefined, onMouseenter: enter, onMouseleave: leave, onFocusin: enter, onFocusout: leave },
      children: [
        h("summary", { ref: trigger, class: cn(r.menu_collapsible_summary.base, keepName) }, [
          props.icon?.(),
          h("span", props.label),
          chevronRight("chevron ml-auto h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible:rotate-90"),
        ]),
        slot(),
      ],
    })
  },
})
export const SidebarMenuSub = part("SidebarMenuSub", "ul", { recipe: r.menu_sub })
export const SidebarMenuSubItem = part("SidebarMenuSubItem", "li", { recipe: r.menu_sub_item })
export const SidebarMenuSubButton = part("SidebarMenuSubButton", "a", { recipe: r.menu_sub_button, props: link, setup: (props) => () => linkRendered(props) })
