use leptos::prelude::*;

use crate::{
    Model,
    class::merge,
    recipes::{input, label, textarea},
};

/// A text field. Bind it with `value`; any other attribute goes on with `attr:`.
#[component]
pub fn Input(
    #[prop(optional, into)] value: Model<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] invalid: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! {
        <input
            value=value.get_untracked()
            prop:value=move || value.get()
            on:input=move |event| value.set(event_target_value(&event))
            disabled=disabled
            aria-invalid=move || invalid.get().then_some("true")
            class=move || merge(input::ROOT, class)
        />
    }
}

/// Like Input, with several lines.
#[component]
pub fn Textarea(
    #[prop(optional, into)] value: Model<String>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] invalid: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! {
        <textarea
            prop:value=move || value.get()
            on:input=move |event| value.set(event_target_value(&event))
            disabled=disabled
            aria-invalid=move || invalid.get().then_some("true")
            class=move || merge(textarea::ROOT, class)
        >
            {value.get_untracked()}
        </textarea>
    }
}

#[component]
pub fn Label(
    /// The id of the field it names.
    #[prop(optional, into)]
    r#for: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <label for=move || r#for.get() class=move || merge(label::ROOT, class)>{children()}</label> }
}
