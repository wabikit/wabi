use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="max-w-sm text-sm">
            <p>"Profile"</p>
            <Separator class="my-4" />
            <div class="flex h-5 items-center gap-4">
                <span>"Posts"</span>
                <Separator orientation=Orientation::Vertical />
                <span>"Drafts"</span>
                <Separator orientation=Orientation::Vertical />
                <span>"Archive"</span>
            </div>
        </div>
    }
}
