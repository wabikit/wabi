use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut open = use_signal(|| false);

    rsx! {
        Dialog { open,
            DialogTrigger { appearance: ButtonAppearance::Primary, "Edit profile" }
            DialogContent {
                DialogHeader {
                    DialogTitle { "Edit profile" }
                    DialogDescription { "Other people see this name." }
                }
                Input { value: "Ada Lovelace", aria_label: "Name" }
                DialogFooter {
                    DialogCancel { "Cancel" }
                    DialogAction { onclick: move |_| open.set(false), "Save" }
                }
            }
        }
    }
}
