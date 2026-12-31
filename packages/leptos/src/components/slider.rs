use js_sys::Array;
use leptos::{context::Provider, prelude::*};
use wasm_bindgen::JsValue;

use super::Orientation;
use crate::{
    OneOrMany,
    class::merge,
    kinds,
    part::{expect, hidden_fields, parts},
    recipes::slider,
    zag::{Props, Zag, attach, numbers, optional},
};

#[derive(Clone, Copy)]
struct SliderContext {
    zag: Zag,
    vertical: bool,
}
impl SliderContext {
    fn expect() -> Self {
        expect("Slider")
    }
}

pub(crate) fn array<T: Into<JsValue>>(items: impl IntoIterator<Item = T>) -> Array {
    items.into_iter().map(Into::into).collect()
}

/// `value` is a number, or a `Vec` with the minimum and the maximum of a range,
/// which submits as `name[min]` and `name[max]`.
#[component]
pub fn Slider(
    #[prop(optional, into)] value: OneOrMany<f64>, #[prop(default = 0.0.into(), into)] min: Signal<f64>,
    #[prop(default = 100.0.into(), into)] max: Signal<f64>, #[prop(default = 1.0.into(), into)] step: Signal<f64>,
    #[prop(optional)] orientation: Orientation, /// Submits it with a form.
    #[prop(optional, into)]
    name: MaybeProp<String>,
    #[prop(optional, into)] disabled: Signal<bool>, #[prop(optional, into)] id: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let props = move || {
        Props::new()
            .set("id", optional(id))
            .set("value", array(value.get()))
            .set("min", min.get())
            .set("max", max.get())
            .set("step", step.get())
            .set("orientation", orientation.as_str())
            .set("disabled", disabled.get())
    };
    let zag = Zag::new(kinds::slider, None, props, move |_, values| value.set(numbers(values)));
    let fields = move || {
        let Some(name) = name.get() else { return Vec::new() };
        let names = if value.many { vec![format!("{name}[min]"), format!("{name}[max]")] } else { vec![name] };
        names.into_iter().zip(value.get().iter().map(f64::to_string)).collect()
    };
    let vertical = orientation == Orientation::Vertical;
    let recipe = if vertical { "relative flex flex-col items-center h-48 w-5" } else { "relative flex flex-col w-full" };
    view! {
        <Provider value=SliderContext { zag, vertical }>
            <div use:attach=zag.part("root") class=move || merge(recipe, class)>{children()} {hidden_fields(fields, disabled)}</div>
        </Provider>
    }
}

/// A point to show next to the track.
#[derive(Clone, Debug, PartialEq)]
pub struct SliderMark {
    pub value: f64,
    pub label: Option<String>,
}
impl SliderMark {
    pub fn new(value: f64, label: impl Into<String>) -> Self {
        Self { value, label: Some(label.into()) }
    }
}
impl From<f64> for SliderMark {
    fn from(value: f64) -> Self {
        Self { value, label: None }
    }
}

/// Holds the track and the thumbs.
#[component]
pub fn SliderControl(
    #[prop(optional, into)] marks: Vec<SliderMark>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>, children: Children,
) -> impl IntoView {
    let SliderContext { zag, vertical } = SliderContext::expect();
    let pick = move |on_vertical, on_horizontal| if vertical { on_vertical } else { on_horizontal };
    let margin = if marks.is_empty() { "" } else { pick("mr-12", "mb-8") };
    let recipe = format!("relative flex w-full items-center {} {margin}", pick("h-full flex-col", ""));
    let marker = move |SliderMark { value, label }| {
        let props = move || Props::new().set("value", value);
        view! {
            <div
                use:attach=zag.part_with("marker", props)
                class=pick("absolute flex items-center", "absolute flex items-center flex-col")
            >
                <span class=pick(
                    "block rounded-full bg-muted-foreground h-0.5 w-2",
                    "block rounded-full bg-muted-foreground h-2 w-0.5",
                )></span>
                {label
                    .map(|label| {
                        view! {
                            <span class=pick(
                                "block text-xs text-muted-foreground whitespace-nowrap ml-2",
                                "block text-xs text-muted-foreground whitespace-nowrap mt-1",
                            )>{label}</span>
                        }
                    })}
            </div>
        }
    };
    let markers = (!marks.is_empty()).then(|| {
        view! {
            <div class=pick(
                "absolute left-full inset-y-0 ml-2 pointer-events-none",
                "absolute top-full left-0 w-full mt-1 pointer-events-none",
            )>
                <div use:attach=zag.part("markerGroup") class="relative w-full h-full">
                    {marks.into_iter().map(marker).collect_view()}
                </div>
            </div>
        }
    });
    view! { <div use:attach=zag.part("control") class=move || merge(&recipe, class)>{children()} {markers}</div> }
}
parts! {
    SliderLabel = label slider::LABEL, SliderContext "label";
    SliderTrack = div slider::TRACK, SliderContext "track";
}
#[component]
pub fn SliderRange(
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let SliderContext { zag, .. } = SliderContext::expect();
    view! { <div use:attach=zag.part("range") class=move || merge(slider::RANGE, class)></div> }
}
/// Without a SliderLabel, give it an `aria_label`.
#[component]
pub fn SliderThumb(
    /// 1 for the maximum of a range.
    #[prop(optional)]
    index: u32, #[prop(optional, into)] aria_label: MaybeProp<String>,
    /// Your classes win over the built-in ones.
    #[prop(optional, into)]
    class: MaybeProp<String>,
) -> impl IntoView {
    let SliderContext { zag, .. } = SliderContext::expect();
    let props = move || Props::new().set("index", index).set("ariaLabel", optional(aria_label));
    view! { <div use:attach=zag.part_with("thumb", props) class=move || merge(slider::THUMB, class)></div> }
}
