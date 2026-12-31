use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <Collapsible class="max-w-sm">
            <CollapsibleTrigger>"Order details"</CollapsibleTrigger>
            <CollapsibleContent>"Two items, shipped on Monday."</CollapsibleContent>
        </Collapsible>
    }
}
