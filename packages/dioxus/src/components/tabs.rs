use dioxus::prelude::*;

use crate::{
    Model,
    class::merge,
    kinds,
    model::{Bound, use_model},
    part::{expect, options, parts, use_first},
    recipes::tabs,
    zag::{Props, Zag, use_part, use_zag},
};

options! {
    TabsVariant { Standard = "standard", Pill = "pill", Underline = "underline" }
    /// Whether the arrow keys open a tab, or only move to it.
    TabsActivation { Automatic = "automatic", Manual = "manual" }
}

#[derive(Clone, Copy)]
struct TabsContext {
    zag: Zag,
    value: Bound<String>,
}
impl TabsContext {
    fn expect() -> Self {
        expect("Tabs")
    }
}

#[component]
pub fn Tabs(
    /// The value of the open tab.
    #[props(default, into)]
    value: Model<String>, #[props(default)] variant: TabsVariant,
    #[props(default)] activation: TabsActivation, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_model(value);
    let props = Props::new().set("id", id).set("value", value.get()).set("activationMode", activation.as_str());
    let zag = use_zag(kinds::tabs, None, props, move |_, tab| value.set(tab.as_string().unwrap_or_default()));
    use_context_provider(|| TabsContext { zag, value });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { div { onmounted, "data-variant": variant.as_str(), class: merge(tabs::ROOT, &class), ..attributes, {children} } }
}
parts! {
    /// Give it an `aria_label`.
    TabsList = div tabs::LIST, TabsContext "list";
}
#[component]
pub fn TabsTrigger(
    #[props(into)] value: String, #[props(default)] disabled: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    /// Runs first: `prevent_default()` keeps the open tab.
    #[props(default)]
    onclick: EventHandler<MouseEvent>,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let TabsContext { zag, value: open } = TabsContext::expect();
    let selected = use_first(open.get() == value);
    let onmounted = use_part(zag, "trigger", Props::new().set("value", value).set("disabled", disabled));
    rsx! {
        button {
            r#type: "button",
            role: "tab",
            "aria-selected": if selected { "true" } else { "false" },
            onmounted,
            onclick,
            class: merge(tabs::TRIGGER, &class),
            ..attributes,
            {children}
        }
    }
}
#[component]
pub fn TabsContent(
    #[props(into)] value: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let TabsContext { zag, value: open } = TabsContext::expect();
    let hidden = use_first(open.get() != value);
    let onmounted = use_part(zag, "content", Props::new().set("value", value));
    rsx! { div { role: "tabpanel", hidden, onmounted, class: merge(tabs::CONTENT, &class), ..attributes, {children} } }
}
