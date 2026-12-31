import { Component } from "@angular/core"
import {
  WabiNavigationMenu, WabiNavigationMenuContent, WabiNavigationMenuItem, WabiNavigationMenuLink,
  WabiNavigationMenuList, WabiNavigationMenuTrigger,
} from "@wabikit/angular"

@Component({
  selector: "navigation-menu-example",
  imports: [
    WabiNavigationMenu, WabiNavigationMenuContent, WabiNavigationMenuItem,
    WabiNavigationMenuLink, WabiNavigationMenuList, WabiNavigationMenuTrigger,
  ],
  template: `
    <nav wabiNavigationMenu aria-label="Main">
      <ul wabiNavigationMenuList>
        <li wabiNavigationMenuItem value="products">
          <button wabiNavigationMenuTrigger>Products</button>
          <div wabiNavigationMenuContent>
            <a wabiNavigationMenuLink href="#">Editor</a>
            <a wabiNavigationMenuLink href="#">Calendar</a>
          </div>
        </li>
        <li wabiNavigationMenuItem value="company">
          <button wabiNavigationMenuTrigger>Company</button>
          <div wabiNavigationMenuContent>
            <a wabiNavigationMenuLink href="#">About us</a>
          </div>
        </li>
      </ul>
    </nav>
  `,
})
export default class NavigationMenuExample {}
