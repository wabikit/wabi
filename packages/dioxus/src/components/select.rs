use dioxus::prelude::*;

use super::checkbox::HIDDEN;
use crate::{
    Model,
    class::merge,
    icon::{CHECK, CHEVRON_DOWN, Icon},
    kinds,
    model::{Bound, use_model},
    part::{expect, use_anchored, use_first},
    recipes::select,
    zag::{Props, Zag, use_part, use_zag},
};

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct SelectOption {
    pub value: String,
    pub label: String,
    pub disabled: bool,
}

impl SelectOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> Self {
        Self { value: value.into(), label: label.into(), disabled: false }
    }
    pub fn disabled(self) -> Self {
        Self { disabled: true, ..self }
    }
}
impl From<&SelectOption> for Props {
    fn from(item: &SelectOption) -> Self {
        Props::new().set("value", &*item.value).set("label", &*item.label).set("disabled", item.disabled)
    }
}

#[derive(Clone, Copy)]
struct SelectContext {
    zag: Zag,
    items: ReadSignal<Vec<SelectOption>>,
    value: Bound<String>,
    placeholder: ReadSignal<String>,
}

impl SelectContext {
    fn expect() -> Self {
        expect("Select")
    }
    fn label(&self, value: &str) -> Option<String> {
        self.items.read().iter().find(|item| item.value == value).map(|item| item.label.clone())
    }
}

/// Pick one option of a list. An empty `value` means nothing is selected.
#[component]
pub fn Select(
    items: ReadSignal<Vec<SelectOption>>, #[props(default, into)] value: Model<String>,
    #[props(default = ReadSignal::new(Signal::new("Select an option".to_string())))] placeholder: ReadSignal<String>,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    /// Moves the content to the end of the app.
    #[props(default = true)]
    portal: bool, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_model(value);
    let chosen = value.get();
    let props = Props::new()
        .set("id", id)
        .set_list("items", items.read().iter().map(Props::from))
        .set("value", &*chosen)
        .set("name", name.clone())
        .set("disabled", disabled)
        .set("portal", portal);
    let zag = use_zag(kinds::select, None, props, move |_, chosen| value.set(chosen.as_string().unwrap_or_default()));
    use_context_provider(|| SelectContext { zag, items, value, placeholder });
    let root = use_part(zag, "root", Props::new());
    let hidden_select = use_part(zag, "hiddenSelect", Props::new());
    // The real <select> submits the value. With nothing selected Zag leaves it
    // empty and the field would be missing: submit "" instead, like a native one.
    let empty_field = name.clone().filter(|_| chosen.is_empty());
    rsx! {
        div { onmounted: root, class: merge(select::ROOT, &class), ..attributes,
            select { onmounted: hidden_select, "aria-hidden": "true", tabindex: "-1", name, style: HIDDEN,
                option { value: "" }
                for item in items() {
                    option { key: "{item.value}", selected: item.value == chosen, value: item.value, {item.label} }
                }
            }
            if let Some(name) = empty_field {
                input { r#type: "hidden", name, value: "", disabled }
            }
            {children}
        }
    }
}

/// Give it an `aria_label`: the visible text is the selected value, not a name.
#[component]
pub fn SelectTrigger(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let SelectContext { zag, .. } = SelectContext::expect();
    let trigger = use_part(zag, "trigger", Props::new());
    let indicator = use_part(zag, "indicator", Props::new());
    rsx! {
        button { r#type: "button", role: "combobox", onmounted: trigger, class: merge(select::TRIGGER, &class), ..attributes,
            {children}
            span { onmounted: indicator, class: select::TRIGGER_INDICATOR,
                Icon { path: CHEVRON_DOWN, class: "h-4 w-4" }
            }
        }
    }
}

/// The label of the selected option, or the placeholder.
#[component]
pub fn SelectValue(#[props(default, into)] class: String) -> Element {
    let context = SelectContext::expect();
    let onmounted = use_part(context.zag, "valueText", Props::new());
    let text = context.label(&context.value.get()).unwrap_or_else(|| context.placeholder.cloned());
    rsx! { span { onmounted, class: merge(select::VALUE, &class), {text} } }
}

#[component]
pub fn SelectContent(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let SelectContext { zag, .. } = SelectContext::expect();
    let onmounted = use_part(zag, "content", Props::new());
    // The content is the listbox and holds the focus. A focusable <ul> with list
    // semantics in between would cut the options off from it.
    let content = rsx! {
        div {
            onmounted,
            role: "listbox",
            "data-state": "closed",
            inert: true,
            hidden: true,
            class: merge(select::CONTENT, &class),
            ..attributes,
            ul { role: "presentation", class: select::LIST, {children} }
        }
    };
    use_anchored(zag, select::POSITIONER, content)
}

/// Shows the label of its option in `items`, unless it has children.
#[component]
pub fn SelectItem(
    #[props(into)] value: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let context = SelectContext::expect();
    let props = Props::new().set("value", &*value);
    let item = use_part(context.zag, "item", props.clone());
    let indicator = use_part(context.zag, "itemIndicator", props.clone());
    let text = use_part(context.zag, "itemText", props);
    let selected = use_first(context.value.get() == value);
    let content = children.unwrap_or_else(|| {
        let label = context.label(&value);
        rsx! { {label} }
    });
    rsx! {
        li { onmounted: item, role: "option", class: merge(select::ITEM, &class), ..attributes,
            span { onmounted: indicator, hidden: !selected, class: select::ITEM_INDICATOR,
                Icon { path: CHECK, class: "h-4 w-4" }
            }
            span { onmounted: text, {content} }
        }
    }
}

/// Heading inside the list; a listbox may not own a bare `<li>`.
#[component]
pub fn SelectLabel(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    rsx! { li { role: "presentation", class: merge(select::LABEL, &class), ..attributes, {children} } }
}
