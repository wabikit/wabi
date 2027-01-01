use dioxus::prelude::*;

use super::Orientation;
use crate::{
    class::merge,
    kinds,
    part::{context, expect, parts},
    recipes::navigation_menu,
    zag::{Props, use_part, use_zag},
};

context!(NavigationMenuContext, "NavigationMenu");

/// Give it an `aria_label`.
#[component]
pub fn NavigationMenu(
    #[props(default)] orientation: Orientation,
    /// Receives the value of the open item, "" when none is.
    #[props(default)]
    on_open_change: EventHandler<String>,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let props = Props::new().set("id", id).set("orientation", orientation.as_str());
    let zag = use_zag(kinds::navigation_menu, None, props, move |_, value| on_open_change.call(value.as_string().unwrap_or_default()));
    use_context_provider(|| NavigationMenuContext { zag });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { nav { onmounted, class: merge(navigation_menu::ROOT, &class), ..attributes, {children} } }
}
parts! {
    NavigationMenuList = ul navigation_menu::LIST, NavigationMenuContext "list";
}

#[derive(Clone, Copy)]
struct ItemContext(ReadSignal<String>);
impl ItemContext {
    fn props() -> Props {
        let Self(value) = expect("NavigationMenuItem");
        Props::new().set("value", value())
    }
}

#[component]
pub fn NavigationMenuItem(
    value: ReadSignal<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    use_context_provider(|| ItemContext(value));
    let onmounted = use_part(NavigationMenuContext::expect().zag, "item", Props::new().set("value", value()));
    rsx! { li { onmounted, class: merge(navigation_menu::ITEM, &class), ..attributes, {children} } }
}
#[component]
pub fn NavigationMenuTrigger(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(NavigationMenuContext::expect().zag, "trigger", ItemContext::props());
    rsx! { button { r#type: "button", onmounted, class: merge(navigation_menu::TRIGGER, &class), ..attributes, {children} } }
}
/// Moves to the end of the app, pinned below its trigger, so nothing clips it.
#[component]
pub fn NavigationMenuContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let NavigationMenuContext { zag } = NavigationMenuContext::expect();
    let onmounted = use_part(zag, "content", ItemContext::props());
    let portal = use_part(zag, "portal", Props::new());
    rsx! {
        div { style: "display:contents", onmounted: portal,
            div {
                onmounted,
                "data-state": "closed",
                inert: true,
                hidden: true,
                class: merge(navigation_menu::CONTENT, &class),
                ..attributes,
                {children}
            }
        }
    }
}
#[component]
pub fn NavigationMenuLink(
    #[props(into)] href: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes, extends = a)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let onmounted = use_part(NavigationMenuContext::expect().zag, "link", ItemContext::props());
    rsx! { a { href, onmounted, onclick, class: merge(navigation_menu::LINK, &class), ..attributes, {children} } }
}
