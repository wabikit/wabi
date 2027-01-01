use dioxus::prelude::*;

pub use crate::recipes::separator::Orientation;
use crate::{
    class::merge,
    recipes::{progress, separator, skeleton},
};

#[component]
pub fn Progress(
    #[props(into)] value: f64, #[props(default = 100.0, into)] max: f64,
    #[props(default = "Progress".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let missing = 100.0 - (value / max * 100.0).clamp(0.0, 100.0);
    rsx! {
        div {
            role: "progressbar",
            aria_label,
            "aria-valuemin": "0",
            "aria-valuemax": "{max}",
            "aria-valuenow": "{value}",
            class: merge(progress::ROOT, &class),
            ..attributes,
            div { class: progress::BAR, style: "transform:translateX(-{missing}%)" }
        }
    }
}

#[component]
pub fn Separator(
    #[props(default)] orientation: Orientation,
    /// Hidden from assistive technology. Set it to false when the split means something.
    #[props(default = true)]
    decorative: bool,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let recipe = format!("{} {} border-0", separator::ROOT, orientation.class());
    rsx! {
        div {
            role: if decorative { "none" } else { "separator" },
            "aria-orientation": (!decorative).then(|| orientation.as_str()),
            class: merge(&recipe, &class),
            ..attributes,
        }
    }
}

#[component]
pub fn Skeleton(
    #[props(default = "Loading…".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    rsx! { div { role: "status", "aria-busy": "true", aria_label, class: merge(skeleton::ROOT, &class), ..attributes } }
}
