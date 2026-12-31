use leptos::prelude::*;

use crate::{class::merge, part::parts, recipes::form};

parts! {
    /// A `<form>`; listen to it with `on:submit`.
    Form = form form::ROOT;
    FormField = div form::FIELD;
    FormDescription = p form::DESCRIPTION;
}
#[component]
pub fn FormLabel(
    /// The id of the field it names.
    #[prop(optional, into)]
    r#for: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <label for=move || r#for.get() class=move || merge(form::LABEL, class)>{children()}</label> }
}
/// Announces an error. Hidden while `text` is empty.
#[component]
pub fn FormMessage(
    #[prop(into)] text: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let empty = move || text.with(|text| text.as_deref().unwrap_or_default().is_empty());
    view! { <p role="alert" hidden=empty class=move || merge(form::MESSAGE, class)>{move || text.get()}</p> }
}
