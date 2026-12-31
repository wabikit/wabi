use leptos::{context::Provider, prelude::*};
use wasm_bindgen::JsValue;

use super::{Orientation, slider::array};
use crate::{
    Model,
    class::merge,
    kinds,
    part::context,
    recipes::splitter,
    zag::{Props, Zag, attach, numbers, optional},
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

/// Fills its parent: set the size there.
#[component]
pub fn Splitter(
    #[prop(into)] panels: Signal<Vec<SplitterLimits>>,
    /// Percentages; equal parts when empty.
    #[prop(optional, into)]
    size: Model<Vec<f64>>,
    #[prop(optional)] orientation: Orientation, #[prop(optional, into)] id: MaybeProp<String>,
    #[prop(optional, into)] class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let number = |value: Option<f64>| value.map_or(JsValue::UNDEFINED, JsValue::from);
    let props = move || {
        let panel =
            |panel: SplitterLimits| Props::new().set("id", &*panel.id).set("minSize", number(panel.min)).set("maxSize", number(panel.max));
        Props::new()
            .set("id", optional(id))
            .set("panels", array(panels.get().into_iter().map(panel)))
            .set("size", array(size.get()))
            .set("orientation", orientation.as_str())
    };
    let zag = Zag::new(kinds::splitter, None, props, move |_, sizes| size.set(numbers(sizes)));
    view! {
        <Provider value=SplitterContext { zag }>
            <div use:attach=zag.part("root") class=move || class.get()>{children()}</div>
        </Provider>
    }
}
#[component]
pub fn SplitterPanel(
    #[prop(into)] id: String, /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
    children: Children,
) -> impl IntoView {
    let SplitterContext { zag } = SplitterContext::expect();
    let props = move || Props::new().set("id", &*id);
    view! { <div use:attach=zag.part_with("panel", props) class=move || merge(splitter::PANEL, class)>{children()}</div> }
}
/// `id` joins the panels at each side: "left:right".
#[component]
pub fn SplitterResizeTrigger(
    #[prop(into)] id: String, #[prop(default = "Resize panels".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let SplitterContext { zag } = SplitterContext::expect();
    let props = move || Props::new().set("id", &*id).set("ariaLabel", &*aria_label);
    view! {
        <div role="separator" use:attach=zag.part_with("resizeTrigger", props) class=move || merge(splitter::RESIZE_TRIGGER, class)></div>
    }
}
