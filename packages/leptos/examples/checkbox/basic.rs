use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let terms = RwSignal::new(false);

    view! {
        <Checkbox checked=terms name="terms">"Accept the terms"</Checkbox>
    }
}
