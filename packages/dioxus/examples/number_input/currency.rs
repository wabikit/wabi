use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let price = use_signal(|| Some(12.5));

    rsx! {
        NumberInput {
            value: price,
            name: "price",
            aria_label: "Price",
            format: NumberFormat::Currency,
            currency: "USD",
            step: 0.5,
            min: 0.0,
            class: "w-40",
        }
    }
}
