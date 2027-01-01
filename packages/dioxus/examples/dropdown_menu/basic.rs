use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut last = use_signal(|| "nothing yet".to_string());

    rsx! {
        DropdownMenu { on_select: move |value| last.set(value),
            DropdownMenuTrigger { appearance: ButtonAppearance::Outline, "Actions" }
            DropdownMenuContent {
                DropdownMenuLabel { "File" }
                DropdownMenuItem { value: "edit",
                    "Edit "
                    DropdownMenuShortcut { "⌘E" }
                }
                DropdownMenuItem { value: "duplicate", "Duplicate" }
                DropdownMenuSub {
                    DropdownMenuSubTrigger { "Share" }
                    DropdownMenuSubContent {
                        DropdownMenuItem { value: "email", "Email" }
                        DropdownMenuItem { value: "link", "Copy link" }
                    }
                }
                DropdownMenuSeparator {}
                DropdownMenuItem { value: "delete", disabled: true, "Delete" }
            }
        }
        p { class: "mt-4 text-sm text-muted-foreground", "Last action: {last}" }
    }
}
