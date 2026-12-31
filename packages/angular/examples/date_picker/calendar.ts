import { Component, signal } from "@angular/core"
import { WabiCalendar } from "@wabikit/angular"

@Component({
  selector: "date-picker-calendar-example",
  imports: [WabiCalendar],
  template: `
    <div wabiCalendar [(value)]="day" name="day" class="w-fit"></div>
  `,
})
export default class DatePickerCalendarExample {
  readonly day = signal("2026-06-15")
}
