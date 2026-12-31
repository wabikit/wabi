use dioxus::prelude::*;

use crate::{
    Model,
    class::merge,
    icon::{CHEVRON_DOWN, Icon},
    kinds,
    model::{Bound, use_model},
    part::{expect, parts, use_visibility},
    recipes::{accordion, collapsible},
    zag::{Props, Zag, strings, use_part, use_zag},
};

#[derive(Clone, Copy)]
struct AccordionContext {
    zag: Zag,
    value: Bound<Vec<String>>,
}
impl AccordionContext {
    fn expect() -> Self {
        expect("Accordion")
    }
}

#[component]
pub fn Accordion(
    /// The values of the open items.
    #[props(default, into)]
    value: Model<Vec<String>>,
    /// Lets several stay open.
    #[props(default)]
    multiple: bool,
    /// Lets the last open one close.
    #[props(default = true)]
    collapsible: bool, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_model(value);
    let props = Props::new()
        .set("id", id)
        .set("value", value.get())
        .set("multiple", multiple)
        .set("collapsible", collapsible)
        .set("disabled", disabled);
    let zag = use_zag(kinds::accordion, None, props, move |_, open| value.set(strings(open)));
    use_context_provider(|| AccordionContext { zag, value });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { div { onmounted, ..attributes, {children} } }
}

#[derive(Clone, Copy)]
struct ItemContext {
    value: ReadSignal<String>,
    disabled: ReadSignal<bool>,
}
impl ItemContext {
    fn expect() -> Self {
        expect("AccordionItem")
    }
    fn props(&self) -> Props {
        Props::new().set("value", self.value.cloned()).set("disabled", self.disabled.cloned())
    }
}

#[component]
pub fn AccordionItem(
    value: ReadSignal<String>, #[props(default)] disabled: ReadSignal<bool>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let AccordionContext { zag, .. } = AccordionContext::expect();
    let item = use_context_provider(|| ItemContext { value, disabled });
    let onmounted = use_part(zag, "item", item.props());
    rsx! { div { onmounted, class: merge(accordion::ITEM, &class), ..attributes, {children} } }
}

/// The heading around the trigger. Pick the `level` that fits the page.
#[component]
pub fn AccordionHeader(
    #[props(default = 3)] level: u8, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let class = merge("flex", &class);
    match level {
        2 => rsx! { h2 { class, ..attributes, {children} } },
        4 => rsx! { h4 { class, ..attributes, {children} } },
        5 => rsx! { h5 { class, ..attributes, {children} } },
        6 => rsx! { h6 { class, ..attributes, {children} } },
        _ => rsx! { h3 { class, ..attributes, {children} } },
    }
}

#[component]
pub fn AccordionTrigger(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    /// Runs first: `prevent_default()` keeps the item as it is.
    #[props(default)]
    onclick: EventHandler<MouseEvent>,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let AccordionContext { zag, .. } = AccordionContext::expect();
    let onmounted = use_part(zag, "trigger", ItemContext::expect().props());
    rsx! {
        button { r#type: "button", onmounted, onclick, class: merge(accordion::TRIGGER, &class), ..attributes,
            {children}
            Icon { path: CHEVRON_DOWN, class: accordion::TRIGGER_ICON }
        }
    }
}

#[component]
pub fn AccordionContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let AccordionContext { zag, value } = AccordionContext::expect();
    let item = ItemContext::expect();
    let (state, inert) = use_visibility(value.get().contains(&item.value.cloned()));
    let onmounted = use_part(zag, "content", item.props());
    rsx! {
        div { onmounted, "data-state": state, inert, class: merge(accordion::CONTENT, &class), ..attributes,
            div { class: "overflow-hidden",
                div { class: "pb-4 pt-0", {children} }
            }
        }
    }
}

#[derive(Clone, Copy)]
struct CollapsibleContext {
    zag: Zag,
    open: Bound<bool>,
}
impl CollapsibleContext {
    fn expect() -> Self {
        expect("Collapsible")
    }
}

#[component]
pub fn Collapsible(
    #[props(default, into)] open: Model<bool>, #[props(default)] disabled: bool, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let open = use_model(open);
    let props = Props::new().set("id", id).set("open", open.get()).set("disabled", disabled);
    let zag = use_zag(kinds::collapsible, None, props, move |_, value| open.set(value.is_truthy()));
    use_context_provider(|| CollapsibleContext { zag, open });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { div { onmounted, class: merge(collapsible::ROOT, &class), ..attributes, {children} } }
}
parts! {
    CollapsibleTrigger = button collapsible::TRIGGER, CollapsibleContext "trigger";
}
#[component]
pub fn CollapsibleContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let CollapsibleContext { zag, open } = CollapsibleContext::expect();
    let (state, inert) = use_visibility(open.get());
    let onmounted = use_part(zag, "content", Props::new());
    rsx! {
        div { onmounted, "data-state": state, inert, class: merge(collapsible::CONTENT, &class), ..attributes,
            div { class: "overflow-hidden", {children} }
        }
    }
}
