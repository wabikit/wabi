use leptos::prelude::*;
use wabikit_leptos::*;

const CITIES: [&str; 5] = ["Bogotá", "Cali", "Cartagena", "Medellín", "Pereira"];

#[component]
pub fn Example() -> impl IntoView {
    let city = RwSignal::new(String::new());
    let found = RwSignal::new(Vec::new());
    // Replace this with a request to your server.
    let search = move |text: String| {
        let matches = |name: &&str| name.to_lowercase().contains(&text.to_lowercase());
        found.set(CITIES.into_iter().filter(matches).map(|name| SelectOption::new(name, name)).collect());
    };

    view! {
        <Combobox
            items=found
            value=city
            filter=false
            on_search=search
            placeholder="Type a city"
            class="w-72"
        >
            <ComboboxLabel>"City"</ComboboxLabel>
            <ComboboxControl>
                <ComboboxInput />
                <ComboboxTrigger />
            </ComboboxControl>
            <ComboboxContent />
        </Combobox>
    }
}
