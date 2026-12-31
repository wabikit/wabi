use leptos::{context::Provider, either::Either, prelude::*};

pub use crate::recipes::sidebar::RootSide as SidebarSide;
use crate::{
    Model,
    class::merge,
    floating::anchored,
    icon::{CHEVRON_RIGHT, Icon, PANEL},
    kinds,
    part::{context, options, parts},
    recipes::{
        sidebar::{self, RailSide},
        tooltip,
    },
    zag::{Props, Zag, attach},
};

options! {
    SidebarVariant { Sidebar = "sidebar", Floating = "floating", Inset = "inset" }
}
context!(SidebarContext, "SidebarProvider");

/// Holds a Sidebar and a SidebarInset, side by side. Cmd or Ctrl + B toggles it.
#[component]
pub fn SidebarProvider(
    #[prop(optional, into)] collapsed: Model<bool>, #[prop(optional)] variant: SidebarVariant,
    /// Where the browser remembers the collapsed state; "" to forget it.
    #[prop(default = "wabi-sidebar".into(), into)]
    persist_key: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || Props::new().set("collapsed", collapsed.get()).set("persistKey", &*persist_key);
    let zag = Zag::new(kinds::sidebar, None, props, move |_, value| collapsed.set(value.is_truthy()));
    let recipe = format!("{}{}", sidebar::PROVIDER, if variant == SidebarVariant::Inset { " bg-sidebar" } else { "" });
    view! {
        <Provider value=SidebarContext { zag }>
            <div
                use:attach=zag.part("root")
                data-state=if collapsed.get_untracked() { "collapsed" } else { "expanded" }
                data-mobile="closed"
                data-variant=variant.as_str()
                class=move || merge(&recipe, class)
            >
                <div aria-hidden="true" use:attach=zag.part("backdrop") class=sidebar::BACKDROP></div>
                {children()}
            </div>
        </Provider>
    }
}

/// Must be a direct child of SidebarProvider.
#[component]
pub fn Sidebar(
    #[prop(optional)] side: SidebarSide, #[prop(default = "Sidebar".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let SidebarContext { zag } = SidebarContext::expect();
    let recipe = format!("{} {}", sidebar::ROOT_BASE, side.class());
    view! {
        <aside aria-label=aria_label tabindex="-1" use:attach=zag.part("panel") class=move || merge(&recipe, class)>
            {children()}
        </aside>
    }
}
/// An icon, unless it has children.
#[component]
pub fn SidebarTrigger(
    #[prop(default = "Toggle sidebar".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    #[prop(optional)] children: Option<Children>,
) -> impl IntoView {
    let SidebarContext { zag } = SidebarContext::expect();
    view! {
        <button type="button" aria-label=aria_label use:attach=zag.part("trigger") class=move || merge(sidebar::TRIGGER, class)>
            {match children {
                Some(children) => children(),
                None => view! { <Icon path=PANEL class="h-[18px] w-[18px]" /> }.into_any(),
            }}
        </button>
    }
}
/// Thin strip at the edge that toggles on click. Mouse only: SidebarTrigger is the
/// accessible control.
#[component]
pub fn SidebarRail(
    #[prop(optional)] side: SidebarSide,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let SidebarContext { zag } = SidebarContext::expect();
    let side = match side {
        SidebarSide::Left => RailSide::Left,
        SidebarSide::Right => RailSide::Right,
    };
    let recipe = format!("{} {}", sidebar::RAIL_BASE, side.class());
    view! {
        <button type="button" aria-label="Toggle sidebar" tabindex="-1" use:attach=zag.part("rail") class=move || merge(&recipe, class)></button>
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
    #[prop(optional, into)] value: Model<String>, #[prop(default = "Search".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! {
        <input
            type="search"
            aria-label=aria_label
            value=value.get_untracked()
            prop:value=move || value.get()
            on:input=move |event| value.set(event_target_value(&event))
            class=move || merge(sidebar::INPUT, class)
        />
    }
}
#[component]
pub fn SidebarGroup(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <div role="group" class=move || merge(sidebar::GROUP, class)>{children()}</div> }
}
/// A group that folds under its `label`.
#[component]
pub fn SidebarCollapsibleGroup(
    #[prop(into)] label: String, #[prop(default = true)] open: bool,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let recipe = format!("{} group/collapsible-group wabi-collapsible", sidebar::GROUP);
    view! {
        <details open=open class=move || merge(&recipe, class)>
            <summary class=sidebar::GROUP_SUMMARY>
                <span>{label}</span>
                <Icon
                    path=CHEVRON_RIGHT
                    class="ml-auto h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible-group:rotate-90"
                />
            </summary>
            {children()}
        </details>
    }
}

