import { Component, signal } from "@angular/core"
import {
  WabiCarousel, WabiCarouselControl, WabiCarouselIndicator, WabiCarouselIndicatorGroup,
  WabiCarouselItem, WabiCarouselItemGroup, WabiCarouselNextTrigger, WabiCarouselPrevTrigger,
} from "@wabikit/angular"

@Component({
  selector: "carousel-example",
  imports: [
    WabiCarousel, WabiCarouselControl, WabiCarouselIndicator, WabiCarouselIndicatorGroup,
    WabiCarouselItem, WabiCarouselItemGroup, WabiCarouselNextTrigger, WabiCarouselPrevTrigger,
  ],
  template: `
    <div wabiCarousel [(page)]="page" [slideCount]="3" aria-label="Photos" class="max-w-md">
      <div wabiCarouselItemGroup>
        @for (slide of slides; track slide) {
          <div wabiCarouselItem [index]="slide">
            <div class="grid h-40 place-items-center rounded-md bg-muted">Slide {{ slide + 1 }}</div>
          </div>
        }
      </div>
      <div wabiCarouselControl>
        <button wabiCarouselPrevTrigger></button>
        <div wabiCarouselIndicatorGroup>
          @for (slide of slides; track slide) {
            <button wabiCarouselIndicator [index]="slide"></button>
          }
        </div>
        <button wabiCarouselNextTrigger></button>
      </div>
    </div>
  `,
})
export default class CarouselExample {
  readonly slides = [0, 1, 2]
  readonly page = signal(0)
}
