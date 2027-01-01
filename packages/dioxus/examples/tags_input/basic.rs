use dioxus::prelude::*;
use wabikit_dioxus::*;

#[component]
pub fn Example() -> Element {
    let tags = use_signal(|| vec!["dioxus".to_string(), "rust".to_string()]);

    rsx! {
        TagsInput {
            value: tags,
            name: "tags",
            max: 5u32,
            class: "max-w-md",
            TagsInputLabel { "Tags" }
            TagsInputControl {
                TagsInputInput { placeholder: "Add a tag" }
            }
        }
    }
}
