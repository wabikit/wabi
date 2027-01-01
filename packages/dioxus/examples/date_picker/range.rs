use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let stay = use_signal(Vec::<String>::new);

    rsx! {
        DatePicker {
            value: stay,
            name: "stay",
            aria_label: "Stay",
            selection_mode: SelectionMode::Range,
            placeholder: "Arrival to departure",
            class: "w-72",
        }
    }
}
