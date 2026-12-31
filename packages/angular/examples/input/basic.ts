import { Component, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { WabiInput, WabiLabel } from "@wabikit/angular"

@Component({
  selector: "input-example",
  imports: [FormsModule, WabiInput, WabiLabel],
  template: `
    <div class="grid w-full max-w-sm gap-2">
      <label wabiLabel for="email">Email</label>
      <input wabiInput id="email" [(ngModel)]="email" type="email" placeholder="you@example.com" />
    </div>
  `,
})
export default class InputExample {
  readonly email = signal("")
}
