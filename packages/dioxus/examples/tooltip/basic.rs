use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        Tooltip { open_delay: 200,
            TooltipTrigger { appearance: ButtonAppearance::Outline, "Export" }
            TooltipContent { "Downloads a CSV file" }
        }
    }
}
