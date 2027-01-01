use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        // The box around it is only for this page: a sidebar normally fills the window.
        div { class: "h-80 transform-gpu overflow-hidden rounded-md border border-border",
            SidebarProvider { persist_key: "docs-dioxus-sidebar", class: "h-full min-h-0",
                Sidebar { class: "h-full",
                    SidebarContent {
                        SidebarGroup {
                            SidebarGroupLabel { "Workspace" }
                            SidebarMenu {
                                SidebarMenuItem {
                                    SidebarMenuButton {
                                        href: "#",
                                        active: true,
                                        tooltip: "Inbox",
                                        b { "aria-hidden": "true", "I" }
                                        span { "Inbox" }
                                    }
                                    SidebarMenuBadge { "3" }
                                }
                                SidebarMenuItem {
                                    SidebarMenuButton { href: "#", tooltip: "Projects",
                                        b { "aria-hidden": "true", "P" }
                                        span { "Projects" }
                                    }
                                }
                            }
                        }
                    }
                }
                SidebarInset { class: "min-h-0 p-4",
                    SidebarTrigger {}
                    p { class: "mt-4 text-sm", "Your page goes here." }
                }
            }
        }
    }
}
