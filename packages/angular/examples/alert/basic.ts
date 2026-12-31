import { Component } from "@angular/core"
import { WabiAlert, WabiAlertDescription, WabiAlertTitle } from "@wabikit/angular"

@Component({
  selector: "alert-example",
  imports: [WabiAlert, WabiAlertDescription, WabiAlertTitle],
  template: `
    <div class="grid max-w-lg gap-4">
      <div wabiAlert>
        <h3 wabiAlertTitle>Update available</h3>
        <div wabiAlertDescription>Restart the app to use the new version.</div>
      </div>
      <div wabiAlert appearance="destructive">
        <h3 wabiAlertTitle>Payment failed</h3>
        <div wabiAlertDescription>Your card was declined. Try another one.</div>
      </div>
    </div>
  `,
})
export default class AlertExample {}
