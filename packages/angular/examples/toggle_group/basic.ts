import { Component, signal } from "@angular/core"
import { WabiToggleGroup, WabiToggleGroupItem } from "@wabikit/angular"

@Component({
  selector: "toggle-group-example",
  imports: [WabiToggleGroup, WabiToggleGroupItem],
  template: `
    <div class="flex flex-wrap gap-6">
      <div wabiToggleGroup [(value)]="align" name="align" aria-label="Alignment">
        <button wabiToggleGroupItem value="left">Left</button>
        <button wabiToggleGroupItem value="center">Center</button>
        <button wabiToggleGroupItem value="right">Right</button>
      </div>
      <div wabiToggleGroup [(value)]="styles" multiple aria-label="Text style">
        <button wabiToggleGroupItem value="bold">Bold</button>
        <button wabiToggleGroupItem value="italic">Italic</button>
      </div>
    </div>
  `,
})
export default class ToggleGroupExample {
  readonly align = signal(["left"])
  readonly styles = signal(["bold"])
}
