import { Component, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import {
  WabiButton, WabiForm, WabiFormDescription, WabiFormField, WabiFormLabel, WabiFormMessage,
  WabiInput,
} from "@wabikit/angular"

@Component({
  selector: "form-example",
  imports: [
    FormsModule, WabiButton, WabiForm, WabiFormDescription, WabiFormField, WabiFormLabel,
    WabiFormMessage, WabiInput,
  ],
  template: `
    <form wabiForm class="max-w-sm" (ngSubmit)="submit()">
      <div wabiFormField>
        <label wabiFormLabel for="signup-email">Email</label>
        <input
          wabiInput
          id="signup-email"
          [(ngModel)]="email"
          name="email"
          type="email"
          [invalid]="error() !== ''"
          aria-describedby="signup-help signup-error"
        />
        <p wabiFormDescription id="signup-help">We only write about your account.</p>
        <p wabiFormMessage id="signup-error" [text]="error()"></p>
      </div>
      <button wabiButton type="submit">Create account</button>
    </form>
  `,
})
export default class FormExample {
  readonly email = signal("")
  readonly error = signal("")

  submit() {
    this.error.set(this.email().includes("@") ? "" : "Write an email address with an @.")
  }
}
