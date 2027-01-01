use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "max-w-sm text-sm",
            p { "Profile" }
            Separator { class: "my-4" }
            div { class: "flex h-5 items-center gap-4",
                span { "Posts" }
                Separator { orientation: Orientation::Vertical }
                span { "Drafts" }
                Separator { orientation: Orientation::Vertical }
                span { "Archive" }
            }
        }
    }
}
