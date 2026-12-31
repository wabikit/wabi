use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let last = RwSignal::new("nothing yet".to_string());

    view! {
        <DropdownMenu on_select=move |value: String| last.set(value)>
            <DropdownMenuTrigger appearance=ButtonAppearance::Outline>"Actions"</DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>"File"</DropdownMenuLabel>
                <DropdownMenuItem value="edit">
                    "Edit " <DropdownMenuShortcut>"⌘E"</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem value="duplicate">"Duplicate"</DropdownMenuItem>
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>"Share"</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuItem value="email">"Email"</DropdownMenuItem>
                        <DropdownMenuItem value="link">"Copy link"</DropdownMenuItem>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem value="delete" disabled=true>"Delete"</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <p class="mt-4 text-sm text-muted-foreground">"Last action: " {last}</p>
    }
}
