import { Component, signal } from "@angular/core"
import { WabiNumberInput } from "@wabikit/angular"

@Component({
  selector: "number-input-example",
  imports: [WabiNumberInput],
  template: `
    <div wabiNumberInput [(value)]="seats" name="seats" aria-label="Seats" [min]="1" [max]="20" class="w-40"></div>
  `,
})
export default class NumberInputExample {
  readonly seats = signal<number | null>(4)
}
