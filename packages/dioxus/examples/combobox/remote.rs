use dioxus::prelude::*;
use wabikit_dioxus::*;

const CITIES: [&str; 5] = ["Bogotá", "Cali", "Cartagena", "Medellín", "Pereira"];

#[component]
pub fn Example() -> Element {
    let city = use_signal(String::new);
    let mut found = use_signal(Vec::new);
    // Replace this with a request to your server.
    let search = move |text: String| {
        let matches = |name: &&str| name.to_lowercase().contains(&text.to_lowercase());
        found.set(CITIES.into_iter().filter(matches).map(|name| SelectOption::new(name, name)).collect());
    };

    rsx! {
        Combobox {
            items: found,
            value: city,
            filter: false,
            on_search: search,
            placeholder: "Type a city",
            class: "w-72",
            ComboboxLabel { "City" }
            ComboboxControl {
                ComboboxInput {}
                ComboboxTrigger {}
            }
            ComboboxContent {}
        }
    }
}
