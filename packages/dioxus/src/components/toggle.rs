use dioxus::prelude::*;

pub use crate::recipes::toggle::{Appearance as ToggleAppearance, Size as ToggleSize};
use crate::{
    Model,
    class::merge,
    kinds,
    model::use_model,
    part::{context, hidden_fields, use_first},
    recipes::{toggle, toggle_group},
    zag::{Props, strings, use_part, use_zag},
};

/// A button that stays pressed.
#[component]
pub fn Toggle(
    #[props(default, into)] pressed: Model<bool>, #[props(default)] appearance: ToggleAppearance, #[props(default)] size: ToggleSize,
    #[props(default)] disabled: bool, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let pressed = use_model(pressed);
    let props = Props::new().set("pressed", pressed.get()).set("disabled", disabled);
    let zag = use_zag(kinds::toggle, None, props, move |_, value| pressed.set(value.is_truthy()));
    let onmounted = use_part(zag, "root", Props::new());
    let (aria, state) = use_first(if pressed.get() { ("true", "on") } else { ("false", "off") });
    let recipe = format!("{} {} {}", toggle::ROOT, appearance.class(), size.class());
    rsx! {
        button {
            r#type: "button",
            onmounted,
            "aria-pressed": aria,
            "data-state": state,
            class: merge(&recipe, &class),
            ..attributes,
            {children}
        }
    }
}

context!(ToggleGroupContext, "ToggleGroup");

/// Give it an `aria_label`.
#[component]
pub fn ToggleGroup(
    /// The pressed values.
    #[props(default, into)]
    value: Model<Vec<String>>,
    /// Lets several stay pressed.
    #[props(default)]
    multiple: bool,
    /// Submits them with a form, as `name[]` when there can be several.
    #[props(into)]
    name: Option<String>,
    #[props(default)] disabled: bool, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_model(value);
    let props = Props::new().set("id", id).set("value", value.get()).set("multiple", multiple).set("disabled", disabled);
    let zag = use_zag(kinds::toggle_group, None, props, move |_, pressed| value.set(strings(pressed)));
    use_context_provider(|| ToggleGroupContext { zag });
    let onmounted = use_part(zag, "root", Props::new());
    let fields = name.map_or_else(Vec::new, |name| {
        let name = if multiple { format!("{name}[]") } else { name };
        value.get().into_iter().map(|value| (name.clone(), value)).collect()
    });
    rsx! {
        div { onmounted, class: merge(toggle_group::ROOT, &class), ..attributes, {children} {hidden_fields(fields, disabled)} }
    }
}
#[component]
pub fn ToggleGroupItem(
    #[props(into)] value: String, #[props(default)] disabled: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let ToggleGroupContext { zag } = ToggleGroupContext::expect();
    let onmounted = use_part(zag, "item", Props::new().set("value", value).set("disabled", disabled));
    rsx! { button { r#type: "button", onmounted, class: merge(toggle_group::ITEM, &class), ..attributes, {children} } }
}
