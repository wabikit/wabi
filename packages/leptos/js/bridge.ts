// Runs Zag.js machines for the Rust components. Rust renders the elements and
// owns the values; this file puts the behavior of each machine on them.
import { VanillaMachine } from "@zag-js/vanilla"
import { createNormalizer } from "@zag-js/types"
import { createSpread } from "../../angular/src/lib/spread"
import { kinds, type Attrs, type Kind } from "./kinds"

const normalize = createNormalizer((props) => props as Attrs)

interface Part {
  el: HTMLElement
  name: string
  props: Attrs
  spread: (attrs: Attrs) => void
  attached: boolean
}

let count = 0

export class Machine {
  private readonly kind: Kind
  private readonly id = `wabi-${count++}`
  private readonly parts = new Map<Element, Part>()
  private readonly children = new Set<Machine>()
  private moved: ChildNode[] = []
  private props: Attrs = {}
  private machineProps: Attrs = {}
  private vanilla?: VanillaMachine<any>
  private stopped = false

  constructor(kind: string, private readonly emit: (name: string, value: unknown) => void, readonly parent?: Machine) {
    this.kind = kinds[kind]!
  }

  get service() { return this.vanilla!.service }
  get api(): any { return this.kind.connect(this.service, normalize) }
  /** The element of a part, for the few parts that read from another one. */
  find(name: string) { return [...this.parts.values()].find((part) => part.name === name)?.el }

  /** Adds an element, or changes the props of one. */
  part(el: HTMLElement, name: string, props: Attrs) {
    const known = this.parts.get(el)
    if (known) known.props = props
    else this.parts.set(el, { el, name, props, spread: createSpread(el), attached: false })
    if (this.vanilla) this.render()
  }

  /** The first call starts the machine: by then every element is on the page. */
  update(props: Attrs) {
    if (this.stopped) return
    this.props = props
    this.machineProps = {
      id: this.id,
      ...this.kind.props(props, (name, value) => { if (!this.stopped) this.emit(name, value) }),
    }
    if (!this.vanilla) return this.start()
    this.vanilla.notify()
    this.kind.sync?.(this.api, props, this.service)
  }

  private start() {
    this.vanilla = new VanillaMachine(this.kind.machine, () => this.machineProps)
    if (this.props.portal !== false) {
      const anchor = this.find("portal")
      this.moved = [...(anchor?.children ?? [])]
      document.body.append(...this.moved)
    }
    this.render()
    this.vanilla.subscribe(() => this.render())
    this.vanilla.start()
    this.render()
    if (this.parent) {
      this.parent.children.add(this)
      this.parent.api.setChild(this.service)
      this.api.setParent(this.parent.service)
    }
  }

  private render() {
    if (this.stopped) return
    const { api } = this
    for (const part of this.parts.values()) {
      if (part.el.isConnected) part.attached = true
      else if (part.attached) {
        this.parts.delete(part.el)
        continue
      }
      const attrs = this.kind.parts[part.name]?.(api, part.props, this, part.el)
      if (attrs) part.spread(attrs)
    }
    for (const child of this.children) child.render()
  }

  stop() {
    this.stopped = true
    this.parent?.children.delete(this)
    this.vanilla?.stop()
    for (const node of this.moved) node.remove()
    this.parts.clear()
  }
}
