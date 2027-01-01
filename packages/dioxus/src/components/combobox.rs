use dioxus::prelude::*;

use super::select::SelectOption;
use crate::{
    Model,
    class::merge,
    icon::{CHECK, CHEVRON_DOWN, Icon},
    kinds,
    model::use_model,
    part::{expect, hidden_field, parts, use_anchored},
    recipes::combobox,
    zag::{Props, Zag, use_part, use_zag},
};

#[derive(Clone, Copy)]
struct ComboboxContext {
    zag: Zag,
    items: ReadSignal<Vec<SelectOption>>,
}
impl ComboboxContext {
    fn expect() -> Self {
        expect("Combobox")
    }
}

/// An option picked by typing. An empty `value` means nothing is selected.
///
/// Typing filters `items` by label. For results of a server set `filter: false` and
/// replace `items` on `on_search`.
#[component]
pub fn Combobox(
    items: ReadSignal<Vec<SelectOption>>, #[props(default, into)] value: Model<String>,
    #[props(default = "Select an option...".to_string(), into)] placeholder: String, #[props(default = true)] filter: bool,
    /// Receives the text being typed.
    #[props(default)]
    on_search: EventHandler<String>,
    /// Moves the content to the end of the app.
    #[props(default = true)]
    portal: bool,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_model(value);
    let props = Props::new()
        .set("id", id)
        .set_list("items", items.read().iter().map(Props::from))
        .set("value", value.get())
        .set("placeholder", placeholder)
        .set("filter", filter)
        .set("portal", portal)
        .set("disabled", disabled);
    let zag = use_zag(kinds::combobox, None, props, move |name, event| {
        let text = event.as_string().unwrap_or_default();
        if name == "value" { value.set(text) } else { on_search.call(text) }
    });
    use_context_provider(|| ComboboxContext { zag, items });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! {
        div { onmounted, class: merge(combobox::ROOT, &class), ..attributes, {children} {hidden_field(name, value.get(), disabled)} }
    }
}
parts! {
    ComboboxLabel = label combobox::LABEL, ComboboxContext "label";
    ComboboxControl = div combobox::CONTROL, ComboboxContext "control";
}
/// Without a ComboboxLabel, give it an `aria_label`.
#[component]
pub fn ComboboxInput(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(ComboboxContext::expect().zag, "input", Props::new());
    rsx! { input { onmounted, class: merge(combobox::INPUT, &class), ..attributes } }
}
#[component]
pub fn ComboboxTrigger(
    #[props(default = "Toggle options".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(ComboboxContext::expect().zag, "trigger", Props::new().set("ariaLabel", &*aria_label));
    rsx! {
        button { r#type: "button", aria_label, onmounted, class: merge(combobox::TRIGGER, &class), ..attributes,
            Icon { path: CHEVRON_DOWN, class: "h-4 w-4" }
        }
    }
}
/// Shows every item that matches, unless it has children.
#[component]
pub fn ComboboxContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let ComboboxContext { zag, items } = ComboboxContext::expect();
    let onmounted = use_part(zag, "content", Props::new());
    let options = children.unwrap_or_else(|| {
        rsx! {
            for item in items() {
                ComboboxItem { key: "{item.value}", value: item.value }
            }
        }
    });
    let content = rsx! {
        ul {
            onmounted,
            role: "listbox",
            "data-state": "closed",
            inert: true,
            hidden: true,
            class: merge(combobox::CONTENT, &class),
            ..attributes,
            {options}
        }
    };
    use_anchored(zag, combobox::POSITIONER, content)
}
/// Shows the label of its option in `items`, unless it has children.
#[component]
pub fn ComboboxItem(
    #[props(into)] value: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let ComboboxContext { zag, items } = ComboboxContext::expect();
    let props = Props::new().set("value", &*value);
    let item = use_part(zag, "item", props.clone());
    let text = use_part(zag, "itemText", props.clone());
    let indicator = use_part(zag, "itemIndicator", props);
    let content = children.unwrap_or_else(|| {
        let label = items.read().iter().find(|item| item.value == value).map(|item| item.label.clone());
        rsx! { {label} }
    });
    rsx! {
        li { onmounted: item, role: "option", class: merge(combobox::ITEM, &class), ..attributes,
            span { onmounted: text, {content} }
            span { onmounted: indicator, hidden: true, class: combobox::ITEM_INDICATOR,
                Icon { path: CHECK, class: "h-4 w-4" }
            }
        }
    }
}

macro_rules! status {
    ($name:ident, $recipe:literal) => {
        /// Place it outside ComboboxContent, inside an `if`.
        #[component]
        pub fn $name(
            /// Your classes win over the built-in ones.
            #[props(default, into)]
            class: String,
            #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
        ) -> Element {
            rsx! {
                div { "aria-live": "polite", "aria-atomic": "true", class: merge($recipe, &class), ..attributes, {children} }
            }
        }
    };
}
status!(ComboboxLoading, "px-2 py-1.5 text-sm text-muted-foreground");
status!(ComboboxError, "px-2 py-1.5 text-sm text-destructive");
