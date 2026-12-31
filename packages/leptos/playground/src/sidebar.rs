use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn SidebarPage() -> impl IntoView {
    view! {
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <SidebarInput />
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>"App"</SidebarGroupLabel>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton href="#home" active=true tooltip="Home">
                                    <b aria-hidden="true">"H"</b>
                                    <span>"Home"</span>
                                </SidebarMenuButton>
                                <SidebarMenuBadge>"3"</SidebarMenuBadge>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuCollapsible label="Settings" icon=|| view! { <b aria-hidden="true">"S"</b> }>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuSubButton href="#team">"Team"</SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </SidebarMenuCollapsible>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuSkeleton />
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
                    <SidebarCollapsibleGroup label="Projects">
                        <a href="#p" class="px-2 text-sm">
                            "Wabi"
                        </a>
                    </SidebarCollapsibleGroup>
                </SidebarContent>
                <SidebarRail />
            </Sidebar>
            <SidebarInset class="p-6">
                <SidebarTrigger />
                <h1 class="text-2xl font-semibold">"Wabi for Leptos"</h1>
                <input aria-label="Notes" class="border" />
            </SidebarInset>
        </SidebarProvider>
    }
}
