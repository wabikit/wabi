use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let code = RwSignal::new(String::new());

    view! {
        <InputOtp value=code name="code" length=6 aria_label="Verification code" />
    }
}
