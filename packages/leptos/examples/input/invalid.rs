use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let email = RwSignal::new("ada@".to_string());
    let invalid =
        Signal::derive(move || !matches!(email.read().split_once('@'), Some((name, host)) if !name.is_empty() && !host.is_empty()));

    view! {
        <Input value=email invalid class="max-w-sm" attr:aria-label="Email" />
    }
}
