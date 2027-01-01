use dioxus::prelude::*;

use super::Orientation;
use crate::{
    OneOrMany,
    class::merge,
    kinds,
    model::use_one_or_many,
    part::{expect, hidden_fields, parts},
    recipes::slider,
    zag::{Props, Zag, numbers, use_part, use_zag},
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
    fn pick(&self, on_vertical: &'static str, on_horizontal: &'static str) -> &'static str {
        if self.vertical { on_vertical } else { on_horizontal }
    }
}

/// `value` is a number, or a `Vec` with the minimum and the maximum of a range,
/// which submits as `name[min]` and `name[max]`.
#[component]
pub fn Slider(
    #[props(default, into)] value: OneOrMany<f64>, #[props(default = 0.0, into)] min: f64, #[props(default = 100.0, into)] max: f64,
    #[props(default = 1.0, into)] step: f64, #[props(default)] orientation: Orientation,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default)] disabled: bool,
    #[props(into)] id: Option<String>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let value = use_one_or_many(value);
    let values = value.get();
    let props = Props::new()
        .set("id", id)
        .set_list("value", values.iter().copied())
        .set("min", min)
        .set("max", max)
        .set("step", step)
        .set("orientation", orientation.as_str())
        .set("disabled", disabled);
    let zag = use_zag(kinds::slider, None, props, move |_, values| value.set(numbers(values)));
    let vertical = orientation == Orientation::Vertical;
    use_context_provider(|| SliderContext { zag, vertical });
    let onmounted = use_part(zag, "root", Props::new());
    let fields = name.map_or_else(Vec::new, |name| {
        let names = if value.many { vec![format!("{name}[min]"), format!("{name}[max]")] } else { vec![name] };
        names.into_iter().zip(values.iter().map(f64::to_string)).collect()
    });
    let recipe = if vertical { "relative flex flex-col items-center h-48 w-5" } else { "relative flex flex-col w-full" };
    rsx! { div { onmounted, class: merge(recipe, &class), ..attributes, {children} {hidden_fields(fields, disabled)} } }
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
    #[props(default)] marks: Vec<SliderMark>, /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Element,
) -> Element {
    let context = SliderContext::expect();
    let onmounted = use_part(context.zag, "control", Props::new());
    let group = use_part(context.zag, "markerGroup", Props::new());
    let margin = if marks.is_empty() { "" } else { context.pick("mr-12", "mb-8") };
    let recipe = format!("relative flex w-full items-center {} {margin}", context.pick("h-full flex-col", ""));
    rsx! {
        div { onmounted, class: merge(&recipe, &class), ..attributes,
            {children}
            if !marks.is_empty() {
                div {
                    class: context
                        .pick(
                            "absolute left-full inset-y-0 ml-2 pointer-events-none",
                            "absolute top-full left-0 w-full mt-1 pointer-events-none",
                        ),
                    div { onmounted: group, class: "relative w-full h-full",
                        for mark in marks {
                            Marker { key: "{mark.value}", mark }
                        }
                    }
                }
            }
        }
    }
}
#[component]
fn Marker(mark: SliderMark) -> Element {
    let context = SliderContext::expect();
    let onmounted = use_part(context.zag, "marker", Props::new().set("value", mark.value));
    rsx! {
        div { onmounted, class: context.pick("absolute flex items-center", "absolute flex items-center flex-col"),
            span {
                class: context
                    .pick("block rounded-full bg-muted-foreground h-0.5 w-2", "block rounded-full bg-muted-foreground h-2 w-0.5"),
            }
            if let Some(label) = mark.label {
                span {
                    class: context
                        .pick(
                            "block text-xs text-muted-foreground whitespace-nowrap ml-2",
                            "block text-xs text-muted-foreground whitespace-nowrap mt-1",
                        ),
                    {label}
                }
            }
        }
    }
}
parts! {
    SliderLabel = label slider::LABEL, SliderContext "label";
    SliderTrack = div slider::TRACK, SliderContext "track";
}
#[component]
pub fn SliderRange(
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(SliderContext::expect().zag, "range", Props::new());
    rsx! { div { onmounted, class: merge(slider::RANGE, &class), ..attributes } }
}
/// Without a SliderLabel, give it an `aria_label`.
#[component]
pub fn SliderThumb(
    /// 1 for the maximum of a range.
    #[props(default)]
    index: u32, #[props(into)] aria_label: Option<String>,
    /// Your classes win over the built-in ones.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>,
) -> Element {
    let onmounted = use_part(SliderContext::expect().zag, "thumb", Props::new().set("index", index).set("ariaLabel", aria_label));
    rsx! { div { onmounted, class: merge(slider::THUMB, &class), ..attributes } }
}
