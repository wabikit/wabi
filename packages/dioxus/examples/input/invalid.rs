use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let email = use_signal(|| "ada@".to_string());
    let valid = matches!(email.read().split_once('@'), Some((name, host)) if !name.is_empty() && !host.is_empty());

    rsx! {
        Input {
            value: email,
            invalid: !valid,
            class: "max-w-sm",
            aria_label: "Email",
        }
    }
}
