use leptos::prelude::*;
use wabikit_leptos::*;

#[component]
pub fn Example() -> impl IntoView {
    let tags = RwSignal::new(vec!["leptos".to_string(), "rust".to_string()]);

    view! {
        <TagsInput value=tags name="tags" max=5u32 class="max-w-md">
            <TagsInputLabel>"Tags"</TagsInputLabel>
            <TagsInputControl>
                <TagsInputInput placeholder="Add a tag" />
            </TagsInputControl>
        </TagsInput>
    }
}
