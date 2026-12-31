use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        // The box around it is only for this page: a sidebar normally fills the window.
        <div class="h-80 transform-gpu overflow-hidden rounded-md border border-border">
            <SidebarProvider persist_key="docs-leptos-sidebar" class="h-full min-h-0">
                <Sidebar class="h-full">
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel>"Workspace"</SidebarGroupLabel>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton href="#" active=true tooltip="Inbox">
                                        <b aria-hidden="true">"I"</b>
                                        <span>"Inbox"</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuBadge>"3"</SidebarMenuBadge>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton href="#" tooltip="Projects">
                                        <b aria-hidden="true">"P"</b>
                                        <span>"Projects"</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroup>
                    </SidebarContent>
                </Sidebar>
                <SidebarInset class="min-h-0 p-4">
                    <SidebarTrigger />
                    <p class="mt-4 text-sm">"Your page goes here."</p>
                </SidebarInset>
            </SidebarProvider>
        </div>
    }
}
