use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "text-sm",
            "Written by "
            HoverCard { open_delay: 200,
                HoverCardTrigger { class: "font-medium underline", "Ada Lovelace" }
                HoverCardContent { "Mathematician. Wrote the first published program." }
            }
        }
    }
}
