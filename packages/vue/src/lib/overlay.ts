import { h, Teleport, type VNodeChild } from "vue"
import { part, mergeAttrs } from "./part"
import type { Recipe } from "./recipe"
import { useMounted } from "./use-mounted"

/** Moves children under <body> once mounted, so they hydrate in place first. */
export function usePortal(enabled: () => boolean) {
  const mounted = useMounted()
  return (...children: VNodeChild[]) =>
    h(Teleport as any, { to: "body", disabled: !enabled() || !mounted.value }, children)
}

/**
 * Visibility of overlays lives on data-state, not `hidden`: display:none would
 * cut the fade-out short. `inert` keeps closed content out of the tab order.
 */
export const visibility = (open: boolean) => ({ hidden: false, inert: !open, "data-state": open ? "open" : "closed" })

interface PopupContext {
  api: { value: { open: boolean; getPositionerProps: () => object; getContentProps: () => object } }
  portal: { value: boolean }
}

/** Floating content anchored to a trigger: popover, tooltip, menu... */
export function popup<R extends Recipe>(name: string, recipe: R, positioner: Recipe, use: () => PopupContext) {
  return part(name, "div", {
    recipe,
    setup() {
      const { api, portal } = use()
      const teleport = usePortal(() => portal.value)
      return () => ({
        attrs: { ...api.value.getContentProps(), ...visibility(api.value.open) },
        wrap: (el) => teleport(h("div", mergeAttrs(api.value.getPositionerProps(), { class: positioner.base }), [el])),
      })
    },
  })
}
