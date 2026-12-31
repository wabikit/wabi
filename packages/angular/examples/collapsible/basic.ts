import { Component } from "@angular/core"
import { WabiCollapsible, WabiCollapsibleContent, WabiCollapsibleTrigger } from "@wabikit/angular"

@Component({
  selector: "collapsible-example",
  imports: [WabiCollapsible, WabiCollapsibleContent, WabiCollapsibleTrigger],
  template: `
    <div wabiCollapsible class="max-w-sm">
      <button wabiCollapsibleTrigger>Order details</button>
      <div wabiCollapsibleContent>Two items, shipped on Monday.</div>
    </div>
  `,
})
export default class CollapsibleExample {}
