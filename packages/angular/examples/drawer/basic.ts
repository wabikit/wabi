import { Component } from "@angular/core"
import {
  WabiButton, WabiDrawer, WabiDrawerClose, WabiDrawerContent, WabiDrawerDescription,
  WabiDrawerFooter, WabiDrawerHeader, WabiDrawerTitle, WabiDrawerTrigger,
} from "@wabikit/angular"

@Component({
  selector: "drawer-example",
  imports: [
    WabiButton, WabiDrawer, WabiDrawerClose, WabiDrawerContent, WabiDrawerDescription,
    WabiDrawerFooter, WabiDrawerHeader, WabiDrawerTitle, WabiDrawerTrigger,
  ],
  template: `
    <div wabiDrawer>
      <button wabiDrawerTrigger wabiButton appearance="outline">Open filters</button>
      <div wabiDrawerContent side="right">
        <div wabiDrawerHeader>
          <h2 wabiDrawerTitle>Filters</h2>
          <p wabiDrawerDescription>Narrow down the list.</p>
        </div>
        <div wabiDrawerFooter>
          <button wabiDrawerClose>Done</button>
        </div>
      </div>
    </div>
  `,
})
export default class DrawerExample {}
