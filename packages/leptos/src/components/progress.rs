use leptos::prelude::*;

pub use crate::recipes::separator::Orientation;
use crate::{
    class::merge,
    recipes::{progress, separator, skeleton},
};

#[component]
pub fn Progress(
    #[prop(into)] value: Signal<f64>, #[prop(default = 100.0.into(), into)] max: Signal<f64>,
    #[prop(default = "Progress".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let missing = move || 100.0 - (value.get() / max.get() * 100.0).clamp(0.0, 100.0);
    view! {
        <div
            role="progressbar"
            aria-label=aria_label
            aria-valuemin="0"
            aria-valuemax=move || max.get().to_string()
            aria-valuenow=move || value.get().to_string()
            class=move || merge(progress::ROOT, class)
        >
            <div class=progress::BAR style:transform=move || format!("translateX(-{}%)", missing())></div>
        </div>
    }
}

#[component]
pub fn Separator(
    #[prop(optional)] orientation: Orientation,
    /// Hidden from assistive technology. Set it to false when the split means something.
    #[prop(default = true)]
    decorative: bool,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let recipe = format!("{} {} border-0", separator::ROOT, orientation.class());
    view! {
        <div
            role=if decorative { "none" } else { "separator" }
            aria-orientation=(!decorative).then(|| orientation.as_str())
            class=move || merge(&recipe, class)
        ></div>
    }
}

#[component]
pub fn Skeleton(
    #[prop(default = "Loading…".into(), into)] aria_label: String,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    view! { <div role="status" aria-busy="true" aria-label=aria_label class=move || merge(skeleton::ROOT, class)></div> }
}
