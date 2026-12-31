import { Component } from "@angular/core"
import {
  WabiContextMenu, WabiContextMenuContent, WabiContextMenuItem, WabiContextMenuSeparator,
  WabiContextMenuShortcut, WabiContextMenuTrigger,
} from "@wabikit/angular"

@Component({
  selector: "context-menu-example",
  imports: [
    WabiContextMenu, WabiContextMenuContent, WabiContextMenuItem, WabiContextMenuSeparator,
    WabiContextMenuShortcut, WabiContextMenuTrigger,
  ],
  template: `
    <div wabiContextMenu>
      <div wabiContextMenuTrigger class="grid h-32 max-w-sm place-items-center rounded-md border border-dashed text-sm">
        Right-click here
      </div>
      <div wabiContextMenuContent>
        <div wabiContextMenuItem value="copy">Copy <span wabiContextMenuShortcut>⌘C</span></div>
        <div wabiContextMenuItem value="paste">Paste</div>
        <div wabiContextMenuSeparator></div>
        <div wabiContextMenuItem value="rename">Rename</div>
      </div>
    </div>
  `,
})
export default class ContextMenuExample {}
