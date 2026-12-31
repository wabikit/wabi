import { ChangeDetectionStrategy, Component } from "@angular/core"
import {
  WabiSidebar, WabiSidebarCollapsibleGroup, WabiSidebarContent, WabiSidebarGroup, WabiSidebarGroupLabel, WabiSidebarHeader, WabiSidebarInput,
  WabiSidebarInset, WabiSidebarMenu, WabiSidebarMenuBadge, WabiSidebarMenuButton, WabiSidebarMenuCollapsible, WabiSidebarMenuItem,
  WabiSidebarMenuSkeleton, WabiSidebarMenuSub, WabiSidebarMenuSubButton, WabiSidebarMenuSubItem, WabiSidebarProvider, WabiSidebarRail,
  WabiSidebarTrigger,
} from "@wabikit/angular"

@Component({
  selector: "[pageSidebar]",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WabiSidebar, WabiSidebarCollapsibleGroup, WabiSidebarContent, WabiSidebarGroup, WabiSidebarGroupLabel, WabiSidebarHeader, WabiSidebarInput,
    WabiSidebarInset, WabiSidebarMenu, WabiSidebarMenuBadge, WabiSidebarMenuButton, WabiSidebarMenuCollapsible, WabiSidebarMenuItem,
    WabiSidebarMenuSkeleton, WabiSidebarMenuSub, WabiSidebarMenuSubButton, WabiSidebarMenuSubItem, WabiSidebarProvider, WabiSidebarRail,
    WabiSidebarTrigger,
  ],
  host: { class: "contents" },
  templateUrl: "./sidebar.html",
})
export class Sidebar {
}
