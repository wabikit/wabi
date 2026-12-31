use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let day = RwSignal::new("2026-06-15".to_string());

    view! {
        <Calendar value=day name="day" class="w-fit" />
    }
}
