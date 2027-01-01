use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let day = use_signal(|| "2026-06-15".to_string());

    rsx! {
        Calendar { value: day, name: "day", class: "w-fit" }
    }
}
