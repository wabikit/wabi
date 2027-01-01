use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let email = use_signal(String::new);

    rsx! {
        div { class: "grid w-full max-w-sm gap-2",
            Label { r#for: "email", "Email" }
            Input {
                value: email,
                id: "email",
                r#type: "email",
                placeholder: "you@example.com",
            }
        }
    }
}
