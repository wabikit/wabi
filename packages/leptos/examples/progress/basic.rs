use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let done = RwSignal::new(30.0);

    view! {
        <div class="grid max-w-sm gap-4">
            <Progress value=done aria_label="Upload" />
            <Button
                appearance=ButtonAppearance::Outline
                class="w-fit"
                on:click=move |_| done.update(|done| *done = (*done + 10.0) % 110.0)
            >
                "Add 10%"
            </Button>
        </div>
    }
}
