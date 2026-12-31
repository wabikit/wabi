import type { Machine } from "./bridge"

export type Attrs = Record<string, any>
export type Emit = (name: string, value: unknown) => void

export interface Kind {
  /** A Zag.js machine, or `create` for a behavior of our own. */
  machine?: any
  connect?: (service: any, normalize: any) => any
  create?: (self: Machine) => any
  /** Machine props for the props of the Rust component. */
  props?: (props: Attrs, emit: Emit, self: Machine) => Attrs
  /** Brings the machine to a value that Rust changed. */
  sync?: (api: any, props: Attrs, self: Machine) => void
  /** Works out what several parts need, before each render. */
  before?: (api: any, self: Machine) => void
  /** Runs once the machine works; returns what undoes it. */
  start?: (self: Machine) => (() => void) | void
  /** Its props also depend on its parts or on its parent. */
  follows?: boolean
  /** The attributes of each part, or the name of the function of the API that gives them. */
  parts: Record<string, string | ((api: any, props: Attrs, self: Machine, el: HTMLElement) => Attrs | undefined)>
}

/**
 * Visibility of overlays lives on data-state, not `hidden`: display:none would
 * cut the fade-out short. `inert` keeps closed content out of the tab order.
 */
export const visibility = (open: boolean) => ({ hidden: false, inert: !open, "data-state": open ? "open" : "closed" })

// A closed positioner keeps its size and would swallow clicks meant for what it covers.
export const positioner = (api: any, _: Attrs, self: Machine) => {
  const props = api.getPositionerProps()
  const open = self.state.visible ?? api.open
  return { ...props, hidden: false, style: open ? props.style : { ...props.style, pointerEvents: "none" } }
}

export const syncOpen = (api: any, { open }: Attrs) => { if (api.open !== open) api.setOpen(open) }

export const same = (a: readonly unknown[], b: readonly unknown[]) => a.length === b.length && a.every((value, i) => value === b[i])

/** Without a visible label, the label Zag points at does not exist. */
export const naming = (p: Attrs) => ({ "aria-label": p.ariaLabel, ...((p.ariaLabel || !p.hasLabel) && { "aria-labelledby": null }) })

/** Runs `measure` each time the element becomes visible: inside a closed tab it has no size. */
export const whenVisible = (self: Machine, measure: () => void) => {
  const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) measure() })
  observer.observe(self.find("root")!)
  return () => observer.disconnect()
}

