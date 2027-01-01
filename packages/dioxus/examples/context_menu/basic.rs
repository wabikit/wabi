use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        ContextMenu {
            ContextMenuTrigger { class: "grid h-32 max-w-sm place-items-center rounded-md border border-dashed text-sm",
                "Right-click here"
            }
            ContextMenuContent {
                ContextMenuItem { value: "copy",
                    "Copy "
                    ContextMenuShortcut { "⌘C" }
                }
                ContextMenuItem { value: "paste", "Paste" }
                ContextMenuSeparator {}
                ContextMenuItem { value: "rename", "Rename" }
            }
        }
    }
}
