import { Component } from "@angular/core"
import {
  WabiSidebar, WabiSidebarContent, WabiSidebarGroup, WabiSidebarGroupLabel, WabiSidebarInset,
  WabiSidebarMenu, WabiSidebarMenuBadge, WabiSidebarMenuButton, WabiSidebarMenuItem,
  WabiSidebarProvider, WabiSidebarTrigger,
} from "@wabikit/angular"

@Component({
  selector: "sidebar-example",
  imports: [
    WabiSidebar, WabiSidebarContent, WabiSidebarGroup, WabiSidebarGroupLabel, WabiSidebarInset,
    WabiSidebarMenu, WabiSidebarMenuBadge, WabiSidebarMenuButton, WabiSidebarMenuItem,
    WabiSidebarProvider, WabiSidebarTrigger,
  ],
  template: `
    <!-- The box around it is only for this page: a sidebar normally fills the window. -->
    <div class="h-80 transform-gpu overflow-hidden rounded-md border border-border">
      <div wabiSidebarProvider persistKey="docs-angular-sidebar" class="h-full min-h-0">
        <aside wabiSidebar class="h-full">
          <div wabiSidebarContent>
            <div wabiSidebarGroup>
              <div wabiSidebarGroupLabel>Workspace</div>
              <ul wabiSidebarMenu>
                <li wabiSidebarMenuItem>
                  <a wabiSidebarMenuButton href="#" active tooltip="Inbox"><b aria-hidden="true">I</b><span>Inbox</span></a>
                  <span wabiSidebarMenuBadge>3</span>
                </li>
                <li wabiSidebarMenuItem>
                  <a wabiSidebarMenuButton href="#" tooltip="Projects"><b aria-hidden="true">P</b><span>Projects</span></a>
                </li>
              </ul>
            </div>
          </div>
        </aside>
        <div wabiSidebarInset class="min-h-0 p-4">
          <button wabiSidebarTrigger></button>
          <p class="mt-4 text-sm">Your page goes here.</p>
        </div>
      </div>
    </div>
  `,
})
export default class SidebarExample {}
