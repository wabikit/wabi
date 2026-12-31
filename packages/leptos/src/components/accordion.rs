use leptos::{context::Provider, prelude::*};

use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_DOWN, Icon},
    kinds,
    part::{context, expect, parts},
    recipes::{accordion, collapsible},
    zag::{Props, Zag, attach, optional, strings},
};

context!(AccordionContext, "Accordion");

#[component]
pub fn Accordion(
    /// The values of the open items.
    #[prop(optional, into)]
    value: Model<Vec<String>>,
    /// Lets several stay open.
    #[prop(optional)]
    multiple: bool,
    /// Lets the last open one close.
    #[prop(default = true)]
    collapsible: bool, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] id: MaybeProp<String>, #[prop(optional, into)] class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", value.get())
            .set("multiple", multiple)
            .set("collapsible", collapsible)
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::accordion, None, props, move |_, open| value.set(strings(open)));
    view! {
        <Provider value=AccordionContext { zag }>
            <Provider value=value>
                <div use:attach=zag.part("root") class=move || class.get()>{children()}</div>
            </Provider>
        </Provider>
    }
}

#[derive(Clone)]
struct ItemContext {
    value: String,
    disabled: Signal<bool>,
}
impl ItemContext {
    fn props(&self) -> impl Fn() -> Props + Send + Sync + 'static {
        let Self { value, disabled } = self.clone();
        move || Props::new().set("value", &*value).set("disabled", disabled.get())
    }
}

#[component]
pub fn AccordionItem(
    #[prop(into)] value: String, #[prop(optional, into)] disabled: Signal<bool>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let AccordionContext { zag } = AccordionContext::expect();
    let item = ItemContext { value, disabled };
    let props = item.props();
    view! {
        <Provider value=item>
            <div use:attach=zag.part_with("item", props) class=move || merge(accordion::ITEM, class)>{children()}</div>
        </Provider>
    }
}

/// The heading around the trigger. Pick the `level` that fits the page.
#[component]
pub fn AccordionHeader(
    #[prop(default = 3)] level: u8, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    use leptos::html::{h2, h3, h4, h5, h6};
    macro_rules! heading {
        ($tag:ident) => {
            $tag().class(move || merge("flex", class)).child(children()).into_any()
        };
    }
    match level {
        2 => heading!(h2),
        4 => heading!(h4),
        5 => heading!(h5),
        6 => heading!(h6),
        _ => heading!(h3),
    }
}

#[component]
pub fn AccordionTrigger(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let AccordionContext { zag } = AccordionContext::expect();
    let props = expect::<ItemContext>("AccordionItem").props();
    view! {
        <button type="button" use:attach=zag.part_with("trigger", props) class=move || merge(accordion::TRIGGER, class)>
            {children()}
            <Icon path=CHEVRON_DOWN class=accordion::TRIGGER_ICON />
        </button>
    }
}

#[component]
pub fn AccordionContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let AccordionContext { zag } = AccordionContext::expect();
    let item = expect::<ItemContext>("AccordionItem");
    let open = expect::<Model<Vec<String>>>("Accordion").get_untracked().contains(&item.value);
    view! {
        <div
            use:attach=zag.part_with("content", item.props())
            data-state=if open { "open" } else { "closed" }
            inert=!open
            class=move || merge(accordion::CONTENT, class)
        >
            <div class="overflow-hidden">
                <div class="pb-4 pt-0">{children()}</div>
            </div>
        </div>
    }
}

#[derive(Clone, Copy)]
struct CollapsibleContext {
    zag: Zag,
    open: bool,
}
impl CollapsibleContext {
    fn expect() -> Self {
        expect("Collapsible")
    }
}

#[component]
pub fn Collapsible(
    #[prop(optional, into)] open: Model<bool>, #[prop(optional, into)] disabled: Signal<bool>,
    #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || Props::new().set("id", optional(id)).set("open", open.get()).set("disabled", disabled.get());
    let zag = Zag::new(kinds::collapsible, None, props, move |_, value| open.set(value.is_truthy()));
    view! {
        <Provider value=CollapsibleContext { zag, open: open.get_untracked() }>
            <div use:attach=zag.part("root") class=move || merge(collapsible::ROOT, class)>{children()}</div>
        </Provider>
    }
}
parts! {
    CollapsibleTrigger = button collapsible::TRIGGER, CollapsibleContext "trigger";
}
#[component]
pub fn CollapsibleContent(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let CollapsibleContext { zag, open } = CollapsibleContext::expect();
    view! {
        <div
            use:attach=zag.part("content")
            data-state=if open { "open" } else { "closed" }
            inert=!open
            class=move || merge(collapsible::CONTENT, class)
        >
            <div class="overflow-hidden">{children()}</div>
        </div>
    }
}
