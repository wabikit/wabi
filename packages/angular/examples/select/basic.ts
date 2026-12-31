import { Component, signal } from "@angular/core"
import {
  WabiSelect, WabiSelectContent, WabiSelectItem, WabiSelectTrigger, WabiSelectValue,
} from "@wabikit/angular"

@Component({
  selector: "select-example",
  imports: [WabiSelect, WabiSelectContent, WabiSelectItem, WabiSelectTrigger, WabiSelectValue],
  template: `
    <div wabiSelect [(value)]="fruit" [items]="fruits" name="fruit" placeholder="Choose a fruit" class="w-72">
      <button wabiSelectTrigger aria-label="Fruit"><span wabiSelectValue></span></button>
      <ul wabiSelectContent>
        @for (item of fruits; track item.value) {
          <li wabiSelectItem [value]="item.value"></li>
        }
      </ul>
    </div>
  `,
})
export default class SelectExample {
  readonly fruits = [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
    { value: "cherry", label: "Cherry", disabled: true },
  ]
  readonly fruit = signal("")
}
