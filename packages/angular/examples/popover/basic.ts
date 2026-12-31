import { Component } from "@angular/core"
import {
  WabiButton, WabiInput, WabiLabel, WabiPopover, WabiPopoverClose, WabiPopoverContent,
  WabiPopoverTrigger,
} from "@wabikit/angular"

@Component({
  selector: "popover-example",
  imports: [
    WabiButton, WabiInput, WabiLabel, WabiPopover, WabiPopoverClose, WabiPopoverContent,
    WabiPopoverTrigger,
  ],
  template: `
    <div wabiPopover>
      <button wabiPopoverTrigger wabiButton appearance="outline">Rename</button>
      <div wabiPopoverContent aria-label="Rename file" class="grid gap-3">
        <label wabiLabel for="file-name">File name</label>
        <input wabiInput id="file-name" value="report.pdf" />
        <button wabiPopoverClose>Save</button>
      </div>
    </div>
  `,
})
export default class PopoverExample {}
