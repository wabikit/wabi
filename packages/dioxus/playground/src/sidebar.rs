use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn SidebarPage() -> Element {
    rsx! {
        SidebarProvider {
            Sidebar {
                SidebarHeader {
                    SidebarInput {}
                }
                SidebarContent {
                    SidebarGroup {
                        SidebarGroupLabel { "App" }
                        SidebarMenu {
                            SidebarMenuItem {
                                SidebarMenuButton { href: "#home", active: true, tooltip: "Home",
                                    b { "aria-hidden": "true", "H" }
                                    span { "Home" }
                                }
                                SidebarMenuBadge { "3" }
                            }
                            SidebarMenuItem {
                                SidebarMenuCollapsible { label: "Settings", icon: rsx! { b { "aria-hidden": "true", "S" } },
                                    SidebarMenuSub {
                                        SidebarMenuSubItem {
                                            SidebarMenuSubButton { href: "#team", "Team" }
                                        }
                                    }
                                }
                            }
                            SidebarMenuItem {
                                SidebarMenuSkeleton {}
                            }
                        }
                    }
                    SidebarCollapsibleGroup { label: "Projects",
                        a { href: "#p", class: "px-2 text-sm", "Wabi" }
                    }
                }
                SidebarRail {}
            }
            SidebarInset { class: "p-6",
                SidebarTrigger {}
                h1 { class: "text-2xl font-semibold", "Wabi for Dioxus" }
                input { aria_label: "Notes", class: "border" }
            }
        }
    }
}
