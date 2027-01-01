use dioxus::prelude::*;

use crate::{class::merge, part::parts, recipes::avatar};

parts! {
    Avatar = span avatar::ROOT;
    AvatarFallback = span avatar::FALLBACK;
}

/// Covers AvatarFallback once loaded.
#[component]
pub fn AvatarImage(
    #[props(into)] src: Option<String>, #[props(default, into)] alt: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes, extends = img)] attributes: Vec<Attribute>,
) -> Element {
    rsx! { img { src, alt, class: merge(avatar::IMAGE, &class), ..attributes } }
}
