use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let seats = RwSignal::new(Some(4.0));

    view! {
        <NumberInput value=seats name="seats" aria_label="Seats" min=1.0 max=20.0 class="w-40" />
    }
}
