use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "flex flex-wrap items-center gap-3",
            Button { size: ButtonSize::Sm, "Small" }
            Button { "Medium" }
            Button { size: ButtonSize::Lg, "Large" }
            Button { size: ButtonSize::Icon, aria_label: "Add", "+" }
            Button { disabled: true, "Disabled" }
        }
    }
}
