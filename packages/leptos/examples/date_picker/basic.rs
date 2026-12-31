use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let day = RwSignal::new(String::new());

    view! {
        <DatePicker value=day name="day" aria_label="Day" placeholder="Choose a day" class="w-72" />
    }
}
