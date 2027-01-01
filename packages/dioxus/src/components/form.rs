use dioxus::prelude::*;

use crate::{class::merge, part::parts, recipes::form};

#[component]
pub fn Form(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onsubmit: EventHandler<FormEvent>, #[props(extends = GlobalAttributes, extends = form)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    rsx! { form { onsubmit, class: merge(form::ROOT, &class), ..attributes, {children} } }
}
parts! {
    FormField = div form::FIELD;
    FormDescription = p form::DESCRIPTION;
}
#[component]
pub fn FormLabel(
    /// The id of the field it names.
    #[props(into)]
    r#for: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { label { r#for, class: merge(form::LABEL, &class), ..attributes, {children} } }
}
/// Announces an error. Hidden while `text` is empty.
#[component]
pub fn FormMessage(
    #[props(into)] text: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let hidden = text.is_empty();
    rsx! { p { role: "alert", hidden, class: merge(form::MESSAGE, &class), ..attributes, {text} } }
}
