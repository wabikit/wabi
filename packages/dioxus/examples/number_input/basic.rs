use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let seats = use_signal(|| Some(4.0));

    rsx! {
        NumberInput {
            value: seats,
            name: "seats",
            aria_label: "Seats",
            min: 1.0,
            max: 20.0,
            class: "w-40",
        }
    }
}
