use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let price = use_signal(|| vec![20.0, 80.0]);

    rsx! {
        Slider { value: price, name: "price", class: "max-w-sm",
            SliderLabel { "Price: {price.read()[0]} to {price.read()[1]}" }
            SliderControl {
                SliderTrack { SliderRange {} }
                SliderThumb { index: 0, aria_label: "Lowest price" }
                SliderThumb { index: 1, aria_label: "Highest price" }
            }
        }
    }
}
