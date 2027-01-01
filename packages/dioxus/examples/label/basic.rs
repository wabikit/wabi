use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "grid w-full max-w-sm gap-2",
            Label { r#for: "username", "Username" }
            Input { id: "username" }
        }
    }
}
