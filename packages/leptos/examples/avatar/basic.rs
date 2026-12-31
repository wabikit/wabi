use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="flex gap-3">
            <Avatar>
                <AvatarImage src="/avatar-sample.svg" alt="Ada Lovelace" />
                <AvatarFallback>"AL"</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>"GH"</AvatarFallback>
            </Avatar>
        </div>
    }
}
