use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="flex flex-wrap items-center gap-3">
            <Button size=ButtonSize::Sm>"Small"</Button>
            <Button>"Medium"</Button>
            <Button size=ButtonSize::Lg>"Large"</Button>
            <Button size=ButtonSize::Icon attr:aria-label="Add">"+"</Button>
            <Button disabled=true>"Disabled"</Button>
        </div>
    }
}
