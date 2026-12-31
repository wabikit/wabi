type Attrs = Record<string, unknown>
type Handler = (event: Event) => void

const NAMES: Record<string, string> = { classname: "class", htmlfor: "for" }
// Zag follows React, where focus and blur bubble and change fires on every key.
const EVENTS: Record<string, string> = { focus: "focusin", blur: "focusout", change: "input", doubleclick: "dblclick" }
const PROPERTIES = new Set(["value", "checked", "indeterminate", "selected"])

/**
 * Returns a function that puts Zag's React-style props on an element, touching
 * only what changed. `undefined` keeps the caller's attribute; `null` removes it.
 */
export function createSpread(el: HTMLElement) {
  let previous: Attrs = {}
  const handlers = new Map<string, Handler>()

  const listen = (key: string, handler: unknown) => {
    const name = key.slice(2).toLowerCase()
    const event = EVENTS[name] ?? name
    if (!handlers.has(event)) el.addEventListener(event, (e) => handlers.get(event)!(e))
    handlers.set(event, (handler as Handler | undefined) ?? (() => {}))
  }

  const style = (next: Attrs = {}, old: Attrs = {}) => {
    for (const key of new Set([...Object.keys(old), ...Object.keys(next)])) {
      if (next[key] === old[key]) continue
      const name = key.startsWith("--") ? key : key.replace(/^(webkit|moz)(?=[A-Z])/i, "-$1").replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
      if (next[key] == null) el.style.removeProperty(name)
      else el.style.setProperty(name, String(next[key]))
    }
  }

  const attribute = (key: string, value: unknown) => {
    const name = NAMES[key.toLowerCase()] ?? key.toLowerCase()
    if (PROPERTIES.has(name) && name in el) {
      ;(el as unknown as Attrs)[name] = value ?? (name === "value" ? "" : false)
    } else if (value == null || (value === false && !/^(aria-|data-|draggable|spellcheck|contenteditable)/.test(name))) {
      el.removeAttribute(name)
    } else {
      el.setAttribute(name, value === true && !/^(aria-|data-|draggable|spellcheck|contenteditable)/.test(name) ? "" : String(value))
    }
  }

  return (next: Attrs) => {
    for (const key of new Set([...Object.keys(previous), ...Object.keys(next)])) {
      const value = next[key]
      if (value === previous[key]) continue
      if (/^on[A-Z]/.test(key)) listen(key, value)
      else if (key === "style") style(value as Attrs, previous[key] as Attrs)
      else if (key === "defaultValue" || key === "defaultChecked") {
        // The starting value only: from here on the element owns it.
        if (!(key in previous)) attribute(key === "defaultValue" ? "value" : "checked", value)
      } else attribute(key, value)
    }
    previous = next
  }
}
