import { Component, signal } from "@angular/core"
import { WabiToggle } from "@wabikit/angular"

@Component({
  selector: "toggle-example",
  imports: [WabiToggle],
  template: `
    <button wabiToggle [(pressed)]="bold" appearance="outline">Bold</button>
  `,
})
export default class ToggleExample {
  readonly bold = signal(false)
}
