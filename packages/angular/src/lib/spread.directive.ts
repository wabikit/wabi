import { Directive, effect, ElementRef, inject, input } from "@angular/core"
import { createSpread } from "./spread"
import type { Attrs } from "./zag"

/** Zag's props on an element inside a component's own template. */
@Directive({ selector: "[wabiSpread]" })
export class Spread {
  readonly wabiSpread = input.required<object>()

  constructor() {
    const spread = createSpread(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement)
    effect(() => spread(this.wabiSpread() as Attrs))
  }
}
