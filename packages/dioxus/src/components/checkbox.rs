use dioxus::prelude::*;

use crate::{
    Model,
    class::merge,
    icon::{CHECK, Icon},
    kinds,
    model::use_model,
    part::use_first,
    recipes::{checkbox, switch},
    zag::{Props, use_part, use_zag},
};

/// A box and its label in one `<label>`.
///
/// Name it with its children, a `Label` whose `for` matches `id`, or `aria_label`.
#[component]
pub fn Checkbox(
    #[props(default, into)] checked: Model<bool>,
    /// Neither on nor off, until the next click.
    #[props(default, into)]
    indeterminate: Model<bool>,
    /// Submits it with a form.
    #[props(into)]
    name: Option<String>, #[props(default = "1".to_string(), into)] value: String,
    #[props(default)] disabled: bool, #[props(default)] required: bool, /// The id of the input.
    #[props(into)]
    id: Option<String>,
    #[props(into)] aria_label: Option<String>,
    /// Your classes win over the built-in ones. They go on the box.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let (checked, indeterminate) = (use_model(checked), use_model(indeterminate));
    let (on, mixed) = (checked.get(), indeterminate.get());
    let first = use_first(on);
    let zag = use_zag(
        kinds::checkbox,
        None,
        Props::new()
            .set("id", id)
            .set("name", name.clone())
            .set("value", value)
            .set("disabled", disabled)
            .set("required", required)
            .set("checked", on)
            .set("indeterminate", mixed),
        // true, false or "indeterminate"
        move |_, value| {
            indeterminate.set(value.is_string());
            checked.set(value == true);
        },
    );
    let root = use_part(zag, "root", Props::new());
    let input = use_part(zag, "hiddenInput", Props::new().set("ariaLabel", aria_label).set("hasLabel", children.is_some()));
    let control = use_part(zag, "control", Props::new());
    let indicator = use_part(zag, "indicator", Props::new());
    let label = use_part(zag, "label", Props::new());
    rsx! {
        label { onmounted: root, class: checkbox::WRAPPER, ..attributes,
            input { r#type: "checkbox", onmounted: input, name, initial_checked: first, style: HIDDEN }
            span {
                onmounted: control,
                "data-state": if first { "checked" } else { "unchecked" },
                class: merge(checkbox::ROOT, &class),
                span { onmounted: indicator, hidden: !first,
                    if mixed {
                        span { class: "block h-0.5 w-2 bg-current" }
                    } else {
                        Icon { path: CHECK, class: "h-3 w-3" }
                    }
                }
            }
            if let Some(children) = children {
                span { onmounted: label, class: checkbox::LABEL, {children} }
            }
        }
    }
}

/// An on/off control. Name it like Checkbox.
#[component]
pub fn Switch(
    #[props(default, into)] checked: Model<bool>, /// Submits it with a form.
    #[props(into)]
    name: Option<String>,
    #[props(default)] disabled: bool, #[props(default)] required: bool, /// The id of the input.
    #[props(into)]
    id: Option<String>,
    #[props(into)] aria_label: Option<String>,
    /// Your classes win over the built-in ones. They go on the track.
    #[props(default, into)]
    class: String,
    #[props(extends = GlobalAttributes)] attributes: Vec<Attribute>, children: Option<Element>,
) -> Element {
    let checked = use_model(checked);
    let on = checked.get();
    let first = use_first(on);
    let state = if first { "checked" } else { "unchecked" };
    let props = Props::new().set("id", id).set("name", name.clone()).set("disabled", disabled).set("required", required).set("checked", on);
    let zag = use_zag(kinds::switch_, None, props, move |_, value| checked.set(value.is_truthy()));
    let root = use_part(zag, "root", Props::new());
    let input = use_part(zag, "hiddenInput", Props::new().set("ariaLabel", aria_label).set("hasLabel", children.is_some()));
    let control = use_part(zag, "control", Props::new());
    let thumb = use_part(zag, "thumb", Props::new());
    let label = use_part(zag, "label", Props::new());
    rsx! {
        label { onmounted: root, class: switch::WRAPPER, ..attributes,
            input { r#type: "checkbox", role: "switch", onmounted: input, name, initial_checked: first, style: HIDDEN }
            span { onmounted: control, "data-state": state, class: merge(switch::ROOT, &class),
                span { onmounted: thumb, "data-state": state, class: switch::THUMB }
            }
            if let Some(children) = children {
                span { onmounted: label, class: switch::LABEL, {children} }
            }
        }
    }
}

/// What Zag puts on hidden inputs, so they are hidden before the page runs too.
pub(crate) const HIDDEN: &str = "border:0;clip:rect(0 0 0 0);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;width:1px;white-space:nowrap;word-wrap:normal";
