use dioxus::prelude::*;

use crate::{
    class::merge,
    icon::{CHEVRON_LEFT, CHEVRON_RIGHT, DOTS, Icon},
    part::parts,
    recipes::pagination::{self, LinkState},
};

#[component]
pub fn Pagination(
    #[props(default = "pagination".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { nav { aria_label, class: merge(pagination::ROOT, &class), ..attributes, {children} } }
}
parts! {
    PaginationContent = ul pagination::CONTENT;
    PaginationItem = li "";
}
#[component]
pub fn PaginationLink(
    #[props(into)] href: String, /// The page you are on.
    #[props(default)]
    active: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = a)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let state = if active { LinkState::Active } else { LinkState::Inactive };
    let recipe = format!("{} {}", pagination::LINK, state.class());
    rsx! {
        a { href, onclick, "aria-current": active.then_some("page"), class: merge(&recipe, &class), ..attributes, {children} }
    }
}

fn step(recipe: &str, class: &str) -> String {
    merge(&format!("{} {} {recipe}", pagination::LINK, LinkState::Inactive.class()), class)
}
#[component]
pub fn PaginationPrevious(
    #[props(into)] href: String, #[props(default = "Go to previous page".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = a)] attributes: Vec<Attribute>,
    children: Option<Element>,
) -> Element {
    rsx! {
        a { href, aria_label, onclick, class: step(pagination::PREVIOUS, &class), ..attributes,
            Icon { path: CHEVRON_LEFT, class: "h-4 w-4" }
            span { {children.unwrap_or_else(|| rsx! { "Previous" })} }
        }
    }
}
#[component]
pub fn PaginationNext(
    #[props(into)] href: String, #[props(default = "Go to next page".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = a)] attributes: Vec<Attribute>,
    children: Option<Element>,
) -> Element {
    rsx! {
        a { href, aria_label, onclick, class: step(pagination::NEXT, &class), ..attributes,
            span { {children.unwrap_or_else(|| rsx! { "Next" })} }
            Icon { path: CHEVRON_RIGHT, class: "h-4 w-4" }
        }
    }
}
#[component]
pub fn PaginationEllipsis(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    rsx! {
        span { class: merge(pagination::ELLIPSIS, &class), ..attributes,
            Icon { path: DOTS, class: "h-4 w-4" }
            span { class: "sr-only", "More pages" }
        }
    }
}
