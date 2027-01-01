use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let bold = use_signal(|| false);

    rsx! {
        Toggle { pressed: bold, appearance: ToggleAppearance::Outline, "Bold" }
    }
}
