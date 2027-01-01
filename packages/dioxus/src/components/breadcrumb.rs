use dioxus::prelude::*;

use crate::{
    class::merge,
    icon::{CHEVRON_RIGHT, DOTS, Icon},
    part::parts,
    recipes::breadcrumb,
};

#[component]
pub fn Breadcrumb(
    #[props(default = "breadcrumb".to_string(), into)] aria_label: String, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    rsx! { nav { aria_label, ..attributes, {children} } }
}
parts! {
    BreadcrumbList = ol breadcrumb::LIST;
    BreadcrumbItem = li breadcrumb::ITEM;
}
#[component]
pub fn BreadcrumbLink(
    #[props(into)] href: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = a)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    rsx! { a { href, onclick, class: merge(breadcrumb::LINK, &class), ..attributes, {children} } }
}
/// The page you are on.
#[component]
pub fn BreadcrumbPage(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { span { "aria-current": "page", class: merge(breadcrumb::PAGE, &class), ..attributes, {children} } }
}
/// An arrow, unless it has children.
#[component]
pub fn BreadcrumbSeparator(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let content = children.unwrap_or_else(|| rsx! { Icon { path: CHEVRON_RIGHT, class: "h-4 w-4" } });
    rsx! {
        li { role: "presentation", "aria-hidden": "true", class: merge(breadcrumb::SEPARATOR, &class), ..attributes, {content} }
    }
}
#[component]
pub fn BreadcrumbEllipsis(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    rsx! {
        span { role: "presentation", class: merge(breadcrumb::ELLIPSIS, &class), ..attributes,
            Icon { path: DOTS, class: "h-4 w-4" }
            span { class: "sr-only", "More" }
        }
    }
}
