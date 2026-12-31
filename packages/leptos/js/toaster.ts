import { computeStack } from "../../../registry/components/_shared/toast_stack.js"
import type { Machine } from "./bridge"
import type { Attrs, Kind } from "./shared"

const SWIPE_THRESHOLD = 80
const EXIT_MS = 350

interface Toast { height: number; entered: boolean; swipe?: number; thrown?: number; startX: number; elapsed: number; since: number; timer?: number; leaving: boolean }

const leaves = (event: MouseEvent | FocusEvent, el: Element) => !el.contains(event.relatedTarget as Node | null)

function toastOf(self: Machine, el: HTMLElement): Toast {
  const known: Map<Element, Toast> = (self.state.toasts ??= new Map())
  let toast = known.get(el)
  if (toast) return toast
  known.set(el, (toast = { height: 80, entered: false, startX: 0, elapsed: 0, since: 0, leaving: false }))
  // Two frames, so the browser paints the starting position first.
  requestAnimationFrame(() => {
    toast.height = el.offsetHeight || 80
    requestAnimationFrame(() => {
      toast.entered = true
      self.render()
    })
  })
  return toast
}

/** Counts the time only while `running`. */
function clock(self: Machine, toast: Toast, { id, duration }: Attrs, running: boolean) {
  if (running && duration > 0 && toast.timer === undefined) {
    toast.since = Date.now()
    toast.timer = window.setTimeout(() => self.emit("dismiss", id), Math.max(0, duration - toast.elapsed))
  } else if (!running && toast.timer !== undefined) {
    clearTimeout(toast.timer)
    toast.timer = undefined
    toast.elapsed += Date.now() - toast.since
  }
}

export const toaster: Kind = {
  create: () => ({}),
  start: (self) => () => { for (const toast of (self.state.toasts ?? new Map()).values()) clearTimeout(toast.timer) },
  sync: (_, __, self) => self.render(),
  before: (_, self) => {
    const { state, props } = self
    const front = self.all("toast").reverse()
    // Removing the toast under the pointer or focus fires no leave event.
    if (front.length === 0) state.hovered = state.focused = false
    state.expanded = !!(state.hovered || state.focused)
    const layout = computeStack(front.map((part) => toastOf(self, part.el).height), {
      expanded: state.expanded, visibleCount: props.visibleCount, gap: props.gap, placement: props.placement,
    })
    state.layout = new Map(front.map((part, i) => [part.el, layout[i]]))
  },
  parts: {
    region: (_, __, self, el) => {
      const set = (key: string, value: boolean) => {
        if (self.state[key] === value) return
        self.state[key] = value
        self.render()
      }
      return {
        onPointerOver: () => set("hovered", true),
        onPointerOut: (event: PointerEvent) => { if (leaves(event, el)) set("hovered", false) },
        onFocus: () => set("focused", true),
        onBlur: (event: FocusEvent) => { if (leaves(event, el)) set("focused", false) },
      }
    },

    toast: (_, props, self, el) => {
      const layout = self.state.layout.get(el)
      if (!layout) return undefined
      const toast = toastOf(self, el)
      const fromTop = String(self.props.placement).startsWith("top")
      const edge = fromTop ? "top" : "bottom"
      const open = toast.entered && !props.closing
      clock(self, toast, props, open && !self.state.expanded && !layout.hidden)
      if (props.closing && !toast.leaving) {
        toast.leaving = true
        setTimeout(() => self.emit("remove", props.id), EXIT_MS)
      }
      const x = toast.swipe ?? toast.thrown
      const transform =
        x !== undefined ? `translateX(${x}px)`
        : open ? `translateY(${layout.y}px) scale(${layout.scale})`
        : `translateY(${(fromTop ? -1 : 1) * (toast.height + 24)}px) scale(${layout.scale})`
      const swipe = (dx: number | undefined) => {
        toast.swipe = dx
        self.render()
      }
      return {
        "data-state": open ? "open" : "closed",
        "data-front": layout.front ? "" : undefined,
        inert: layout.hidden,
        style: {
          position: "absolute", insetInline: "0", [edge]: "0", transformOrigin: `${edge} center`, transform, zIndex: layout.zIndex,
          opacity: layout.hidden ? "0" : undefined, pointerEvents: layout.hidden ? "none" : undefined,
          transitionProperty: toast.swipe !== undefined ? "none" : undefined, touchAction: "pan-y",
        },
        onPointerDown: (event: PointerEvent) => {
          if ((event.target as Element).closest("button")) return
          toast.startX = event.clientX
          el.setPointerCapture(event.pointerId)
          swipe(0)
        },
        onPointerMove: (event: PointerEvent) => { if (toast.swipe !== undefined) swipe(event.clientX - toast.startX) },
        onPointerUp: () => {
          const dx = toast.swipe ?? 0
          if (Math.abs(dx) > SWIPE_THRESHOLD) {
            toast.thrown = Math.sign(dx) * 400
            self.emit("dismiss", props.id)
          }
          swipe(undefined)
        },
        onPointerCancel: () => swipe(undefined),
      }
    },
  },
}