/// A link with an `href`, a button without. Wrap the text in a `<span>`: it hides
/// while the sidebar is collapsed, and `tooltip` replaces it then.
#[component]
pub fn SidebarMenuButton(
    #[prop(optional, into)] href: Option<String>, /// The page you are on.
    #[prop(optional, into)]
    active: Signal<bool>,
    #[prop(optional, into)] tooltip: Option<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let class = move || merge(sidebar::MENU_BUTTON, class);
    let current = move || active.get().then_some("page");
    let element = move |children: AnyView| match href {
        Some(href) => Either::Left(view! { <a href=href aria-current=current class=class>{children}</a> }),
        None => Either::Right(view! { <button type="button" aria-current=current class=class>{children}</button> }),
    };
    let Some(text) = tooltip else { return element(children()).into_any() };
    let SidebarContext { zag: parent } = SidebarContext::expect();
    let props = || Props::new().set("open", false).set("openDelay", 0).set("closeDelay", 0);
    let zag = Zag::new(kinds::tooltip, Some(parent), props, |_, _| {});
    let content = view! { <div use:attach=zag.part("content") data-state="closed" inert hidden class=tooltip::CONTENT>{text}</div> };
    let content = anchored(zag, tooltip::POSITIONER, content.into_any());
    let children = view! { {children()} {content} }.into_any();
    element(children).directive(attach, zag.part("trigger")).into_any()
}
#[component]
pub fn SidebarMenuAction(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! { <button type="button" class=move || merge(sidebar::MENU_ACTION, class)>{children()}</button> }
}
#[component]
pub fn SidebarMenuSkeleton(
    #[prop(default = true)] show_icon: bool,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! {
        <div class=move || merge(sidebar::MENU_SKELETON, class)>
            {show_icon.then(|| view! { <div class=sidebar::MENU_SKELETON_ICON></div> })} <div class=sidebar::MENU_SKELETON_BAR></div>
        </div>
    }
}
/// Holds a SidebarMenuSub, which shows beside the icon on hover or focus while the
/// sidebar is collapsed.
#[component]
pub fn SidebarMenuCollapsible(
    #[prop(into)] label: String, /// `icon=|| view! { <svg ... /> }`
    #[prop(optional, into)]
    icon: Option<ViewFn>,
    #[prop(optional)] open: bool, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let SidebarContext { zag } = SidebarContext::expect();
    let props = move || Props::new().set("open", open);
    view! {
        <details open=open use:attach=zag.part_with("flyout", props) class=move || merge(sidebar::MENU_COLLAPSIBLE, class)>
            <summary class=sidebar::MENU_COLLAPSIBLE_SUMMARY>
                {icon.map(|icon| icon.run())} <span>{label}</span>
                <Icon
                    path=CHEVRON_RIGHT
                    class="chevron ml-auto h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none group-[[open]]/collapsible:rotate-90"
                />
            </summary>
            {children()}
        </details>
    }
}
#[component]
pub fn SidebarMenuSubButton(
    #[prop(into)] href: String, /// The page you are on.
    #[prop(optional, into)]
    active: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    view! {
        <a href=href aria-current=move || active.get().then_some("page") class=move || merge(sidebar::MENU_SUB_BUTTON, class)>
            {children()}
        </a>
    }
}
