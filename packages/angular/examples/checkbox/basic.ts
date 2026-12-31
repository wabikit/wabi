import { Component, signal } from "@angular/core"
import { WabiCheckbox } from "@wabikit/angular"

@Component({
  selector: "checkbox-example",
  imports: [WabiCheckbox],
  template: `
    <label wabiCheckbox [(checked)]="terms" name="terms">Accept the terms</label>
  `,
})
export default class CheckboxExample {
  readonly terms = signal(false)
}
