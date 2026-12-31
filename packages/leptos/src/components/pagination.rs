use leptos::prelude::*;

use crate::{
    class::merge,
    icon::{CHEVRON_LEFT, CHEVRON_RIGHT, DOTS, Icon},
    part::parts,
    recipes::pagination::{self, LinkState},
};

#[component]
pub fn Pagination(
    #[prop(default = "pagination".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <nav aria-label=aria_label class=move || merge(pagination::ROOT, class)>{children()}</nav> }
}
parts! {
    PaginationContent = ul pagination::CONTENT;
    PaginationItem = li "";
}
#[component]
pub fn PaginationLink(
    #[prop(into)] href: Signal<String>, /// The page you are on.
    #[prop(optional, into)]
    active: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let state = move || if active.get() { LinkState::Active } else { LinkState::Inactive };
    view! {
        <a
            href=href
            aria-current=move || active.get().then_some("page")
            class=move || merge(&format!("{} {}", pagination::LINK, state().class()), class)
        >
            {children()}
        </a>
    }
}

fn step(recipe: &'static str, class: MaybeProp<String>) -> String {
    merge(&format!("{} {} {recipe}", pagination::LINK, LinkState::Inactive.class()), class)
}
#[component]
pub fn PaginationPrevious(
    #[prop(into)] href: Signal<String>, #[prop(default = "Go to previous page".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    view! {
        <a href=href aria-label=aria_label class=move || step(pagination::PREVIOUS, class)>
            <Icon path=CHEVRON_LEFT class="h-4 w-4" />
            <span>{children.map_or_else(|| "Previous".into_any(), |children| children())}</span>
        </a>
    }
}
#[component]
pub fn PaginationNext(
    #[prop(into)] href: Signal<String>, #[prop(default = "Go to next page".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    view! {
        <a href=href aria-label=aria_label class=move || step(pagination::NEXT, class)>
            <span>{children.map_or_else(|| "Next".into_any(), |children| children())}</span>
            <Icon path=CHEVRON_RIGHT class="h-4 w-4" />
        </a>
    }
}
#[component]
pub fn PaginationEllipsis(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! {
        <span class=move || merge(pagination::ELLIPSIS, class)>
            <Icon path=DOTS class="h-4 w-4" />
            <span class="sr-only">"More pages"</span>
        </span>
    }
}
