use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let volume = use_signal(|| 40.0);

    rsx! {
        Slider { value: volume, name: "volume", class: "max-w-sm",
            SliderLabel { "Volume: {volume}" }
            SliderControl { marks: vec![0.0.into(), SliderMark::new(50.0, "Half"), 100.0.into()],
                SliderTrack { SliderRange {} }
                SliderThumb {}
            }
        }
    }
}
