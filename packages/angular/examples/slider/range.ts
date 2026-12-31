import { Component, signal } from "@angular/core"
import {
  WabiSlider, WabiSliderControl, WabiSliderLabel, WabiSliderRange, WabiSliderThumb,
  WabiSliderTrack,
} from "@wabikit/angular"

@Component({
  selector: "slider-range-example",
  imports: [
    WabiSlider, WabiSliderControl, WabiSliderLabel, WabiSliderRange, WabiSliderThumb,
    WabiSliderTrack,
  ],
  template: `
    <div wabiSlider [(value)]="price" name="price" class="max-w-sm">
      <label wabiSliderLabel>Price: {{ price()[0] }} to {{ price()[1] }}</label>
      <div wabiSliderControl>
        <div wabiSliderTrack><div wabiSliderRange></div></div>
        <span wabiSliderThumb [index]="0" aria-label="Lowest price"></span>
        <span wabiSliderThumb [index]="1" aria-label="Highest price"></span>
      </div>
    </div>
  `,
})
export default class SliderRangeExample {
  readonly price = signal([20, 80])
}
