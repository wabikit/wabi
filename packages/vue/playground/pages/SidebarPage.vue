<script setup lang="ts">
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuBadge,
  SidebarMenuButton, SidebarMenuCollapsible, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton,
  SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarTrigger,
} from "../../src"
</script>

<template>
  <SidebarProvider>
    <Sidebar>
      <SidebarHeader><SidebarInput /></SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>App</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem><SidebarMenuButton href="#home" active tooltip="Home"><b aria-hidden="true">H</b><span>Home</span></SidebarMenuButton><SidebarMenuBadge>3</SidebarMenuBadge></SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuCollapsible label="Settings">
                <SidebarMenuSub><SidebarMenuSubItem><SidebarMenuSubButton href="#team">Team</SidebarMenuSubButton></SidebarMenuSubItem></SidebarMenuSub>
              </SidebarMenuCollapsible>
            </SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuSkeleton /></SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup collapsible label="Projects"><a href="#p" class="px-2 text-sm">Wabi</a></SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
    <SidebarInset class="p-6"><SidebarTrigger /><h1 class="text-2xl font-semibold">Wabi for Vue</h1><input aria-label="Notes" class="border" /></SidebarInset>
  </SidebarProvider>
</template>
