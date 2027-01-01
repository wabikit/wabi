use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "flex gap-3",
            Avatar {
                AvatarImage { src: "/avatar-sample.svg", alt: "Ada Lovelace" }
                AvatarFallback { "AL" }
            }
            Avatar {
                AvatarFallback { "GH" }
            }
        }
    }
}
