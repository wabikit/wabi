use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let grid = RwSignal::new(true);
    let order = RwSignal::new("name".to_string());

    view! {
        <DropdownMenu>
            <DropdownMenuTrigger appearance=ButtonAppearance::Outline>"View"</DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuCheckboxItem value="grid" checked=grid>"Show grid"</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value=order attr:aria-label="Order">
                    <DropdownMenuRadioItem value="name">"By name"</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="date">"By date"</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    }
}
