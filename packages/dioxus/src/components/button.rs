use dioxus::prelude::*;

pub use crate::recipes::button::{Appearance as ButtonAppearance, Size as ButtonSize};
use crate::{class::merge, recipes::button};

pub(crate) fn button_class(appearance: ButtonAppearance, size: ButtonSize) -> String {
    format!("{} {} {}", button::ROOT, appearance.class(), size.class())
}

/// The classes of a trigger: it looks like a button once it has an appearance or a size.
pub(crate) fn trigger_class(appearance: Option<ButtonAppearance>, size: Option<ButtonSize>) -> String {
    if appearance.is_none() && size.is_none() {
        return String::new();
    }
    button_class(appearance.unwrap_or_default(), size.unwrap_or_default())
}

/// A button, or a link that looks like one when it has an `href`.
#[component]
pub fn Button(
    #[props(default)] appearance: ButtonAppearance, #[props(default)] size: ButtonSize,
    /// Renders an `<a>`.
    #[props(into)]
    href: Option<String>, #[props(default)] disabled: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = button)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let class = merge(&button_class(appearance, size), &class);
    match href {
        Some(href) => rsx! { a { href, class, onclick, ..attributes, {children} } },
        None => rsx! { button { class, disabled, onclick, ..attributes, {children} } },
    }
}
