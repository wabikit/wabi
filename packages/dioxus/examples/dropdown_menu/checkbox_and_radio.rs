use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let grid = use_signal(|| true);
    let order = use_signal(|| "name".to_string());

    rsx! {
        DropdownMenu {
            DropdownMenuTrigger { appearance: ButtonAppearance::Outline, "View" }
            DropdownMenuContent {
                DropdownMenuCheckboxItem { value: "grid", checked: grid, "Show grid" }
                DropdownMenuSeparator {}
                DropdownMenuRadioGroup { value: order, aria_label: "Order",
                    DropdownMenuRadioItem { value: "name", "By name" }
                    DropdownMenuRadioItem { value: "date", "By date" }
                }
            }
        }
    }
}
