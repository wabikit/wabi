use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="flex flex-wrap items-center gap-3">
            <Button>"Primary"</Button>
            <Button appearance=ButtonAppearance::Secondary>"Secondary"</Button>
            <Button appearance=ButtonAppearance::Outline>"Outline"</Button>
            <Button appearance=ButtonAppearance::Ghost>"Ghost"</Button>
            <Button appearance=ButtonAppearance::Destructive>"Destructive"</Button>
            <Button appearance=ButtonAppearance::Link>"Link"</Button>
        </div>
    }
}
