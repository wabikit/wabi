import { Component, signal } from "@angular/core"
import {
  WabiButton, WabiDropdownMenu, WabiDropdownMenuCheckboxItem, WabiDropdownMenuContent,
  WabiDropdownMenuRadioGroup, WabiDropdownMenuRadioItem, WabiDropdownMenuSeparator,
  WabiDropdownMenuTrigger,
} from "@wabikit/angular"

@Component({
  selector: "dropdown-menu-checkbox-and-radio-example",
  imports: [
    WabiButton, WabiDropdownMenu, WabiDropdownMenuCheckboxItem, WabiDropdownMenuContent,
    WabiDropdownMenuRadioGroup, WabiDropdownMenuRadioItem, WabiDropdownMenuSeparator,
    WabiDropdownMenuTrigger,
  ],
  template: `
    <div wabiDropdownMenu>
      <button wabiDropdownMenuTrigger wabiButton appearance="outline">View</button>
      <div wabiDropdownMenuContent>
        <div wabiDropdownMenuCheckboxItem [(checked)]="grid" value="grid">Show grid</div>
        <div wabiDropdownMenuSeparator></div>
        <div wabiDropdownMenuRadioGroup [(value)]="order" aria-label="Order">
          <div wabiDropdownMenuRadioItem value="name">By name</div>
          <div wabiDropdownMenuRadioItem value="date">By date</div>
        </div>
      </div>
    </div>
  `,
})
export default class DropdownMenuCheckboxAndRadioExample {
  readonly grid = signal(true)
  readonly order = signal<"name" | "date">("name")
}
