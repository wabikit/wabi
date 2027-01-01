use dioxus::prelude::*;

pub use crate::recipes::sidebar::RootSide as SidebarSide;
use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_RIGHT, Icon, PANEL},
    kinds,
    model::use_model,
    part::{context, options, parts, use_anchored, use_first},
    recipes::{
        sidebar::{self, RailSide},
        tooltip,
    },
    zag::{Props, use_part, use_zag},
};

options! {
    SidebarVariant { Sidebar = "sidebar", Floating = "floating", Inset = "inset" }
}
context!(SidebarContext, "SidebarProvider");

/// Holds a Sidebar and a SidebarInset, side by side. Cmd or Ctrl + B toggles it.
#[component]
pub fn SidebarProvider(
    #[props(default, into)] collapsed: Model<bool>, #[props(default)] variant: SidebarVariant,
    /// Where the browser remembers the collapsed state; "" to forget it.
    #[props(default = "wabi-sidebar".to_string(), into)]
    persist_key: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let collapsed = use_model(collapsed);
    let props = Props::new().set("collapsed", collapsed.get()).set("persistKey", persist_key);
    let zag = use_zag(kinds::sidebar, None, props, move |_, value| collapsed.set(value.is_truthy()));
    use_context_provider(|| SidebarContext { zag });
    let root = use_part(zag, "root", Props::new());
    let backdrop = use_part(zag, "backdrop", Props::new());
    let state = use_first(if collapsed.get() { "collapsed" } else { "expanded" });
    let recipe = format!("{}{}", sidebar::PROVIDER, if variant == SidebarVariant::Inset { " bg-sidebar" } else { "" });
    rsx! {
        div {
            onmounted: root,
            "data-state": state,
            "data-mobile": "closed",
            "data-variant": variant.as_str(),
            class: merge(&recipe, &class),
            ..attributes,
            div { "aria-hidden": "true", onmounted: backdrop, class: sidebar::BACKDROP }
            {children}
        }
    }
}

