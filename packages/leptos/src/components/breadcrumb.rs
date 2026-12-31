use leptos::prelude::*;

use crate::{
    class::merge,
    icon::{CHEVRON_RIGHT, DOTS, Icon},
    part::parts,
    recipes::breadcrumb,
};

#[component]
pub fn Breadcrumb(
    #[prop(default = "breadcrumb".into(), into)] aria_label: String, #[prop(optional, into)] class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <nav aria-label=aria_label class=move || class.get()>{children()}</nav> }
}
parts! {
    BreadcrumbList = ol breadcrumb::LIST;
    BreadcrumbItem = li breadcrumb::ITEM;
}
#[component]
pub fn BreadcrumbLink(
    #[prop(into)] href: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    view! { <a href=href class=move || merge(breadcrumb::LINK, class)>{children()}</a> }
}
/// The page you are on.
#[component]
pub fn BreadcrumbPage(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <span aria-current="page" class=move || merge(breadcrumb::PAGE, class)>{children()}</span> }
}
/// An arrow, unless it has children.
#[component]
pub fn BreadcrumbSeparator(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    view! {
        <li role="presentation" aria-hidden="true" class=move || merge(breadcrumb::SEPARATOR, class)>
            {match children {
                Some(children) => children(),
                None => view! { <Icon path=CHEVRON_RIGHT class="h-4 w-4" /> }.into_any(),
            }}
        </li>
    }
}
#[component]
pub fn BreadcrumbEllipsis(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! {
        <span role="presentation" class=move || merge(breadcrumb::ELLIPSIS, class)>
            <Icon path=DOTS class="h-4 w-4" />
            <span class="sr-only">"More"</span>
        </span>
    }
}
