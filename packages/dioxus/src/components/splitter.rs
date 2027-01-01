use dioxus::prelude::*;

use super::Orientation;
use crate::{
    Model,
    class::merge,
    kinds,
    model::use_model,
    part::context,
    recipes::splitter,
    zag::{Props, numbers, use_part, use_zag},
};

context!(SplitterContext, "Splitter");

/// The limits of a panel, in percentages.
#[derive(Clone, Debug, PartialEq)]
pub struct SplitterLimits {
    pub id: String,
    pub min: Option<f64>,
    pub max: Option<f64>,
}
impl SplitterLimits {
    pub fn new(id: impl Into<String>) -> Self {
        Self { id: id.into(), min: None, max: None }
    }
    pub fn min(self, min: f64) -> Self {
        Self { min: Some(min), ..self }
    }
    pub fn max(self, max: f64) -> Self {
        Self { max: Some(max), ..self }
    }
}
impl From<&SplitterLimits> for Props {
    fn from(panel: &SplitterLimits) -> Self {
        Props::new().set("id", &*panel.id).set("minSize", panel.min).set("maxSize", panel.max)
    }
}

/// Fills its parent: set the size there.
#[component]
pub fn Splitter(
    panels: Vec<SplitterLimits>, /// Percentages; equal parts when empty.
    #[props(default, into)]
    size: Model<Vec<f64>>,
    #[props(default)] orientation: Orientation, #[props(into)] id: Option<String>,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let size = use_model(size);
    let props = Props::new()
        .set("id", id)
        .set_list("panels", panels.iter().map(Props::from))
        .set_list("size", size.get())
        .set("orientation", orientation.as_str());
    let zag = use_zag(kinds::splitter, None, props, move |_, sizes| size.set(numbers(sizes)));
    use_context_provider(|| SplitterContext { zag });
    let onmounted = use_part(zag, "root", Props::new());
    rsx! { div { onmounted, ..attributes, {children} } }
}
#[component]
pub fn SplitterPanel(
    #[props(into)] id: String, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let onmounted = use_part(SplitterContext::expect().zag, "panel", Props::new().set("id", id));
    rsx! { div { onmounted, class: merge(splitter::PANEL, &class), ..attributes, {children} } }
}
/// `id` joins the panels at each side: "left:right".
#[component]
pub fn SplitterResizeTrigger(
    #[props(into)] id: String, #[props(default = "Resize panels".to_string(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let props = Props::new().set("id", id).set("ariaLabel", aria_label);
    let onmounted = use_part(SplitterContext::expect().zag, "resizeTrigger", props);
    rsx! { div { role: "separator", onmounted, class: merge(splitter::RESIZE_TRIGGER, &class), ..attributes } }
}
