import type { Machine } from "./bridge"
import type { Attrs, Kind } from "./shared"

const isEditable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))

/** On mobile the open panel is modal: everything beside it is inert. */
function setMobile(self: Machine, open: boolean) {
  const { state } = self
  if (state.mobile === open) return
  if (open) state.opener = document.activeElement
  state.mobile = open
  self.render()
  const panel = self.find("panel")
  for (const child of self.find("root")!.children) {
    if (child !== panel && child !== self.find("backdrop")) child.toggleAttribute("inert", open)
  }
  ;(open ? panel : state.opener)?.focus()
}

/** While collapsed, a submenu opens beside its icon. Only one at a time. */
function setFlyout(self: Machine, details?: HTMLElement) {
  const { state } = self
  clearTimeout(state.timer)
  if (state.flyout === details) return
  const list = (el?: HTMLElement) => el?.querySelector<HTMLElement>(":scope > ul")
  const before = list(state.flyout)
  if (before) {
    before.dataset.flyout = "closed"
    before.style.top = before.style.left = ""
  }
  state.flyout = details
  self.render()
  const ul = list(details)
  if (!details || !ul) return
  ul.dataset.flyout = "open"
  const rect = details.querySelector("summary")!.getBoundingClientRect()
  const flip = rect.right + 8 + ul.offsetWidth > window.innerWidth
  ul.style.top = `${Math.round(rect.top)}px`
  ul.style.left = `${Math.round(flip ? rect.left - ul.offsetWidth - 8 : rect.right + 8)}px`
}

function toggle(self: Machine) {
  const { state, props } = self
  if (!state.desktop) return setMobile(self, !state.mobile)
  setFlyout(self)
  state.collapsed = !state.collapsed
  if (props.persistKey) localStorage.setItem(props.persistKey, String(state.collapsed))
  self.render()
  self.emit("collapsed", state.collapsed)
}

export const sidebar: Kind = {
  create: (self) => {
    Object.assign(self.state, { collapsed: self.props.collapsed, desktop: true, mobile: false })
    return self.state
  },
  sync: (_, { collapsed }, self) => {
    if (self.state.collapsed === collapsed) return
    setFlyout(self)
    self.state.collapsed = collapsed
    self.render()
  },
  start: (self) => {
    const { state, props } = self
    const stored = props.persistKey ? localStorage.getItem(props.persistKey) : null
    if (stored !== null && (stored === "true") !== state.collapsed) {
      state.collapsed = stored === "true"
      self.emit("collapsed", state.collapsed)
    }
    const media = window.matchMedia("(min-width: 1024px)")
    const onMedia = () => {
      state.desktop = media.matches
      if (media.matches) setMobile(self, false)
      self.render()
    }
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobile(self, false)
        setFlyout(self)
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b" && !isEditable(event.target)) {
        event.preventDefault()
        toggle(self)
      }
    }
    onMedia()
    media.addEventListener("change", onMedia)
    document.addEventListener("keydown", onKeydown)
    return () => {
      clearTimeout(state.timer)
      media.removeEventListener("change", onMedia)
      document.removeEventListener("keydown", onKeydown)
    }
  },
  parts: {
    root: ({ collapsed, mobile }) => ({ "data-state": collapsed ? "collapsed" : "expanded", "data-mobile": mobile ? "open" : "closed" }),
    backdrop: (_, __, self) => ({ onClick: () => setMobile(self, false) }),
    panel: ({ desktop, mobile }, _, self) => ({
      id: `${self.id}-panel`, inert: !desktop && !mobile, role: mobile ? "dialog" : undefined, "aria-modal": mobile ? "true" : undefined,
    }),
    trigger: ({ collapsed, desktop, mobile }, _, self) => ({
      "aria-controls": `${self.id}-panel`, "aria-expanded": desktop ? !collapsed : mobile, onClick: () => toggle(self),
    }),
    rail: (_, __, self) => ({ onClick: () => toggle(self) }),
    // Closed <details> do not render their content, so the flyout needs it open.
    flyout: ({ collapsed, desktop, flyout }, p: Attrs, self, el) => {
      const enter = () => {
        clearTimeout(self.state.timer)
        if (collapsed && desktop) setFlyout(self, el)
      }
      const leave = () => {
        clearTimeout(self.state.timer)
        self.state.timer = setTimeout(() => setFlyout(self), 150)
      }
      return { open: p.open || flyout === el || undefined, onMouseEnter: enter, onMouseLeave: leave, onFocus: enter, onBlur: leave }
    },
  },
}
