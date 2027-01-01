use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    rsx! {
        div { class: "flex flex-wrap gap-2",
            Badge { "New" }
            Badge { appearance: BadgeAppearance::Secondary, "Draft" }
            Badge { appearance: BadgeAppearance::Outline, "Archived" }
            Badge { appearance: BadgeAppearance::Destructive, "Overdue" }
        }
    }
}
