use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let stay = RwSignal::new(Vec::<String>::new());

    view! {
        <DatePicker
            value=stay
            name="stay"
            aria_label="Stay"
            selection_mode=SelectionMode::Range
            placeholder="Arrival to departure"
            class="w-72"
        />
    }
}
