use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        Popover {
            PopoverTrigger { appearance: ButtonAppearance::Outline, "Rename" }
            PopoverContent { class: "grid gap-3", aria_label: "Rename file",
                Label { r#for: "file-name", "File name" }
                Input { value: "report.pdf", id: "file-name" }
                PopoverClose { "Save" }
            }
        }
    }
}
