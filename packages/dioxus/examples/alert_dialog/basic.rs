use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut open = use_signal(|| false);

    rsx! {
        AlertDialog { open,
            AlertDialogTrigger { appearance: ButtonAppearance::Destructive, "Delete project" }
            AlertDialogContent {
                AlertDialogHeader {
                    AlertDialogTitle { "Delete this project?" }
                    AlertDialogDescription { "Its files are removed for everyone." }
                }
                AlertDialogFooter {
                    AlertDialogCancel { "Keep it" }
                    AlertDialogAction {
                        appearance: ButtonAppearance::Destructive,
                        onclick: move |_| open.set(false),
                        "Delete"
                    }
                }
            }
        }
    }
}
