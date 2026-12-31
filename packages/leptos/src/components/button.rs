use leptos::{either::Either, prelude::*};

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
    #[prop(optional, into)] appearance: Signal<ButtonAppearance>, #[prop(optional, into)] size: Signal<ButtonSize>,
    /// Renders an `<a>`.
    #[prop(optional, into)]
    href: Option<String>, #[prop(optional, into)] disabled: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let class = move || merge(&button_class(appearance.get(), size.get()), class);
    match href {
        Some(href) => Either::Left(view! { <a href=href class=class>{children()}</a> }),
        None => Either::Right(view! { <button class=class disabled=disabled>{children()}</button> }),
    }
}
