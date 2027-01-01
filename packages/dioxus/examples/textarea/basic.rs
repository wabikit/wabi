use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let bio = use_signal(String::new);

    rsx! {
        div { class: "grid w-full max-w-sm gap-2",
            Label { r#for: "bio", "Bio" }
            Textarea { value: bio, id: "bio", placeholder: "A few words about you" }
        }
    }
}
