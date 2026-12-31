import { Component } from "@angular/core"
import { WabiButton, WabiTooltip, WabiTooltipContent, WabiTooltipTrigger } from "@wabikit/angular"

@Component({
  selector: "tooltip-example",
  imports: [WabiButton, WabiTooltip, WabiTooltipContent, WabiTooltipTrigger],
  template: `
    <div wabiTooltip [openDelay]="200">
      <button wabiTooltipTrigger wabiButton appearance="outline">Export</button>
      <div wabiTooltipContent>Downloads a CSV file</div>
    </div>
  `,
})
export default class TooltipExample {}
