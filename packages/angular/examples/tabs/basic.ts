import { Component, signal } from "@angular/core"
import { WabiTabs, WabiTabsContent, WabiTabsList, WabiTabsTrigger } from "@wabikit/angular"

@Component({
  selector: "tabs-example",
  imports: [WabiTabs, WabiTabsContent, WabiTabsList, WabiTabsTrigger],
  template: `
    <div wabiTabs [(value)]="tab" class="max-w-md">
      <div wabiTabsList aria-label="Settings">
        <button wabiTabsTrigger value="account">Account</button>
        <button wabiTabsTrigger value="password">Password</button>
      </div>
      <div wabiTabsContent value="account">Change your name and email.</div>
      <div wabiTabsContent value="password">Choose a new password.</div>
    </div>
  `,
})
export default class TabsExample {
  readonly tab = signal("account")
}
