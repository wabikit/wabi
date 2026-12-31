import { Component } from "@angular/core"
import { WabiInput, WabiLabel } from "@wabikit/angular"

@Component({
  selector: "label-example",
  imports: [WabiInput, WabiLabel],
  template: `
    <div class="grid w-full max-w-sm gap-2">
      <label wabiLabel for="username">Username</label>
      <input wabiInput id="username" />
    </div>
  `,
})
export default class LabelExample {}
