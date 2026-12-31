use dioxus::prelude::*;

use crate::{
    Model,
    class::merge,
    model::use_model,
    part::use_first,
    recipes::{input, label, textarea},
};

/// A text field. Bind it with `value`; any other attribute of an `<input>` works too.
#[component]
pub fn Input(
    #[props(default, into)] value: Model<String>, #[props(default)] disabled: bool, #[props(default)] invalid: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    /// Runs after `value` has the new text.
    #[props(default)]
    oninput: EventHandler<FormEvent>,
    #[props(default)] onchange: EventHandler<FormEvent>, #[props(default)] onkeydown: EventHandler<KeyboardEvent>,
    #[props(default)] onfocus: EventHandler<FocusEvent>, #[props(default)] onblur: EventHandler<FocusEvent>,
    #[props(extends = GlobalAttributes, extends = input)] attributes: Vec<Attribute>,
) -> Element {
    let value = use_model(value);
    rsx! {
        input {
            value: value.get(),
            oninput: move |event| {
                value.set(event.value());
                oninput.call(event);
            },
            onchange,
            onkeydown,
            onfocus,
            onblur,
            disabled,
            "aria-invalid": invalid.then_some("true"),
            class: merge(input::ROOT, &class),
            ..attributes,
        }
    }
}

/// Like Input, with several lines.
#[component]
pub fn Textarea(
    #[props(default, into)] value: Model<String>, #[props(default)] disabled: bool, #[props(default)] invalid: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    /// Runs after `value` has the new text.
    #[props(default)]
    oninput: EventHandler<FormEvent>,
    #[props(default)] onchange: EventHandler<FormEvent>, #[props(default)] onkeydown: EventHandler<KeyboardEvent>,
    #[props(default)] onfocus: EventHandler<FocusEvent>, #[props(default)] onblur: EventHandler<FocusEvent>,
    #[props(extends = GlobalAttributes, extends = textarea)] attributes: Vec<Attribute>,
) -> Element {
    let value = use_model(value);
    // HTML from the server holds the text between the tags. As a child, Dioxus would
    // mark it with comments, and a <textarea> shows those as text.
    let first = use_first(value.get().replace('&', "&amp;").replace('<', "&lt;"));
    rsx! {
        textarea {
            value: value.get(),
            oninput: move |event| {
                value.set(event.value());
                oninput.call(event);
            },
            onchange,
            onkeydown,
            onfocus,
            onblur,
            disabled,
            "aria-invalid": invalid.then_some("true"),
            class: merge(textarea::ROOT, &class),
            dangerous_inner_html: first,
            ..attributes,
        }
    }
}

#[component]
pub fn Label(
    /// The id of the field it names.
    #[props(into)]
    r#for: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { label { r#for, class: merge(label::ROOT, &class), ..attributes, {children} } }
}
