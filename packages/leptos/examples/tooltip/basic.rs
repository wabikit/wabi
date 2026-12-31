use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <Tooltip open_delay=200>
            <TooltipTrigger appearance=ButtonAppearance::Outline>"Export"</TooltipTrigger>
            <TooltipContent>"Downloads a CSV file"</TooltipContent>
        </Tooltip>
    }
}
