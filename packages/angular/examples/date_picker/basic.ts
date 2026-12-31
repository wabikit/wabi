import { Component, signal } from "@angular/core"
import { WabiDatePicker } from "@wabikit/angular"

@Component({
  selector: "date-picker-example",
  imports: [WabiDatePicker],
  template: `
    <div wabiDatePicker [(value)]="day" name="day" aria-label="Day" placeholder="Choose a day" class="w-72"></div>
  `,
})
export default class DatePickerExample {
  readonly day = signal("")
}
