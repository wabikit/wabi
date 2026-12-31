use dioxus::prelude::*;

pub use crate::recipes::alert::Appearance as AlertAppearance;
use crate::{class::merge, part::parts, recipes::alert};

#[component]
pub fn Alert(
    #[props(default)] appearance: AlertAppearance,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let class = merge(&format!("{} {}", alert::ROOT, appearance.class()), &class);
    rsx! { div { role: "alert", class, ..attributes, {children} } }
}

parts! {
    AlertTitle = h5 alert::TITLE;
    AlertDescription = div alert::DESCRIPTION;
}
