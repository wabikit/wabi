use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut open = use_signal(|| false);

    rsx! {
        Button {
            appearance: ButtonAppearance::Outline,
            onclick: move |_| open.set(true),
            "Open from code"
        }
        Dialog { open,
            DialogContent {
                DialogTitle { "Opened with a signal" }
                DialogDescription { "Set it to false to close the dialog." }
                DialogFooter {
                    Button { onclick: move |_| open.set(false), "Close" }
                }
            }
        }
    }
}
