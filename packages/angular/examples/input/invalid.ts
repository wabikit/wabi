import { Component, computed, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { WabiInput } from "@wabikit/angular"

@Component({
  selector: "input-invalid-example",
  imports: [FormsModule, WabiInput],
  template: `
    <input wabiInput [(ngModel)]="email" class="max-w-sm" aria-label="Email" [invalid]="!valid()" />
  `,
})
export default class InputInvalidExample {
  readonly email = signal("ada@")
  readonly valid = computed(() => /.+@.+/.test(this.email()))
}
