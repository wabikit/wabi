use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let country = RwSignal::new(String::new());
    let countries = vec![
        SelectOption::new("co", "Colombia"),
        SelectOption::new("cr", "Costa Rica"),
        SelectOption::new("mx", "Mexico"),
        SelectOption::new("pe", "Peru"),
    ];

    view! {
        <Combobox items=countries value=country name="country" class="w-72">
            <ComboboxLabel>"Country"</ComboboxLabel>
            <ComboboxControl>
                <ComboboxInput />
                <ComboboxTrigger />
            </ComboboxControl>
            <ComboboxContent />
        </Combobox>
    }
}
