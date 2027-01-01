use dioxus::prelude::*;

use super::checkbox::HIDDEN;
use crate::{
    Model,
    class::merge,
    kinds,
    model::{Bound, use_model},
    part::{expect, hidden_field, parts, use_first},
    recipes::{radio_group, rating_group},
    zag::{Props, Zag, use_part, use_zag},
};

#[derive(Clone, Copy)]
struct RadioContext {
    zag: Zag,
    value: Bound<String>,
    name: Signal<Option<String>>,
}

/// An empty `value` means nothing is chosen. Give it an `aria_label`.
#[component]
pub fn RadioGroup(
    #[props(default, into)] value: Model<String>, /// Submits it with a form.
    #[props(into)]
    name: Option<String>,
    #[props(default)] disabled: bool, #[props(into)] id: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_model(value);
    let props = Props::new().set("id", id).set("name", name.clone()).set("value", value.get()).set("disabled", disabled);
    let zag = use_zag(kinds::radio_group, None, props, move |_, chosen| value.set(chosen.as_string().unwrap_or_default()));
    use_context_provider(|| RadioContext { zag, value, name: Signal::new(name) });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { div { role: "radiogroup", onmounted, class: merge(radio_group::ROOT, &class), ..attributes, {children} } }
}
#[component]
pub fn RadioGroupItem(
    #[props(into)] value: String, #[props(default)] disabled: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let RadioContext { zag, value: chosen, name } = expect("RadioGroup");
    let checked = use_first(chosen.get() == value);
    let state = if checked { "checked" } else { "unchecked" };
    let props = Props::new().set("value", &*value).set("disabled", disabled);
    let item = use_part(zag, "item", props.clone());
    let input = use_part(zag, "hiddenInput", props.clone());
    let control = use_part(zag, "control", props.clone());
    let indicator = use_part(zag, "indicator", props.clone());
    let text = use_part(zag, "text", props);
    rsx! {
        label { onmounted: item, class: merge(radio_group::ITEM, &class), ..attributes,
            input { r#type: "radio", onmounted: input, name: name(), value, initial_checked: checked, style: HIDDEN }
            span { onmounted: control, "data-state": state, class: radio_group::CONTROL,
                span { onmounted: indicator, "data-state": state, class: radio_group::INDICATOR }
            }
            span { onmounted: text, {children} }
        }
    }
}

#[derive(Clone, Copy)]
struct RatingContext {
    zag: Zag,
    count: ReadSignal<u32>,
}
impl RatingContext {
    fn expect() -> Self {
        expect("RatingGroup")
    }
}

/// Shows `count` stars unless it has children.
#[component]
pub fn RatingGroup(
    #[props(default, into)] value: Model<f64>, #[props(default = ReadSignal::new(Signal::new(5)))] count: ReadSignal<u32>,
    #[props(default)] allow_half: bool, #[props(default)] read_only: bool,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let value = use_model(value);
    let stars = value.get();
    let props = Props::new()
        .set("id", id)
        .set("value", stars)
        .set("count", count())
        .set("allowHalf", allow_half)
        .set("readOnly", read_only)
        .set("disabled", disabled);
    let zag = use_zag(kinds::rating_group, None, props, move |_, stars| value.set(stars.as_f64().unwrap_or_default()));
    use_context_provider(|| RatingContext { zag, count });
    let onmounted = use_part(zag, "root", Props::new());
    let text = if stars > 0.0 { stars.to_string() } else { String::new() };
    rsx! {
        div { onmounted, class: merge(rating_group::ROOT, &class), ..attributes,
            {children.unwrap_or_else(|| rsx! { RatingGroupControl {} })}
            {hidden_field(name, text, disabled)}
        }
    }
}
parts! {
    RatingGroupLabel = label rating_group::LABEL, RatingContext "label";
}
/// The stars. Without a RatingGroupLabel, give it an `aria_label`.
#[component]
pub fn RatingGroupControl(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let RatingContext { zag, count } = RatingContext::expect();
    let onmounted = use_part(zag, "control", Props::new());
    let stars = children.unwrap_or_else(|| {
        rsx! {
            for index in 1..=count() {
                RatingGroupItem { key: "{index}", index }
            }
        }
    });
    rsx! { div { onmounted, class: merge(rating_group::CONTROL, &class), ..attributes, {stars} } }
}

const STAR: &str = "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

#[component]
pub fn RatingGroupItem(
    /// Its star, from one.
    index: u32, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let RatingContext { zag, .. } = RatingContext::expect();
    let onmounted = use_part(zag, "item", Props::new().set("index", index));
    rsx! {
        span { onmounted, class: merge(rating_group::ITEM, &class), ..attributes,
            svg {
                "aria-hidden": "true",
                view_box: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                stroke_width: "2",
                class: "absolute inset-0 h-full w-full",
                path { d: STAR }
            }
            svg {
                "aria-hidden": "true",
                view_box: "0 0 24 24",
                fill: "currentColor",
                class: "absolute inset-0 h-full w-full text-yellow-400 opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]",
                path { d: STAR }
            }
        }
    }
}
