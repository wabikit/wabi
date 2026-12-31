import { Component, signal } from "@angular/core"
import { WabiNumberInput } from "@wabikit/angular"

@Component({
  selector: "number-input-currency-example",
  imports: [WabiNumberInput],
  template: `
    <div
      wabiNumberInput
      [(value)]="price"
      name="price"
      aria-label="Price"
      format="currency"
      currency="USD"
      [step]="0.5"
      [min]="0"
      class="w-40"
    ></div>
  `,
})
export default class NumberInputCurrencyExample {
  readonly price = signal<number | null>(12.5)
}
