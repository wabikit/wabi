use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let bold = RwSignal::new(false);

    view! {
        <Toggle pressed=bold appearance=ToggleAppearance::Outline>"Bold"</Toggle>
    }
}
