import { Component, signal } from "@angular/core"
import {
  WabiButton, WabiDropdownMenu, WabiDropdownMenuContent, WabiDropdownMenuItem,
  WabiDropdownMenuLabel, WabiDropdownMenuSeparator, WabiDropdownMenuShortcut,
  WabiDropdownMenuSub, WabiDropdownMenuSubContent, WabiDropdownMenuSubTrigger,
  WabiDropdownMenuTrigger,
} from "@wabikit/angular"

@Component({
  selector: "dropdown-menu-example",
  imports: [
    WabiButton, WabiDropdownMenu, WabiDropdownMenuContent, WabiDropdownMenuItem,
    WabiDropdownMenuLabel, WabiDropdownMenuSeparator, WabiDropdownMenuShortcut,
    WabiDropdownMenuSub, WabiDropdownMenuSubContent, WabiDropdownMenuSubTrigger,
    WabiDropdownMenuTrigger,
  ],
  template: `
    <div wabiDropdownMenu (selected)="last.set($event)">
      <button wabiDropdownMenuTrigger wabiButton appearance="outline">Actions</button>
      <div wabiDropdownMenuContent>
        <div wabiDropdownMenuLabel>File</div>
        <div wabiDropdownMenuItem value="edit">Edit <span wabiDropdownMenuShortcut>⌘E</span></div>
        <div wabiDropdownMenuItem value="duplicate">Duplicate</div>
        <div wabiDropdownMenuSub>
          <div wabiDropdownMenuSubTrigger>Share</div>
          <div wabiDropdownMenuSubContent>
            <div wabiDropdownMenuItem value="email">Email</div>
            <div wabiDropdownMenuItem value="link">Copy link</div>
          </div>
        </div>
        <div wabiDropdownMenuSeparator></div>
        <div wabiDropdownMenuItem value="delete" disabled>Delete</div>
      </div>
    </div>
    <p class="mt-4 text-sm text-muted-foreground">Last action: {{ last() }}</p>
  `,
})
export default class DropdownMenuExample {
  readonly last = signal("nothing yet")
}
