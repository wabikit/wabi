use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "flex flex-wrap items-center gap-3",
            Button { "Primary" }
            Button { appearance: ButtonAppearance::Secondary, "Secondary" }
            Button { appearance: ButtonAppearance::Outline, "Outline" }
            Button { appearance: ButtonAppearance::Ghost, "Ghost" }
            Button { appearance: ButtonAppearance::Destructive, "Destructive" }
            Button { appearance: ButtonAppearance::Link, "Link" }
        }
    }
}
