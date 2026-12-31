import { Component, signal } from "@angular/core"
import { WabiDatePicker } from "@wabikit/angular"

@Component({
  selector: "date-picker-range-example",
  imports: [WabiDatePicker],
  template: `
    <div
      wabiDatePicker
      [(value)]="stay"
      name="stay"
      aria-label="Stay"
      selectionMode="range"
      placeholder="Arrival to departure"
      class="w-72"
    ></div>
  `,
})
export default class DatePickerRangeExample {
  readonly stay = signal<string[]>([])
}
