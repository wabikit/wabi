// Runs the behavior of the Rust components: Zag.js machines, and a few small
// ones of our own. Rust renders the elements and owns the values; this file puts
// the behavior on them.
import { VanillaMachine } from "@zag-js/vanilla"
import { createNormalizer } from "@zag-js/types"
import { createSpread } from "../../angular/src/lib/spread"
import type { Attrs, Kind } from "./shared"

const normalize = createNormalizer((props) => props as Attrs)

export interface Part {
  el: HTMLElement
  name: string
  props: Attrs
  spread: (attrs: Attrs) => void
  attached: boolean
}

let count = 0

export class Machine {
  readonly id = `wabi-${count++}`
  /** For what a kind has to remember. */
  readonly state: Attrs = {}
  props: Attrs = {}
  private readonly parts = new Map<Element, Part>()
  private readonly children = new Set<Machine>()
  private readonly moved = new Map<Element, ChildNode[]>()
  private machineProps: Attrs = {}
  private vanilla?: VanillaMachine<any>
  private custom: any
  private cleanup?: () => void
  private started = false
  private stopped = false
  private scheduled = false

  constructor(private readonly kind: Kind, private readonly send: (name: string, value: unknown) => void, readonly parent?: Machine) {}

  get service() { return this.vanilla!.service }
  get api(): any { return this.vanilla ? this.kind.connect!(this.service, normalize) : this.custom }

  readonly emit = (name: string, value: unknown) => { if (!this.stopped) this.send(name, value) }
  /** The parts with a name, in the order of the page. */
  all(name: string) {
    return [...this.parts.values()]
      .filter((part) => part.name === name && (part.el.isConnected || !part.attached))
      .sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
  }
  find(name: string) { return this.all(name)[0]?.el }

  /** Where the content of a portal goes. */
  protected home(_portal: HTMLElement): Element { return document.body }
  protected spread(el: HTMLElement, _name: string) { return createSpread(el) }

  /** Adds an element, or changes the props of one. */
  part(el: HTMLElement, name: string, props: Attrs) {
    const known = this.parts.get(el)
    if (known) known.props = props
    else this.parts.set(el, { el, name, props, spread: this.spread(el, name), attached: false })
    if (!this.started) return
    this.render()
    this.schedule()
  }

  /** Looks again at the parts, once the page has finished changing. */
  schedule() {
    if (this.scheduled) return
    this.scheduled = true
    queueMicrotask(() => {
      this.scheduled = false
      if (!this.started || this.stopped) return
      if (this.kind.follows) this.refresh()
      else this.render()
    })
  }

  /** The first call starts the machine: by then every element is on the page. */
  update(props: Attrs) {
    if (this.stopped) return
    this.props = props
    if (!this.started) return this.start()
    this.refresh()
    this.kind.sync?.(this.api, props, this)
  }

  /** Gives the machine its props again, after something they read has changed. */
  refresh() {
    if (this.stopped || !this.started) return
    this.compute()
    // Private, but the only way to tell it that its props changed.
    const vanilla = this.vanilla as any
    vanilla?.notify()
    this.render()
  }

  private compute() { this.machineProps = { id: this.id, ...this.kind.props?.(this.props, this.emit, this) } }

  private start() {
    this.started = true
    this.compute()
    if (this.kind.machine) this.vanilla = new VanillaMachine(this.kind.machine, () => this.machineProps)
    else this.custom = this.kind.create!(this)
    this.render()
    this.vanilla?.subscribe(() => this.render())
    this.vanilla?.start()
    this.parent?.children.add(this)
    this.cleanup = this.kind.start?.(this) ?? undefined
    this.render()
  }

  render() {
    if (this.stopped || !this.started) return
    for (const part of this.parts.values()) this.place(part)
    const { api } = this
    this.kind.before?.(api, this)
    for (const { el, name, props, spread } of this.parts.values()) {
      const get = this.kind.parts[name]
      const attrs = typeof get === "string" ? api[get](props) : get?.(api, props, this, el)
      if (attrs) spread(attrs)
    }
    for (const child of this.children) child.kind.follows ? child.refresh() : child.render()
  }

  /** Forgets parts that left the page, and moves the children of a new portal to <body>. */
  private place(part: Part) {
    if (part.el.isConnected) {
      part.attached = true
      if (part.name !== "portal" || this.props.portal === false || this.moved.has(part.el)) return
      const nodes = [...part.el.children]
      this.moved.set(part.el, nodes)
      this.home(part.el).append(...nodes)
    } else if (part.attached) {
      this.parts.delete(part.el)
      for (const node of this.moved.get(part.el) ?? []) node.remove()
      this.moved.delete(part.el)
    }
  }

  stop() {
    this.stopped = true
    this.parent?.children.delete(this)
    this.cleanup?.()
    this.vanilla?.stop()
    for (const nodes of this.moved.values()) for (const node of nodes) node.remove()
    this.parts.clear()
  }
}
