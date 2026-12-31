import * as carousel from "@zag-js/carousel"
import { afterNextRender, booleanAttribute, ChangeDetectionStrategy, Component, DestroyRef, Directive, inject, input, model, numberAttribute, signal } from "@angular/core"
import { recipes } from "../generated/recipes"
import { Icon } from "../lib/icons"
import { injectRoot, Part } from "../lib/part"
import { injectZag } from "../lib/zag"

const r = recipes.carousel

@Component({
  selector: "[wabiCarousel]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content /><span role="status" aria-atomic="true" class="sr-only">{{ announcement() }}</span>`,
})
export class WabiCarousel extends Part {
  readonly id = input<string>()
  readonly slideCount = input.required({ transform: numberAttribute })
  readonly slidesPerPage = input(1, { transform: numberAttribute })
  readonly slidesPerMove = input(1, { transform: numberAttribute })
  readonly loop = input(false, { transform: booleanAttribute })
  readonly autoplay = input(false, { transform: booleanAttribute })
  readonly orientation = input<"horizontal" | "vertical">("horizontal")
  /** Zero-based. Use [(page)]. */
  readonly page = model(0)
  protected readonly announcement = signal("")
  /** @internal */
  readonly api = injectZag(carousel.machine, carousel.connect, () => ({
    id: this.id(), slideCount: this.slideCount(), slidesPerPage: this.slidesPerPage(), slidesPerMove: this.slidesPerMove(),
    loop: this.loop(), orientation: this.orientation(), autoplay: this.autoplay(), page: this.page(),
    onPageChange: ({ page }) => {
      this.announcement.set(`Slide ${page + 1} of ${Math.ceil(this.slideCount() / this.slidesPerPage())}`)
      this.page.set(page)
    },
  })).api

  constructor() {
    super()
    let observer: IntersectionObserver | undefined
    inject(DestroyRef).onDestroy(() => observer?.disconnect())
    // Snap points measured while hidden (inside a closed tab, say) are all zero.
    afterNextRender({
      read: () => {
        observer = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) this.api().refresh() })
        observer.observe(this.element)
      },
    })
  }
  protected override recipe() { return r.root }
  protected override attrs() { return this.api().getRootProps() }
}
@Directive({ selector: "[wabiCarouselItemGroup]" })
export class WabiCarouselItemGroup extends Part {
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override recipe() { return r.item_group }
  protected override attrs() { return this.root.api().getItemGroupProps() }
}
@Directive({ selector: "[wabiCarouselItem]" })
export class WabiCarouselItem extends Part {
  readonly index = input.required({ transform: numberAttribute })
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override recipe() { return r.item }
  protected override attrs() { return this.root.api().getItemProps({ index: this.index() }) }
}
@Directive({ selector: "[wabiCarouselControl]" })
export class WabiCarouselControl extends Part {
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override recipe() { return r.control }
  protected override attrs() { return this.root.api().getControlProps() }
}
@Component({
  selector: "[wabiCarouselPrevTrigger]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `<ng-content><svg wabiIcon="chevronLeft" class="h-4 w-4"></svg></ng-content>`,
})
export class WabiCarouselPrevTrigger extends Part {
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override attrs() { return this.root.api().getPrevTriggerProps() }
  protected override recipe() { return r.prev_trigger }
}
@Component({
  selector: "[wabiCarouselNextTrigger]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `<ng-content><svg wabiIcon="chevronRight" class="h-4 w-4"></svg></ng-content>`,
})
export class WabiCarouselNextTrigger extends Part {
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override attrs() { return this.root.api().getNextTriggerProps() }
  protected override recipe() { return r.next_trigger }
}
@Directive({ selector: "[wabiCarouselIndicatorGroup]" })
export class WabiCarouselIndicatorGroup extends Part {
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override recipe() { return r.indicator_group }
  protected override attrs() { return this.root.api().getIndicatorGroupProps() }
}
@Directive({ selector: "[wabiCarouselIndicator]" })
export class WabiCarouselIndicator extends Part {
  readonly index = input.required({ transform: numberAttribute })
  private readonly root = injectRoot(WabiCarousel, "wabiCarousel")
  protected override recipe() { return r.indicator }
  protected override attrs() { return this.root.api().getIndicatorProps({ index: this.index() }) }
}
