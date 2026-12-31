import { Component } from "@angular/core"
import { WabiButton } from "@wabikit/angular"

@Component({
  selector: "button-example",
  imports: [WabiButton],
  template: `
    <div class="flex flex-wrap items-center gap-3">
      <button wabiButton>Primary</button>
      <button wabiButton appearance="secondary">Secondary</button>
      <button wabiButton appearance="outline">Outline</button>
      <button wabiButton appearance="ghost">Ghost</button>
      <button wabiButton appearance="destructive">Destructive</button>
      <button wabiButton appearance="link">Link</button>
    </div>
  `,
})
export default class ButtonExample {}
