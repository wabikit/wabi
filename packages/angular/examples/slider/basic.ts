import { Component, signal } from "@angular/core"
import {
  WabiSlider, WabiSliderControl, WabiSliderLabel, WabiSliderRange, WabiSliderThumb,
  WabiSliderTrack,
} from "@wabikit/angular"

@Component({
  selector: "slider-example",
  imports: [
    WabiSlider, WabiSliderControl, WabiSliderLabel, WabiSliderRange, WabiSliderThumb,
    WabiSliderTrack,
  ],
  template: `
    <div wabiSlider [(value)]="volume" name="volume" class="max-w-sm">
      <label wabiSliderLabel>Volume: {{ volume() }}</label>
      <div wabiSliderControl [marks]="[0, { value: 50, label: 'Half' }, 100]">
        <div wabiSliderTrack><div wabiSliderRange></div></div>
        <span wabiSliderThumb></span>
      </div>
    </div>
  `,
})
export default class SliderExample {
  readonly volume = signal(40)
}
