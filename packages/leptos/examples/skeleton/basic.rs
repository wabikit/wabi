use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="flex items-center gap-4">
            <Skeleton class="size-12 rounded-full" />
            <div class="grid gap-2">
                <Skeleton class="h-4 w-48" />
                <Skeleton class="h-4 w-32" />
            </div>
        </div>
    }
}