/// Must be a direct child of SidebarProvider.
#[component]
pub fn Sidebar(
    #[props(default)] side: SidebarSide, #[props(default = "Sidebar".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(SidebarContext::expect().zag, "panel", Props::new());
    let recipe = format!("{} {}", sidebar::ROOT_BASE, side.class());
    rsx! { aside { aria_label, tabindex: "-1", onmounted, class: merge(&recipe, &class), ..attributes, {children} } }
}
/// An icon, unless it has children.
#[component]
pub fn SidebarTrigger(
    #[props(default = "Toggle sidebar".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    /// Runs first: `prevent_default()` leaves the sidebar as it is.
    #[props(default)]
    onclick: EventHandler<MouseEvent>,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let onmounted = use_part(SidebarContext::expect().zag, "trigger", Props::new());
    let content = children.unwrap_or_else(|| rsx! { Icon { path: PANEL, class: "h-[18px] w-[18px]" } });
    rsx! {
        button { r#type: "button", aria_label, onmounted, onclick, class: merge(sidebar::TRIGGER, &class), ..attributes, {content} }
    }
}
/// Thin strip at the edge that toggles on click. Mouse only: SidebarTrigger is the
/// accessible control.
#[component]
pub fn SidebarRail(
    #[props(default)] side: SidebarSide, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(SidebarContext::expect().zag, "rail", Props::new());
    let side = match side {
        SidebarSide::Left => RailSide::Left,
        SidebarSide::Right => RailSide::Right,
    };
    let recipe = format!("{} {}", sidebar::RAIL_BASE, side.class());
    rsx! {
        button { r#type: "button", aria_label: "Toggle sidebar", tabindex: "-1", onmounted, class: merge(&recipe, &class), ..attributes }
    }
}
parts! {
    SidebarHeader = div sidebar::HEADER;
    SidebarContent = div sidebar::CONTENT;
    SidebarFooter = div sidebar::FOOTER;
    /// The page beside the sidebar.
    SidebarInset = main sidebar::INSET;
    SidebarGroupLabel = div sidebar::GROUP_LABEL;
    SidebarMenu = ul sidebar::MENU;
    SidebarMenuItem = li sidebar::MENU_ITEM;
    SidebarMenuBadge = span sidebar::MENU_BADGE;
    SidebarMenuSub = ul sidebar::MENU_SUB;
    SidebarMenuSubItem = li sidebar::MENU_SUB_ITEM;
}
#[component]
pub fn SidebarInput(
    #[props(default, into)] value: Model<String>, #[props(default = "Search".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes, extends = input)] attributes: Vec<Attribute>,
) -> Element {
    let value = use_model(value);
    rsx! {
        input {
            r#type: "search",
            aria_label,
            value: value.get(),
            oninput: move |event| value.set(event.value()),
            class: merge(sidebar::INPUT, &class),
            ..attributes,
        }
    }
}
#[component]
pub fn SidebarGroup(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { div { role: "group", class: merge(sidebar::GROUP, &class), ..attributes, {children} } }
}
/// A group that folds under its `label`.
#[component]
pub fn SidebarCollapsibleGroup(
    #[props(into)] label: String, #[props(default = true)] open: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let recipe = format!("{} group/collapsible-group wabi-collapsible", sidebar::GROUP);
    rsx! {
        details { open, class: merge(&recipe, &class), ..attributes,
            summary { class: sidebar::GROUP_SUMMARY,
                span { {label} }
                Icon {
                    path: CHEVRON_RIGHT,
                    class: "ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible-group:rotate-90",
                }
            }
            {children}
        }
    }
}

/// A link with an `href`, a button without. Wrap the text in a `span`: it hides
/// while the sidebar is collapsed, and `tooltip` replaces it then.
#[component]
pub fn SidebarMenuButton(
    #[props(into)] href: Option<String>, /// The page you are on.
    #[props(default)]
    active: bool,
    #[props(into)] tooltip: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    let SidebarContext { zag: parent } = SidebarContext::expect();
    let mut open = use_signal(|| false);
    let props = Props::new().set("open", open()).set("openDelay", 0).set("closeDelay", 0).set("disabled", tooltip.is_none());
    let zag = use_zag(kinds::tooltip, Some(parent), props, move |_, value| open.set(value.is_truthy()));
    let onmounted = use_part(zag, "trigger", Props::new());
    let class = merge(sidebar::MENU_BUTTON, &class);
    let current = active.then_some("page");
    let content = rsx! {
        {children}
        if let Some(text) = tooltip {
            MenuTooltip { zag, text }
        }
    };
    match href {
        Some(href) => rsx! { a { href, "aria-current": current, onmounted, onclick, class, ..attributes, {content} } },
        None => rsx! { button { r#type: "button", "aria-current": current, onmounted, onclick, class, ..attributes, {content} } },
    }
}
#[component]
fn MenuTooltip(zag: crate::zag::Zag, text: String) -> Element {
    let onmounted = use_part(zag, "content", Props::new());
    let content = rsx! { div { onmounted, "data-state": "closed", inert: true, hidden: true, class: tooltip::CONTENT, {text} } };
    use_anchored(zag, tooltip::POSITIONER, content)
}
#[component]
pub fn SidebarMenuAction(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    rsx! { button { r#type: "button", onclick, class: merge(sidebar::MENU_ACTION, &class), ..attributes, {children} } }
}
#[component]
pub fn SidebarMenuSkeleton(
    #[props(default = true)] show_icon: bool, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    rsx! {
        div { class: merge(sidebar::MENU_SKELETON, &class), ..attributes,
            if show_icon {
                div { class: sidebar::MENU_SKELETON_ICON }
            }
            div { class: sidebar::MENU_SKELETON_BAR }
        }
    }
}
/// Holds a SidebarMenuSub, which shows beside the icon on hover or focus while the
/// sidebar is collapsed.
#[component]
pub fn SidebarMenuCollapsible(
    #[props(into)] label: String, /// `icon: rsx! { svg { ... } }`
    icon: Option<Element>, #[props(default)] open: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(SidebarContext::expect().zag, "flyout", Props::new().set("open", open));
    let first = use_first(open);
    rsx! {
        details { open: first, onmounted, class: merge(sidebar::MENU_COLLAPSIBLE, &class), ..attributes,
            summary { class: sidebar::MENU_COLLAPSIBLE_SUMMARY,
                {icon}
                span { {label} }
                Icon {
                    path: CHEVRON_RIGHT,
                    class: "chevron ml-auto h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible:rotate-90",
                }
            }
            {children}
        }
    }
}
#[component]
pub fn SidebarMenuSubButton(
    #[props(into)] href: String, /// The page you are on.
    #[props(default)]
    active: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(default)] onclick: EventHandler<MouseEvent>, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
    children: Element,
) -> Element {
    rsx! {
        a { href, "aria-current": active.then_some("page"), onclick, class: merge(sidebar::MENU_SUB_BUTTON, &class), ..attributes, {children} }
    }
}
