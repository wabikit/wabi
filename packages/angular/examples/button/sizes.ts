import { Component } from "@angular/core"
import { WabiButton } from "@wabikit/angular"

@Component({
  selector: "button-sizes-example",
  imports: [WabiButton],
  template: `
    <div class="flex flex-wrap items-center gap-3">
      <button wabiButton size="sm">Small</button>
      <button wabiButton>Medium</button>
      <button wabiButton size="lg">Large</button>
      <button wabiButton size="icon" aria-label="Add">+</button>
      <button wabiButton disabled>Disabled</button>
    </div>
  `,
})
export default class ButtonSizesExample {}
