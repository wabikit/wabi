use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="grid w-full max-w-sm gap-2">
            <Label r#for="username">"Username"</Label>
            <Input attr:id="username" />
        </div>
    }
}
