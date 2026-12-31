use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let alerts = RwSignal::new(true);

    view! {
        <Switch checked=alerts name="alerts">"Email alerts"</Switch>
    }
}
