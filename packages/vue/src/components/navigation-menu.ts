import * as navigationMenu from "@zag-js/navigation-menu"
import type { PropTypes } from "@zag-js/vue"
import { onBeforeUnmount, onMounted, ref, watch, type ComputedRef, type PropType } from "vue"
import { recipes } from "../generated/recipes"
import { createContext } from "../lib/context"
import { usePortal, visibility } from "../lib/overlay"
import { part } from "../lib/part"
import { useZag } from "../lib/zag"

const r = recipes.navigation_menu
const value = { value: { type: String, required: true as const } }
const context = createContext<{ api: ComputedRef<navigationMenu.Api<PropTypes>> }>("NavigationMenu")

export const NavigationMenu = part("NavigationMenu", "nav", {
  recipe: r.root,
  props: { id: String, orientation: { type: String as PropType<"horizontal" | "vertical">, default: "horizontal" } },
  emits: { change: (_value: string) => true },
  setup(props, { emit }) {
    const { api } = useZag(navigationMenu.machine, navigationMenu.connect, () => ({
      id: props.id, orientation: props.orientation,
      onValueChange: ({ value }) => emit("change", value),
    }))
    context.provide({ api })
    return () => ({ attrs: api.value.getRootProps() })
  },
})
export const NavigationMenuList = part("NavigationMenuList", "ul", {
  recipe: r.list,
  setup() {
    const { api } = context.use()
    return () => ({ attrs: api.value.getListProps() })
  },
})
export const NavigationMenuItem = part("NavigationMenuItem", "li", {
  recipe: r.item,
  props: value,
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getItemProps(props) })
  },
})
export const NavigationMenuTrigger = part("NavigationMenuTrigger", "button", {
  recipe: r.trigger,
  props: value,
  defaults: { type: "button" },
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getTriggerProps(props) })
  },
})
/** Rendered under <body> and pinned below its trigger, so no ancestor clips it. */
export const NavigationMenuContent = part("NavigationMenuContent", "div", {
  recipe: r.content,
  props: value,
  setup(props) {
    const { api } = context.use()
    const teleport = usePortal(() => true)
    const el = ref<HTMLElement>()
    const position = ref({ top: "0px", left: "0px" })
    const isOpen = () => api.value.value === props.value

    const reposition = () => {
      const trigger = document.getElementById((api.value.getTriggerProps(props) as { id: string }).id)
      if (!isOpen() || !trigger || !el.value) return
      const rect = trigger.getBoundingClientRect()
      const maxLeft = window.innerWidth - el.value.offsetWidth - 8
      position.value = { top: `${rect.bottom + 6}px`, left: `${Math.max(8, Math.min(rect.left, maxLeft))}px` }
    }
    watch(isOpen, reposition, { flush: "post" })
    onMounted(() => {
      window.addEventListener("scroll", reposition, true)
      window.addEventListener("resize", reposition)
    })
    onBeforeUnmount(() => {
      window.removeEventListener("scroll", reposition, true)
      window.removeEventListener("resize", reposition)
    })
    return () => ({
      attrs: { ...api.value.getContentProps(props), ...visibility(isOpen()), ref: el, style: { position: "fixed", ...position.value } },
      wrap: (vnode) => teleport(vnode),
    })
  },
})
export const NavigationMenuLink = part("NavigationMenuLink", "a", {
  recipe: r.link,
  props: value,
  defaults: { href: "#" },
  setup(props) {
    const { api } = context.use()
    return () => ({ attrs: api.value.getLinkProps(props) })
  },
})
