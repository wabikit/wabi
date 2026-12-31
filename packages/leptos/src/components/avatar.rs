use leptos::prelude::*;

use crate::{class::merge, part::parts, recipes::avatar};

parts! {
    Avatar = span avatar::ROOT;
    AvatarFallback = span avatar::FALLBACK;
}

/// Covers AvatarFallback once loaded.
#[component]
pub fn AvatarImage(
    #[prop(into)] src: MaybeProp<String>, #[prop(optional, into)] alt: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! { <img src=move || src.get() alt=alt class=move || merge(avatar::IMAGE, class) /> }
}
