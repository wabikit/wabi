use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let country = use_signal(String::new);
    let countries = vec![
        SelectOption::new("co", "Colombia"),
        SelectOption::new("cr", "Costa Rica"),
        SelectOption::new("mx", "Mexico"),
        SelectOption::new("pe", "Peru"),
    ];

    rsx! {
        Combobox {
            items: countries,
            value: country,
            name: "country",
            class: "w-72",
            ComboboxLabel { "Country" }
            ComboboxControl {
                ComboboxInput {}
                ComboboxTrigger {}
            }
            ComboboxContent {}
        }
    }
}
