use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        NavigationMenu { aria_label: "Main",
            NavigationMenuList {
                NavigationMenuItem { value: "products",
                    NavigationMenuTrigger { "Products" }
                    NavigationMenuContent {
                        NavigationMenuLink { href: "#", "Editor" }
                        NavigationMenuLink { href: "#", "Calendar" }
                    }
                }
                NavigationMenuItem { value: "company",
                    NavigationMenuTrigger { "Company" }
                    NavigationMenuContent {
                        NavigationMenuLink { href: "#", "About us" }
                    }
                }
            }
        }
    }
}
