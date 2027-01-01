use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let color = use_signal(|| "#0ea5e9".to_string());

    rsx! {
        ColorPicker { value: color, name: "color",
            ColorPickerLabel { "Accent color" }
            ColorPickerControl {
                ColorPickerTrigger {
                    ColorPickerValueSwatch {}
                    ColorPickerValueText {}
                }
            }
            ColorPickerContent {
                ColorPickerArea {}
                ColorPickerChannelSlider { channel: ColorChannel::Hue }
                ColorPickerChannelInput { channel: ColorChannel::Hex, aria_label: "Hex" }
                ColorPickerSwatchGroup {
                    ColorPickerSwatch { value: "#0ea5e9" }
                    ColorPickerSwatch { value: "#f97316" }
                    ColorPickerSwatch { value: "#22c55e" }
                }
            }
        }
    }
}
