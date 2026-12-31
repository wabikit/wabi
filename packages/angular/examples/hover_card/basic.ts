import { Component } from "@angular/core"
import { WabiHoverCard, WabiHoverCardContent, WabiHoverCardTrigger } from "@wabikit/angular"

@Component({
  selector: "hover-card-example",
  imports: [WabiHoverCard, WabiHoverCardContent, WabiHoverCardTrigger],
  template: `
    <div class="text-sm">
      Written by
      <span wabiHoverCard [openDelay]="200">
        <button wabiHoverCardTrigger class="font-medium underline">Ada Lovelace</button>
        <div wabiHoverCardContent>Mathematician. Wrote the first published program.</div>
      </span>
    </div>
  `,
})
export default class HoverCardExample {}
