use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        Drawer {
            DrawerTrigger { appearance: ButtonAppearance::Outline, "Open filters" }
            DrawerContent { side: DrawerSide::Right,
                DrawerHeader {
                    DrawerTitle { "Filters" }
                    DrawerDescription { "Narrow down the list." }
                }
                DrawerFooter {
                    DrawerClose { "Done" }
                }
            }
        }
    }
}
