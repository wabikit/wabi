import { Component, signal } from "@angular/core"
import { WabiSwitch } from "@wabikit/angular"

@Component({
  selector: "switch-example",
  imports: [WabiSwitch],
  template: `
    <label wabiSwitch [(checked)]="alerts" name="alerts">Email alerts</label>
  `,
})
export default class SwitchExample {
  readonly alerts = signal(true)
}
