use leptos::prelude::*;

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
    #[prop(optional)]
    padding: CardPadding,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let recipe = format!("{} {}", card::CONTENT, padding.class());
    view! { <div class=move || merge(&recipe, class)>{children()}</div> }
}
