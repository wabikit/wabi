use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let bio = RwSignal::new(String::new());

    view! {
        <div class="grid w-full max-w-sm gap-2">
            <Label r#for="bio">"Bio"</Label>
            <Textarea value=bio attr:id="bio" attr:placeholder="A few words about you" />
        </div>
    }
}
