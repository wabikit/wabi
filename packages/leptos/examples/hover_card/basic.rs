use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <div class="text-sm">
            "Written by "
            <HoverCard open_delay=200>
                <HoverCardTrigger class="font-medium underline">"Ada Lovelace"</HoverCardTrigger>
                <HoverCardContent>"Mathematician. Wrote the first published program."</HoverCardContent>
            </HoverCard>
        </div>
    }
}
