use leptos::{context::Provider, prelude::*};

use super::Orientation;
use crate::{
    class::merge,
    floating::Floating,
    kinds,
    part::{context, expect, parts},
    recipes::navigation_menu,
    zag::{Props, Zag, attach, optional},
};

context!(NavigationMenuContext, "NavigationMenu");

/// Give it an `attr:aria-label`.
#[component]
pub fn NavigationMenu(
    #[prop(optional)] orientation: Orientation,
    /// Receives the value of the open item, "" when none is.
    #[prop(optional, into)]
    on_open_change: Option<Callback<String>>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || Props::new().set("id", optional(id)).set("orientation", orientation.as_str());
    let zag = Zag::new(kinds::navigation_menu, None, props, move |_, value| {
        if let Some(on_open_change) = on_open_change {
            on_open_change.run(value.as_string().unwrap_or_default());
        }
    });
    view! {
        <Provider value=NavigationMenuContext { zag }>
            <nav use:attach=zag.part("root") class=move || merge(navigation_menu::ROOT, class)>{children()}</nav>
        </Provider>
    }
}
parts! {
    NavigationMenuList = ul navigation_menu::LIST, NavigationMenuContext "list";
}

#[derive(Clone)]
struct ItemContext(String);
impl ItemContext {
    fn props() -> impl Fn() -> Props + Send + Sync + 'static {
        let Self(value) = expect("NavigationMenuItem");
        move || Props::new().set("value", &*value)
    }
}

#[component]
pub fn NavigationMenuItem(
    #[prop(into)] value: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let NavigationMenuContext { zag } = NavigationMenuContext::expect();
    let own = value.clone();
    let props = move || Props::new().set("value", &*own);
    view! {
        <Provider value=ItemContext(value)>
            <li use:attach=zag.part_with("item", props) class=move || merge(navigation_menu::ITEM, class)>{children()}</li>
        </Provider>
    }
}
#[component]
pub fn NavigationMenuTrigger(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let NavigationMenuContext { zag } = NavigationMenuContext::expect();
    view! {
        <button type="button" use:attach=zag.part_with("trigger", ItemContext::props()) class=move || merge(navigation_menu::TRIGGER, class)>
            {children()}
        </button>
    }
}
/// Moves under `<body>`, pinned below its trigger, so nothing clips it.
#[component]
pub fn NavigationMenuContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let NavigationMenuContext { zag } = NavigationMenuContext::expect();
    let content = view! {
        <div
            use:attach=zag.part_with("content", ItemContext::props())
            data-state="closed"
            inert
            hidden
            class=move || merge(navigation_menu::CONTENT, class)
        >
            {children()}
        </div>
    };
    Floating::new(content, move |content| view! { <div style="display:contents" use:attach=zag.part("portal")>{content}</div> }.into_any())
}
#[component]
pub fn NavigationMenuLink(
    #[prop(into)] href: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let NavigationMenuContext { zag } = NavigationMenuContext::expect();
    view! {
        <a href=href use:attach=zag.part_with("link", ItemContext::props()) class=move || merge(navigation_menu::LINK, class)>
            {children()}
        </a>
    }
}
