use dioxus::prelude::*;

pub use crate::recipes::badge::Appearance as BadgeAppearance;
use crate::{class::merge, recipes::badge};

#[component]
pub fn Badge(
    #[props(default)] appearance: BadgeAppearance,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let class = merge(&format!("{} {}", badge::ROOT, appearance.class()), &class);
    rsx! { span { class, ..attributes, {children} } }
}
