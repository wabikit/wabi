// The machine, on elements that Dioxus renders. Dioxus listens to events on the
// root element of the app, and only there.
import { createSpread } from "../../angular/src/lib/spread"
import { Machine as Base } from "../../leptos/js/bridge"
import type { Attrs } from "../../leptos/js/shared"

const rootOf = (el: Element) => el.closest('[data-dioxus-id="0"]')
const CLICKS = new Set(["trigger", "close"])

/** Runs `handler` after the listeners of the app, which may prevent it. */
const afterApp = (el: HTMLElement, handler: (event: Event) => void) => (event: Event) => {
  const root = rootOf(el)
  // A button in a drop area has to stop the click before it gets there.
  if (!root || el.closest("[data-part=dropzone]")) return handler(event)
  root.addEventListener("click", (later) => {
    if (later !== event) return
    // By now it is the root, and Zag reads the element from it.
    Object.defineProperty(event, "currentTarget", { value: el, configurable: true })
    handler(event)
    delete (event as unknown as Attrs).currentTarget
  }, { once: true })
}

export class Machine extends Base {
  /** Outside the root no listener of the app would hear its events. */
  protected home(portal: HTMLElement) { return rootOf(portal) ?? document.body }

  protected spread(el: HTMLElement, name: string) {
    const spread = createSpread(el)
    if (!CLICKS.has(name)) return spread
    return (attrs: Attrs) => spread(attrs.onClick ? { ...attrs, onClick: afterApp(el, attrs.onClick) } : attrs)
  }
}
