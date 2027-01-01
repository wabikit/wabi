use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let terms = use_signal(|| false);

    rsx! {
        Checkbox { checked: terms, name: "terms", "Accept the terms" }
    }
}
