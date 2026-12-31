import { afterNextRender, booleanAttribute, DestroyRef, Directive, DOCUMENT, effect, inject, Injector, input, model, signal, untracked } from "@angular/core"
import { Part } from "./part"
import type { Recipe } from "./recipe"
import { createSpread } from "./spread"
import type { Attrs } from "./zag"

/** Shared by everything that opens. */
@Directive()
export abstract class OverlayRoot extends Part {
  readonly id = input<string>()
  /** Use [(open)]. */
  readonly open = model(false)
  /** Moves the content under <body>. Read once, when the content first renders. */
  readonly portal = input(true, { transform: booleanAttribute })

  close() { this.open.set(false) }
  protected override attrs(): object { return { id: this.id() } }
}

export interface Layer { recipe: Recipe; attrs: () => object }

/**
 * Visibility of overlays lives on data-state, not `hidden`: display:none would
 * cut the fade-out short. `inert` keeps closed content out of the tab order.
 */
export const visibility = (open: boolean) => ({ hidden: false, inert: !open, "data-state": open ? "open" : "closed" })

/**
 * Content that floats over the page. After the first render it moves, with its
 * backdrop and positioner, under <body>; until then it stays hidden in place,
 * so server-rendered markup hydrates untouched.
 */
@Directive()
export abstract class Overlay extends Part {
  protected abstract portal(): boolean
  protected abstract isOpen(): boolean
  protected abstract content(): object
  protected backdrop?: Layer
  protected positioner?: Layer

  private readonly mounted = signal(false)

  constructor() {
    super()
    const document = inject(DOCUMENT)
    const injector = inject(Injector)
    const layers: HTMLElement[] = []
    const layer = ({ recipe, attrs }: Layer, clickThrough = false) => {
      const el = document.createElement("div")
      const spread = createSpread(el)
      const sync = () => {
        const props = attrs() as Attrs
        // A closed positioner keeps its size and would swallow clicks meant for what it covers.
        const style = clickThrough && !this.isOpen() ? { ...props["style"], pointerEvents: "none" } : props["style"]
        spread({ ...props, style, hidden: false, class: recipe.base })
      }
      untracked(sync)
      effect(sync, { injector })
      layers.push(el)
      return el
    }

    afterNextRender({
      write: () => {
        const outer = this.positioner ? layer(this.positioner, true) : this.element
        const all = [...(this.backdrop ? [layer(this.backdrop)] : []), outer]
        if (this.portal()) document.body.append(...all)
        else this.element.before(...all.filter((el) => el !== this.element))
        if (outer !== this.element) outer.append(this.element)
        this.mounted.set(true)
        untracked(() => this.sync())
      },
    })
    // Angular only removes the nodes it finds under the destroyed view.
    inject(DestroyRef).onDestroy(() => {
      if (!this.mounted()) return
      for (const el of [...layers, this.element]) el.remove()
    })
  }

  protected override attrs(): object {
    return { ...this.content(), ...visibility(this.isOpen()), hidden: !this.mounted() }
  }
}
