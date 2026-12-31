use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let plan = RwSignal::new("free".to_string());

    view! {
        <RadioGroup value=plan name="plan" attr:aria-label="Plan">
            <RadioGroupItem value="free">"Free"</RadioGroupItem>
            <RadioGroupItem value="pro">"Pro"</RadioGroupItem>
            <RadioGroupItem value="team" disabled=true>"Team"</RadioGroupItem>
        </RadioGroup>
    }
}
