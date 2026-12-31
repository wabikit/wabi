import { Component, signal } from "@angular/core"
import { WabiInputOTP } from "@wabikit/angular"

@Component({
  selector: "input-otp-example",
  imports: [WabiInputOTP],
  template: `
    <div wabiInputOTP [(value)]="code" name="code" [length]="6" aria-label="Verification code"></div>
  `,
})
export default class InputOtpExample {
  readonly code = signal("")
}
