use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let code = use_signal(String::new);

    rsx! {
        InputOtp {
            value: code,
            name: "code",
            length: 6,
            aria_label: "Verification code",
        }
    }
}
