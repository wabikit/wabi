import * as splitter from "@zag-js/splitter"
import { afterNextRender, DestroyRef, Directive, inject, input, model } from "@angular/core"
import { recipes } from "../generated/recipes"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const r = recipes.splitter

/** Fills its parent: set the size there. */
@Directive({ selector: "[wabiSplitter]" })
export class WabiSplitter extends Part {
  readonly id = input<string>()
  readonly panels = input.required<splitter.PanelData[]>()
  readonly orientation = input<"horizontal" | "vertical">("horizontal")
  /** Percentages. Use [(size)]; equal parts when empty. */
  readonly size = model<number[]>([])
  private readonly zag = injectZag(splitter.machine, splitter.connect, () => ({
    id: this.id(), panels: this.panels(), orientation: this.orientation(),
    size: this.size().length ? this.size() : undefined,
    onResize: ({ size }) => this.size.set(size),
  }))
  /** @internal */
  readonly api = this.zag.api

  constructor() {
    super()
    let observer: IntersectionObserver | undefined
    inject(DestroyRef).onDestroy(() => observer?.disconnect())
    // Zag cannot size panels while hidden (inside a closed tab, say); measure once visible.
    afterNextRender({
      read: () => {
        observer = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return
          this.zag.service.send({ type: "ROOT.RESIZE" })
          if (this.zag.service.context.get("size").length > 0) observer?.disconnect()
        })
        observer.observe(this.element)
      },
    })
  }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiSplitterPanel]" })
export class WabiSplitterPanel extends Part {
  readonly id = input.required<string>()
  private readonly root = injectRoot(WabiSplitter, "wabiSplitter")
  protected override recipe() { return r.panel }
  protected override attrs() { return this.root.api().getPanelProps({ id: this.id() }) }
}
/** `id` joins the panels at each side: "left:right". */
@Directive({ selector: "[wabiSplitterResizeTrigger]" })
export class WabiSplitterResizeTrigger extends Part {
  readonly id = input.required<string>()
  readonly ariaLabel = input<string | undefined>(undefined, { alias: "aria-label" })
  private readonly root = injectRoot(WabiSplitter, "wabiSplitter")
  protected override recipe() { return r.resize_trigger }
  protected override attrs() { return ({ ...this.root.api().getResizeTriggerProps({ id: this.id() as splitter.ResizeTriggerId }), "aria-label": this.ariaLabel() ?? "Resize panels" }) }
}
