use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let email = RwSignal::new(String::new());

    view! {
        <div class="grid w-full max-w-sm gap-2">
            <Label r#for="email">"Email"</Label>
            <Input value=email attr:id="email" attr:r#type="email" attr:placeholder="you@example.com" />
        </div>
    }
}
