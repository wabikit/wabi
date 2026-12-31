use dioxus::prelude::*;

pub use crate::recipes::card::ContentPadding as CardPadding;
use crate::{class::merge, part::parts, recipes::card};

parts! {
    Card = div card::ROOT;
    CardHeader = div card::HEADER;
    CardTitle = h3 card::TITLE;
    CardDescription = p card::DESCRIPTION;
    CardFooter = div card::FOOTER;
}

#[component]
pub fn CardContent(
    /// Use `Standalone` without a header above.
    #[props(default)]
    padding: CardPadding,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let class = merge(&format!("{} {}", card::CONTENT, padding.class()), &class);
    rsx! { div { class, ..attributes, {children} } }
}
