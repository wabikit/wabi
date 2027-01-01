use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let day = use_signal(String::new);

    rsx! {
        DatePicker {
            value: day,
            name: "day",
            aria_label: "Day",
            placeholder: "Choose a day",
            class: "w-72",
        }
    }
}
