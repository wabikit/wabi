use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let mut done = use_signal(|| 30.0);

    rsx! {
        div { class: "grid max-w-sm gap-4",
            Progress { value: done(), aria_label: "Upload" }
            Button {
                appearance: ButtonAppearance::Outline,
                class: "w-fit",
                onclick: move |_| done.set((done() + 10.0) % 110.0),
                "Add 10%"
            }
        }
    }
}
