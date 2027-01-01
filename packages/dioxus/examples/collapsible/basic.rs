use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        Collapsible { class: "max-w-sm",
            CollapsibleTrigger { "Order details" }
            CollapsibleContent { "Two items, shipped on Monday." }
        }
    }
}
