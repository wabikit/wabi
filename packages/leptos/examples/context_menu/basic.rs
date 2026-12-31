use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    view! {
        <ContextMenu>
            <ContextMenuTrigger class="grid h-32 max-w-sm place-items-center rounded-md border border-dashed text-sm">
                "Right-click here"
            </ContextMenuTrigger>
            <ContextMenuContent>
                <ContextMenuItem value="copy">
                    "Copy " <ContextMenuShortcut>"⌘C"</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem value="paste">"Paste"</ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem value="rename">"Rename"</ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    }
}
